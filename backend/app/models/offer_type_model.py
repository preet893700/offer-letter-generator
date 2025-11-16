from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class OfferTypeBase(BaseModel):
    id: str
    name: str
    content: str
    placeholders: List[str]

class OfferTypeResponse(OfferTypeBase):
    created_at: Optional[datetime] = None
    
    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "id": "employment-offer",
                "name": "Employment Offer",
                "content": "Dear [Employee's First Name]...",
                "placeholders": ["Employee's First Name", "Company Name"],
                "created_at": "2024-01-01T00:00:00"
            }
        }