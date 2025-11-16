from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import StreamingResponse
from app.models.offer_model import (
    OfferGenerateRequest, 
    OfferGenerateResponse,
    OfferPDFRequest,
    OfferEmailRequest
)
from app.services.offer_service import OfferService
from pydantic import BaseModel
from typing import Dict

router = APIRouter()

class EnhancedPDFRequest(BaseModel):
    html_content: str
    field_values: Dict[str, str] = {}
    filename: str = "offer_letter_hekaos.pdf"

@router.post("/generate", response_model=OfferGenerateResponse)
async def generate_offer(request: OfferGenerateRequest):
    """Generate offer letter from template with field values"""
    try:
        result = await OfferService.generate_offer(
            request.template_id,
            request.field_values
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/pdf")
async def generate_pdf(request: EnhancedPDFRequest):
    """Convert HTML offer letter to professional PDF with enhanced formatting"""
    try:
        # Use enhanced PDF generation with field values (works even if empty)
        # No validation - generate PDF regardless of field completion
        pdf_buffer = OfferService.generate_pdf(
            request.html_content,
            request.field_values if request.field_values else None
        )
        
        return StreamingResponse(
            pdf_buffer,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f"attachment; filename={request.filename}"
            }
        )
    except Exception as e:
        # Log error but still try to generate something
        print(f"PDF generation error: {e}")
        
        # Fallback: try simple PDF generation
        try:
            pdf_buffer = OfferService.generate_pdf(request.html_content, None)
            return StreamingResponse(
                pdf_buffer,
                media_type="application/pdf",
                headers={
                    "Content-Disposition": f"attachment; filename={request.filename}"
                }
            )
        except Exception as fallback_error:
            raise HTTPException(
                status_code=500,
                detail=f"PDF generation failed: {str(fallback_error)}"
            )

@router.post("/pdf-simple")
async def generate_pdf_simple(request: OfferPDFRequest):
    """Simple PDF generation (legacy endpoint for backward compatibility)"""
    try:
        pdf_buffer = OfferService.generate_pdf(request.html_content)
        
        return StreamingResponse(
            pdf_buffer,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f"attachment; filename={request.filename}"
            }
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"PDF generation failed: {str(e)}"
        )

@router.post("/send")
async def send_offer_email(request: OfferEmailRequest, background_tasks: BackgroundTasks):
    """Send offer letter via email"""
    try:
        # Generate PDF
        pdf_buffer = OfferService.generate_pdf(request.html_content)
        
        # Send email in background
        background_tasks.add_task(
            OfferService.send_email,
            request.to_email,
            request.subject,
            request.html_content,
            request.candidate_name,
            pdf_buffer
        )
        
        return {
            "status": "scheduled",
            "message": "Email will be sent shortly",
            "to": request.to_email
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Email sending failed: {str(e)}"
        )