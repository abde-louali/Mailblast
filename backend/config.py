import re

SMTP_PROVIDERS = {
    "Gmail": ("smtp.gmail.com", 465),
    "Outlook": ("smtp-mail.outlook.com", 587),
    "Yahoo": ("smtp.mail.yahoo.com", 465),
    "Custom": (None, None)
}

DEFAULT_DELAY = 1.5
EMAIL_REGEX = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'

def validate_email(email):
    return re.match(EMAIL_REGEX, email) is not None
