from pydantic import BaseModel, EmailStr
from typing import Dict, Optional

class OfferGenerateRequest(BaseModel):
    template_id: str
    field_values: Dict[str, str]
    
    class Config:
        json_schema_extra = {
            "example": {
                "template_id": "507f1f77bcf86cd799439011",
                "field_values": {
                    "Company Name": "Tech Corp",
                    "Employee's First Name": "John",
                    "designation": "Software Engineer",
                    "department": "Engineering",
                    "joining date": "January 15, 2024",
                    "amount": "$120,000",
                    "biweekly/monthly": "monthly",
                    "offer expiry date": "December 20, 2023",
                    "Hiring Manager's Name": "Jane Smith",
                    "Title": "Engineering Manager"
                }
            }
        }

class OfferGenerateResponse(BaseModel):
    html_content: str
    preview_text: str

class OfferPDFRequest(BaseModel):
    html_content: str
    filename: Optional[str] = "offer_letter.pdf"

class OfferEmailRequest(BaseModel):
    to_email: EmailStr
    subject: str
    html_content: str
    candidate_name: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "to_email": "candidate@example.com",
                "subject": "Employment Offer from Tech Corp",
                "html_content": "<html>...</html>",
                "candidate_name": "John Doe"
            }
        }