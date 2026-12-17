import html
import re

from pydantic import BaseModel, EmailStr, Field, field_validator

CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
HEADER_INJECTION_RE = re.compile(r"[\r\n]")


def sanitize_text(value: str, allow_newlines: bool = False) -> str:
    cleaned = CONTROL_CHARS_RE.sub("", value.strip())
    if not allow_newlines:
        cleaned = HEADER_INJECTION_RE.sub(" ", cleaned)
    return html.escape(cleaned, quote=True)


class ContactCreateRequest(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=10, max_length=3000)
    website: str = Field(default="", max_length=200)

    @field_validator("name", "subject")
    @classmethod
    def sanitize_single_line(cls, value: str) -> str:
        sanitized = sanitize_text(value, allow_newlines=False)
        if len(sanitized) < 2:
            raise ValueError("Field contains insufficient valid characters.")
        return sanitized

    @field_validator("message")
    @classmethod
    def sanitize_message(cls, value: str) -> str:
        sanitized = sanitize_text(value, allow_newlines=True)
        if len(sanitized) < 10:
            raise ValueError("Message must be at least 10 characters.")
        return sanitized


class ContactCreateResponse(BaseModel):
    id: str
    status: str
    message: str
    delivered: bool


class ContactAdminItem(BaseModel):
    id: str
    name: str
    email: EmailStr
    subject: str
    message: str
    email_delivered: bool
    status: str
    created_at: str
