from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TemplateBase(BaseModel):
    name: str
    category: str = "default"
    content: str

class TemplateCreate(TemplateBase):
    pass

class TemplateUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    content: Optional[str] = None

class TemplateResponse(TemplateBase):
    id: str = Field(alias="_id")
    created_at: Optional[datetime] = None
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "507f1f77bcf86cd799439011",
                "name": "Employment Offer",
                "category": "default",
                "content": "Dear [Employee's First Name]...",
                "created_at": "2024-01-01T00:00:00"
            }
        }