from fastapi import APIRouter
from app.models.design_template_model import DesignTemplateResponse
from typing import List

router = APIRouter()

# Design template data (hardcoded - can be moved to DB later)
DESIGN_TEMPLATES = [
    {
        "id": "professional-blue",
        "name": "Professional Blue",
        "thumbnail": "/static/templates/blue_thumb.png",
        "css": """
        body { 
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; 
            color: #1e3a8a;
            line-height: 1.6;
        }
        .header { 
            background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 8px 8px 0 0;
            margin-bottom: 2rem;
        }
        .header h1 { 
            margin: 0;
            font-size: 20pt;
            font-weight: bold;
            color: white;
        }
        .header p { 
            margin: 0.3rem 0 0 0;
            font-size: 10pt;
            opacity: 0.9;
            color: white;
        }
        .content { 
            background: white;
        }
        .signature {
            border-top: 3px solid #3b82f6;
        }
        h2 { color: #1e40af; }
        .signature-name { color: #1e40af; }
        footer .footer-brand { color: #1e40af; }
        """,
        "html_wrapper": """
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><style>{css}</style></head>
        <body>
            <div class="header">
                <h1>HEKAOS Offer Letter Engine</h1>
                <p style="margin:0;">Where Cutting-Edge Tech Awakens Ancient Lore</p>
            </div>
            <div class="content">{content}</div>
        </body>
        </html>
        """
    },
    {
        "id": "modern-gray",
        "name": "Modern Gray",
        "thumbnail": "/static/templates/gray_thumb.png",
        "css": """
        body { 
            font-family: 'Helvetica Neue', -apple-system, sans-serif; 
            color: #374151;
            line-height: 1.6;
        }
        .header { 
            background: #111827;
            color: white;
            padding: 1.5rem 2rem;
            border-left: 6px solid #6b7280;
            margin-bottom: 2rem;
        }
        .header h1 { 
            margin: 0;
            font-size: 20pt;
            font-weight: 300;
            color: white;
        }
        .header p { 
            margin: 0.3rem 0 0 0;
            font-size: 10pt;
            opacity: 0.8;
            color: white;
        }
        .content { 
            background: white;
        }
        .signature {
            border-top: 2px solid #9ca3af;
        }
        h2 { color: #111827; }
        .signature-name { color: #4b5563; }
        footer .footer-brand { color: #6b7280; }
        """,
        "html_wrapper": """
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><style>{css}</style></head>
        <body>
            <div class="header">
                <h1>HEKAOS Offer Letter Engine</h1>
                <p style="margin:0;opacity:0.8;">Where Cutting-Edge Tech Awakens Ancient Lore</p>
            </div>
            <div class="content">{content}</div>
        </body>
        </html>
        """
    },
    {
        "id": "elegant-serif",
        "name": "Elegant Serif",
        "thumbnail": "/static/templates/serif_thumb.png",
        "css": """
        body { 
            font-family: 'Georgia', 'Times New Roman', serif; 
            color: #292524;
            line-height: 1.8;
        }
        .header { 
            background: #78716c;
            color: #fafaf9;
            padding: 1.5rem 2rem;
            border-bottom: 4px solid #a8a29e;
            margin-bottom: 2rem;
        }
        .header h1 { 
            margin: 0;
            font-size: 20pt;
            font-weight: normal;
            color: #fafaf9;
        }
        .header p { 
            margin: 0.3rem 0 0 0;
            font-size: 10pt;
            color: #fafaf9;
        }
        .content { 
            background: white;
        }
        .signature {
            border-top: 1px solid #d6d3d1;
            font-style: italic;
        }
        h2 { color: #57534e; }
        .signature-name { color: #44403c; }
        footer .footer-brand { color: #57534e; }
        """,
        "html_wrapper": """
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><style>{css}</style></head>
        <body>
            <div class="header">
                <h1>HEKAOS Offer Letter Engine</h1>
                <p style="margin:0;">Where Cutting-Edge Tech Awakens Ancient Lore</p>
            </div>
            <div class="content">{content}</div>
        </body>
        </html>
        """
    },
    {
        "id": "minimalist-gold",
        "name": "Minimalist Gold",
        "thumbnail": "/static/templates/gold_thumb.png",
        "css": """
        body { 
            font-family: 'Helvetica', Arial, sans-serif; 
            color: #78716c;
            line-height: 1.6;
            background: #fffbeb;
        }
        .header { 
            background: white;
            color: #92400e;
            padding: 1.5rem 2rem;
            border-bottom: 3px solid #fbbf24;
            margin-bottom: 2rem;
        }
        .header h1 { 
            margin: 0;
            font-size: 20pt;
            font-weight: 600;
            color: #92400e;
        }
        .header p { 
            margin: 0.3rem 0 0 0;
            font-size: 10pt;
            color: #b45309;
        }
        .content { 
            background: white;
        }
        .signature {
            border-top: 2px solid #fbbf24;
        }
        h2 { color: #92400e; }
        .signature-name { color: #b45309; }
        footer .footer-brand { color: #b45309; }
        """,
        "html_wrapper": """
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><style>{css}</style></head>
        <body>
            <div class="header">
                <h1>HEKAOS Offer Letter Engine</h1>
                <p style="margin:0;color:#b45309;">Where Cutting-Edge Tech Awakens Ancient Lore</p>
            </div>
            <div class="content">{content}</div>
        </body>
        </html>
        """
    },
    {
        "id": "classic-black",
        "name": "Classic Black",
        "thumbnail": "/static/templates/black_thumb.png",
        "css": """
        body { 
            font-family: 'Arial', sans-serif; 
            color: #000000;
            line-height: 1.6;
        }
        .header { 
            background: #000000;
            color: white;
            padding: 1.5rem 2rem;
            margin-bottom: 2rem;
        }
        .header h1 { 
            margin: 0;
            font-size: 20pt;
            font-weight: bold;
            color: white;
        }
        .header p { 
            margin: 0.3rem 0 0 0;
            font-size: 10pt;
            color: white;
        }
        .content { 
            background: white;
        }
        .signature {
            border-top: 3px solid #000000;
        }
        h2 { color: #000000; }
        .signature-name { color: #000000; font-weight: bold; }
        footer .footer-brand { color: #000000; }
        """,
        "html_wrapper": """
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"><style>{css}</style></head>
        <body>
            <div class="header">
                <h1>HEKAOS Offer Letter Engine</h1>
                <p style="margin:0;">Where Cutting-Edge Tech Awakens Ancient Lore</p>
            </div>
            <div class="content">{content}</div>
        </body>
        </html>
        """
    }
]

@router.get("/", response_model=List[DesignTemplateResponse])
async def get_design_templates():
    """Get all design style templates"""
    return DESIGN_TEMPLATES