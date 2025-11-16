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
            font-family: 'Inter', Arial, sans-serif; 
            color: #1e3a8a;
            background: #f8fafc;
        }
        .header { 
            background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
            color: white;
            padding: 2rem;
            border-radius: 8px 8px 0 0;
        }
        .content { 
            background: white;
            padding: 2rem;
            border-radius: 0 0 8px 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .signature {
            border-top: 3px solid #3b82f6;
            padding-top: 1.5rem;
            margin-top: 2rem;
        }
        h1 { color: #1e40af; font-size: 24pt; }
        strong { color: #2563eb; }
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
            font-family: 'Helvetica Neue', sans-serif; 
            color: #374151;
            background: #f9fafb;
        }
        .header { 
            background: #111827;
            color: white;
            padding: 2rem;
            border-left: 6px solid #6b7280;
        }
        .content { 
            background: white;
            padding: 2rem;
            border: 1px solid #e5e7eb;
        }
        .signature {
            border-top: 2px solid #9ca3af;
            padding-top: 1.5rem;
            margin-top: 2rem;
        }
        h1 { color: #111827; font-size: 24pt; font-weight: 300; }
        strong { color: #4b5563; }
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
            background: #fafaf9;
        }
        .header { 
            background: #78716c;
            color: #fafaf9;
            padding: 2rem;
            border-bottom: 4px solid #a8a29e;
        }
        .content { 
            background: white;
            padding: 2.5rem;
            line-height: 1.8;
        }
        .signature {
            border-top: 1px solid #d6d3d1;
            padding-top: 1.5rem;
            margin-top: 2rem;
            font-style: italic;
        }
        h1 { color: #57534e; font-size: 26pt; font-weight: normal; }
        strong { color: #44403c; }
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
            background: #fffbeb;
        }
        .header { 
            background: white;
            color: #92400e;
            padding: 2rem;
            border-bottom: 3px solid #fbbf24;
        }
        .content { 
            background: white;
            padding: 2rem;
            margin-top: 1rem;
        }
        .signature {
            border-top: 2px solid #fbbf24;
            padding-top: 1.5rem;
            margin-top: 2rem;
        }
        h1 { color: #92400e; font-size: 24pt; font-weight: 600; }
        strong { color: #b45309; }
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
            background: white;
        }
        .header { 
            background: #000000;
            color: white;
            padding: 2rem;
        }
        .content { 
            background: white;
            padding: 2rem;
            border: 2px solid #000000;
            margin-top: -1px;
        }
        .signature {
            border-top: 3px solid #000000;
            padding-top: 1.5rem;
            margin-top: 2rem;
        }
        h1 { color: #000000; font-size: 24pt; font-weight: bold; }
        strong { color: #000000; font-weight: bold; }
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