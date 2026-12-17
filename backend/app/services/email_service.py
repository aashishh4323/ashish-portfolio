import asyncio
import smtplib
from email.message import EmailMessage

from app.core.config import get_settings
from app.core.logging import logger


def _send_smtp_sync(
    host: str,
    port: int,
    username: str,
    password: str,
    use_tls: bool,
    from_addr: str,
    to_addr: str,
    reply_to: str,
    subject: str,
    body: str,
) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {subject}"
    msg["From"] = from_addr
    msg["To"] = to_addr
    msg["Reply-To"] = reply_to
    msg.set_content(body)

    with smtplib.SMTP(host, port, timeout=10) as server:
        if use_tls:
            server.starttls()
        if username and password:
            server.login(username, password)
        server.send_message(msg)


async def deliver_contact_email(
    sender_name: str,
    sender_email: str,
    subject: str,
    message: str,
) -> bool:
    settings = get_settings()
    if not settings.smtp_host or not settings.smtp_from_email:
        logger.info("SMTP not configured; contact inquiry stored in database only.")
        return False

    body = (
        f"New portfolio inquiry received.\n\n"
        f"Name: {sender_name}\n"
        f"Email: {sender_email}\n"
        f"Subject: {subject}\n\n"
        f"Message:\n{message}\n"
    )
    try:
        await asyncio.to_thread(
            _send_smtp_sync,
            settings.smtp_host,
            settings.smtp_port,
            settings.smtp_username,
            settings.smtp_password,
            settings.smtp_use_tls,
            settings.smtp_from_email,
            settings.contact_recipient_email,
            sender_email,
            subject,
            body,
        )
        return True
    except Exception as exc:
        logger.error("SMTP delivery error (%s); inquiry persisted in DB.", type(exc).__name__)
        return False
