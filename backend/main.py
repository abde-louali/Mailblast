import asyncio
import json
from typing import List, Optional
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import time

from sender import EmailSender
from excel_reader import load_recipients_from_bytes
from config import SMTP_PROVIDERS, DEFAULT_DELAY

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", 
        "http://localhost:5174", 
        "http://127.0.0.1:5173", 
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ConnectionDetails(BaseModel):
    email: str
    password: str
    smtp_host: str
    smtp_port: int

@app.get("/api/health")
async def health():
    return {"status": "ok"}

@app.post("/api/test-connection")
async def test_connection(details: ConnectionDetails):
    mailer = EmailSender(details.email, details.password, details.smtp_host, details.smtp_port)
    success, message = mailer.connect()
    mailer.disconnect()
    return {"success": success, "message": message}

@app.post("/api/upload-excel")
async def upload_excel(file: UploadFile = File(...)):
    if not (file.filename.endswith('.xlsx') or file.filename.endswith('.xls')):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload an Excel file.")
    
    content = await file.read()
    try:
        data = load_recipients_from_bytes(content)
        return data
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/send")
async def send_emails(
    credentials: str = Form(...),
    recipients: str = Form(...),
    subject: str = Form(...),
    body: str = Form(...),
    pdf: Optional[UploadFile] = File(None)
):
    creds = json.loads(credentials)
    recps = json.loads(recipients)
    
    pdf_content = None
    pdf_filename = None
    if pdf:
        pdf_content = await pdf.read()
        pdf_filename = pdf.filename

    async def event_generator():
        mailer = EmailSender(creds['email'], creds['password'], creds['smtp_host'], creds['smtp_port'])
        success, msg = mailer.connect()
        
        if not success:
            yield f"data: {json.dumps({'error': msg})}\n\n"
            return

        sent_count = 0
        fail_count = 0
        total = len(recps)

        for i, recp in enumerate(recps):
            ok, res = mailer.send_email(
                recp['email'],
                recp.get('name', ''),
                subject,
                body,
                pdf_content,
                pdf_filename
            )
            
            if ok:
                sent_count += 1
                status = "success"
            else:
                fail_count += 1
                status = "failed"

            yield f"data: {json.dumps({'index': i + 1, 'total': total, 'recipient': recp['email'], 'status': status, 'error': res if not ok else None})}\n\n"
            
            if i < total - 1:
                await asyncio.sleep(DEFAULT_DELAY)

        mailer.disconnect()
        yield f"data: {json.dumps({'done': True, 'summary': {'sent': sent_count, 'failed': fail_count}})}\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
