from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class DesignTemplateBase(BaseModel):
    id: str
    name: str
    thumbnail: str
    css: str
    html_wrapper: str

class DesignTemplateResponse(DesignTemplateBase):
    created_at: Optional[datetime] = None
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "id": "professional-blue",
                "name": "Professional Blue",
                "thumbnail": "/static/templates/blue_thumb.png",
                "css": "/* CSS styling */",
                "html_wrapper": "<html>...</html>",
                "created_at": "2024-01-01T00:00:00"
            }
        }