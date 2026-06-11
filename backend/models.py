from pydantic import BaseModel
from typing import Optional

class Task(BaseModel):

    title: str

    description: str

    status: Optional[str] = "Pending"

    created_at: Optional[str] = None

    reminder_time: Optional[str] = None
