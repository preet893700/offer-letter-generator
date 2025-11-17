from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Dict, Optional
from io import BytesIO
from weasyprint import HTML

router = APIRouter()

# Import at module level
from app.services.offer_service import OfferService

class EnhancedPDFRequest(BaseModel):
    html_content: str
    field_values: Dict[str, str] = {}
    design_template_id: Optional[str] = "professional-blue"
    filename: str = "offer_letter_hekaos.pdf"

class DirectPDFRequest(BaseModel):
    html: str
    filename: str = "offer_letter_hekaos.pdf"

@router.post("/pdf")
async def generate_pdf(request: EnhancedPDFRequest):
    """Convert HTML offer letter to professional PDF with selected design template"""
    try:
        # Generate PDF with design template
        pdf_buffer = OfferService.generate_pdf(
            request.html_content,
            request.field_values,
            request.design_template_id
        )
        
        return StreamingResponse(
            pdf_buffer,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f"attachment; filename={request.filename}"
            }
        )
    except Exception as e:
        print(f"PDF generation error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"PDF generation failed: {str(e)}"
        )

@router.post("/pdf-direct")
async def generate_pdf_direct(request: DirectPDFRequest):
    """
    Generate PDF directly from HTML sent by frontend.
    This ensures preview === PDF exactly.
    No backend reconstruction or formatting.
    """
    try:
        # Convert HTML directly to PDF - NO modifications
        pdf_buffer = BytesIO()
        HTML(string=request.html).write_pdf(pdf_buffer)
        pdf_buffer.seek(0)
        
        return StreamingResponse(
            pdf_buffer,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f"attachment; filename={request.filename}"
            }
        )
    except Exception as e:
        print(f"PDF generation error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"PDF generation failed: {str(e)}"
        )