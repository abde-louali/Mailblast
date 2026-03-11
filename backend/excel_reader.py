import pandas as pd
import io

def load_recipients_from_bytes(file_bytes):
    """
    Loads recipient data from Excel file bytes.
    """
    try:
        df = pd.read_excel(io.BytesIO(file_bytes))
    except Exception as e:
        raise ValueError(f"Failed to read Excel file: {e}")

    if df.empty:
        raise ValueError("The Excel file is empty.")

    column_mapping = {col: str(col).strip().lower() for col in df.columns}
    
    email_col = None
    name_col = None

    email_keywords = ["email", "e-mail", "recipient", "address"]
    for original, normalized in column_mapping.items():
        if any(keyword in normalized for keyword in email_keywords):
            email_col = original
            break
            
    name_keywords = ["name", "recipient name", "full name", "nom"]
    for original, normalized in column_mapping.items():
        if any(keyword in normalized for keyword in name_keywords):
            name_col = original
            break

    if email_col is None:
        for col in df.columns:
            if df[col].astype(str).str.contains('@').any():
                email_col = col
                break
    
    if email_col is None:
        raise ValueError("Could not find an 'Email' column in the Excel file.")

    recipients = []
    for _, row in df.iterrows():
        email = str(row[email_col]).strip()
        name = str(row[name_col]).strip() if name_col and pd.notna(row[name_col]) else ""
        
        if '@' in email:
            recipients.append({
                "email": email,
                "name": name
            })

    return {
        "emails": [r["email"] for r in recipients],
        "count": len(recipients),
        "columns": list(df.columns),
        "preview": recipients[:5],
        "recipients": recipients
    }
