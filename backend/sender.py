import smtplib
import os
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.application import MIMEApplication
from config import validate_email

class EmailSender:
    def __init__(self, sender_email, app_password, smtp_host, smtp_port):
        self.sender_email = sender_email
        self.app_password = app_password
        self.smtp_host = smtp_host
        self.smtp_port = int(smtp_port)
        self.server = None

    def connect(self):
        try:
            if self.smtp_port == 465:
                self.server = smtplib.SMTP_SSL(self.smtp_host, self.smtp_port)
            else:
                self.server = smtplib.SMTP(self.smtp_host, self.smtp_port)
                self.server.starttls()
            
            self.server.login(self.sender_email, self.app_password)
            return True, "Connected successfully."
        except Exception as e:
            return False, str(e)

    def disconnect(self):
        if self.server:
            try:
                self.server.quit()
            except:
                pass

    def send_email(self, recipient_email, recipient_name, subject, body_template, attachment_content=None, attachment_filename=None):
        if not validate_email(recipient_email):
            return False, f"Invalid email format: {recipient_email}"

        try:
            body = body_template.replace("{name}", recipient_name if recipient_name else "")
            
            msg = MIMEMultipart()
            msg['From'] = self.sender_email
            msg['To'] = recipient_email
            msg['Subject'] = subject.replace("{name}", recipient_name if recipient_name else "")

            msg.attach(MIMEText(body, 'html' if '<html>' in body.lower() else 'plain'))

            if attachment_content:
                part = MIMEApplication(attachment_content, Name=attachment_filename)
                part['Content-Disposition'] = f'attachment; filename="{attachment_filename}"'
                msg.attach(part)

            self.server.send_message(msg)
            return True, f"Sent to {recipient_email}"
        except Exception as e:
            return False, f"Failed for {recipient_email}: {str(e)}"
