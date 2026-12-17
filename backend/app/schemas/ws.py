from typing import Literal

from pydantic import BaseModel, Field


class WSClientMessage(BaseModel):
    type: Literal["ping", "subscribe"]
    channel: str | None = Field(default=None, max_length=32)
