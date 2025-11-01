from datetime import datetime
from pydantic import BaseModel

class GenerateRequest(BaseModel):
    prompt: str
    style: str

class Art(BaseModel):
    id: int
    title: str
    style: str
    image_url: str
    created_at: datetime

    class Config:
        orm_mode = True
