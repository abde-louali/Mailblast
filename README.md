# MailBlast Pro ✉️

A professional, dark-refined SaaS studio for bulk email campaigns with PDF attachments. Built with **FastAPI** and **React**.

## Features
- **Editorial UI**: Dark, glass-morphic interface with smooth micro-animations.
- **Multi-step Wizard**: Controlled workflow from authentication to transmission.
- **Real-time Monitoring**: Server-Sent Events (SSE) for live status updates and logs.
- **Personalization**: Dynamic `{name}` placeholders in subject and body.
- **Auto-Detection**: Scans Excel files to automatically map recipient data.
- **Attachment Support**: Seamless PDF integration for all recipients.

---

## Prerequisites
- Python 3.10+
- Node.js 18+
- A Gmail account with 2FA enabled (if using Gmail).

## Setup & Running

### 1. Backend (Python FastAPI)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
The backend will run on `http://localhost:8000`.

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.

---

## Technical Guide: Gmail App Password
To use MailBlast Pro with a Gmail account, you must generate an App Password:
1. Log in to your [Google Account](https://myaccount.google.com/).
2. Enable **2-Step Verification** in the Security tab.
3. Search for **"App Passwords"** or visit [this link](https://myaccount.google.com/apppasswords).
4. Select App: `Mail`, Select Device: `Other` (Name it "MailBlast").
5. Copy the 16-character code and use it in Step 1 of the app.

---

## Excel File Format
Your Excel file (`.xlsx` or `.xls`) should contain columns for emails and names.
| Name | Email |
| :--- | :--- |
| John Doe | john@example.com |
| Jane Smith | jane@company.com |

The app will attempt to auto-detect columns named `Email`, `E-mail`, `Name`, `Full Name`, etc.
