from fastapi import APIRouter, HTTPException, status
from app.models.template_model import TemplateCreate, TemplateUpdate, TemplateResponse
from app.services.template_service import TemplateService
from app.services.offer_service import OfferService
from typing import List

router = APIRouter()

@router.get("/", response_model=List[TemplateResponse])
async def get_all_templates():
    """Get all available templates"""
    templates = await TemplateService.get_all_templates()
    return templates

@router.get("/{template_id}", response_model=TemplateResponse)
async def get_template(template_id: str):
    """Get a specific template by ID"""
    template = await TemplateService.get_template_by_id(template_id)
    if not template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Template {template_id} not found"
        )
    return template

@router.get("/{template_id}/placeholders")
async def get_template_placeholders(template_id: str):
    """Get all placeholders in a template"""
    template = await TemplateService.get_template_by_id(template_id)
    if not template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Template {template_id} not found"
        )
    
    placeholders = OfferService.extract_placeholders(template["content"])
    return {
        "template_id": template_id,
        "placeholders": placeholders
    }

@router.post("/", response_model=TemplateResponse, status_code=status.HTTP_201_CREATED)
async def create_template(template: TemplateCreate):
    """Create a new template"""
    created_template = await TemplateService.create_template(template)
    return created_template

@router.put("/{template_id}", response_model=TemplateResponse)
async def update_template(template_id: str, template: TemplateUpdate):
    """Update an existing template"""
    updated_template = await TemplateService.update_template(template_id, template)
    if not updated_template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Template {template_id} not found"
        )
    return updated_template

@router.delete("/{template_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_template(template_id: str):
    """Delete a template"""
    deleted = await TemplateService.delete_template(template_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Template {template_id} not found"
        )
    return None