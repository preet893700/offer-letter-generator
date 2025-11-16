import re
from io import BytesIO
from weasyprint import HTML
from app.config import settings
from datetime import datetime

class OfferService:
    @staticmethod
    def extract_placeholders(content: str) -> list:
        """Extract all placeholders [field_name] from template content"""
        pattern = r'\[([^\]]+)\]'
        placeholders = re.findall(pattern, content)
        return list(set(placeholders))
    
    @staticmethod
    def _get_design_template_styles(design_id: str = "professional-blue") -> dict:
        """Get CSS styles for selected design template"""
        templates = {
            "professional-blue": {
                "header_bg": "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
                "header_color": "white",
                "text_color": "#1e3a8a",
                "accent_color": "#3b82f6",
                "border_color": "#3b82f6",
                "font": "'Inter', Arial, sans-serif"
            },
            "modern-gray": {
                "header_bg": "#111827",
                "header_color": "white",
                "text_color": "#374151",
                "accent_color": "#6b7280",
                "border_color": "#9ca3af",
                "font": "'Helvetica Neue', sans-serif"
            },
            "elegant-serif": {
                "header_bg": "#78716c",
                "header_color": "#fafaf9",
                "text_color": "#292524",
                "accent_color": "#57534e",
                "border_color": "#a8a29e",
                "font": "'Georgia', 'Times New Roman', serif"
            },
            "minimalist-gold": {
                "header_bg": "white",
                "header_color": "#92400e",
                "text_color": "#78716c",
                "accent_color": "#b45309",
                "border_color": "#fbbf24",
                "font": "'Helvetica', Arial, sans-serif"
            },
            "classic-black": {
                "header_bg": "#000000",
                "header_color": "white",
                "text_color": "#000000",
                "accent_color": "#000000",
                "border_color": "#000000",
                "font": "'Arial', sans-serif"
            }
        }
        return templates.get(design_id, templates["professional-blue"])
    
    @staticmethod
    def _format_content_as_html(content: str) -> str:
        """Convert plain text content to formatted HTML paragraphs"""
        paragraphs = content.split('\n\n')
        html_parts = []
        
        for para in paragraphs:
            para = para.strip()
            if not para:
                continue
            
            # Skip header lines
            if para.startswith('[Company name]') or para.startswith('[Date and contact information]'):
                continue
            
            # Handle subject line
            if para.startswith('Subject:'):
                continue
            
            # Handle greeting
            if para.startswith('Dear '):
                continue
            
            # Handle signature block
            if para.startswith('Sincerely,') or para.startswith('Best regards,'):
                continue
            
            # Check if it's a list or structured content
            if '- ' in para or para.endswith(':'):
                lines = para.split('\n')
                for line in lines:
                    line = line.strip()
                    if line:
                        if line.endswith(':'):
                            html_parts.append(f'<p style="font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.5rem;">{line}</p>')
                        elif line.startswith('- '):
                            html_parts.append(f'<p style="margin-left: 1rem; margin-bottom: 0.3rem;">{line}</p>')
                        else:
                            html_parts.append(f'<p style="margin-bottom: 0.5rem;">{line}</p>')
            else:
                # Regular paragraph
                para = para.replace('\n', ' ')
                html_parts.append(f'<p style="margin-bottom: 1rem; line-height: 1.6;">{para}</p>')
        
        return '\n'.join(html_parts)
    
    @staticmethod
    def generate_pdf(html_content: str, field_values: dict = None, design_template_id: str = "professional-blue") -> BytesIO:
        """Convert HTML to professional PDF using WeasyPrint with selected design template"""
        
        try:
            # Get design template styles
            styles = OfferService._get_design_template_styles(design_template_id)
            
            # Extract plain text content
            plain_content = re.sub(r'<[^>]+>', '', html_content)
            plain_content = plain_content.replace('&nbsp;', ' ')
            
            # Parse content lines
            lines = [line.strip() for line in plain_content.split('\n') if line.strip()]
            
            # Extract key information with defaults
            current_date = datetime.now().strftime("%B %d, %Y")
            company_name = "[Company Name]"
            employee_name = "[Employee Name]"
            subject_line = "Employment Offer"
            hiring_manager = "[Hiring Manager]"
            hiring_title = "[Title]"
            
            # Extract from field_values if provided
            if field_values:
                company_name = field_values.get('Company Name', field_values.get('Company name', company_name))
                employee_name = field_values.get("Employee's First Name", employee_name)
                hiring_manager = field_values.get("Hiring Manager's Name", field_values.get('Hiring Manager Name', hiring_manager))
                hiring_title = field_values.get('Title', hiring_title)
            
            # Build body content
            body_lines = []
            in_body = False
            
            for line in lines:
                # Skip metadata
                if line.startswith('[Company name]') or line.startswith('[Date and contact information]'):
                    continue
                if line.startswith('Subject:'):
                    subject_line = line.replace('Subject:', '').strip()
                    in_body = True
                    continue
                if line.startswith('Dear '):
                    in_body = True
                    continue
                
                if in_body and line and line not in ['Sincerely,', 'Best regards,']:
                    body_lines.append(line)
            
            # Remove footer lines
            body_lines = [l for l in body_lines if 'HEKAOS Offer Letter Engine' not in l and 'Where Cutting-Edge Tech Awakens Ancient Lore' not in l]
            
            # Join and format body
            body_text = '\n\n'.join(body_lines)
            body_html = OfferService._format_content_as_html(body_text)
            
            # Build HTML with dynamic styles
            final_html = f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        @page {{ size: A4; margin: 1in; }}
        body {{
            font-family: {styles['font']};
            color: {styles['text_color']};
            line-height: 1.6;
            margin: 0;
            padding: 0;
        }}
        .header {{
            background: {styles['header_bg']};
            color: {styles['header_color']};
            padding: 1.5rem 2rem;
            border-radius: 8px 8px 0 0;
            margin-bottom: 2rem;
        }}
        .header h1 {{ margin: 0; font-size: 20pt; font-weight: bold; }}
        .header p {{ margin: 0.3rem 0 0 0; font-size: 10pt; opacity: 0.9; }}
        .date-section {{ text-align: right; color: #64748b; font-size: 11pt; margin-bottom: 1rem; }}
        .content {{ background: white; padding: 1rem 0; }}
        h2 {{ color: {styles['accent_color']}; font-size: 14pt; font-weight: 600; margin: 0 0 1rem 0; }}
        p {{ margin: 0 0 1rem 0; font-size: 11pt; line-height: 1.6; color: {styles['text_color']}; }}
        .signature {{ border-top: 3px solid {styles['border_color']}; padding-top: 1.5rem; margin-top: 2.5rem; }}
        .signature p {{ margin: 0.2rem 0; }}
        .signature-name {{ font-weight: bold; font-size: 12pt; color: {styles['accent_color']}; margin-top: 0.5rem; }}
        .signature-title {{ color: #64748b; font-size: 10pt; }}
        footer {{ text-align: center; font-size: 9pt; color: #94a3b8; margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #e2e8f0; }}
        footer .footer-brand {{ font-weight: 600; color: {styles['accent_color']}; }}
        footer .footer-tagline {{ font-style: italic; margin-top: 0.2rem; }}
    </style>
</head>
<body>
    <div class="header">
        <h1>HEKAOS Offer Letter Engine</h1>
        <p>Where Cutting-Edge Tech Awakens Ancient Lore</p>
    </div>
    <div class="date-section">
        <p>{current_date}</p>
        <p>{company_name}</p>
    </div>
    <div class="content">
        <h2>{subject_line}</h2>
        <p>Dear {employee_name},</p>
        {body_html}
    </div>
    <div class="signature">
        <p>Sincerely,</p>
        <p class="signature-name">{hiring_manager}</p>
        <p class="signature-title">{hiring_title}</p>
        <p class="signature-title">{company_name}</p>
    </div>
    <footer>
        <div class="footer-brand">HEKAOS Offer Letter Engine</div>
        <div class="footer-tagline">Where Cutting-Edge Tech Awakens Ancient Lore</div>
    </footer>
</body>
</html>"""
            
        except Exception as e:
            print(f"PDF generation error: {e}")
            # Fallback
            final_html = f"""<!DOCTYPE html>
<html>
<head><meta charset="utf-8">
<style>@page {{ size: A4; margin: 1in; }} body {{ font-family: Arial; line-height: 1.6; }}</style>
</head>
<body><pre>{html_content}</pre></body>
</html>"""
        
        # Generate PDF
        pdf_buffer = BytesIO()
        HTML(string=final_html).write_pdf(pdf_buffer)
        pdf_buffer.seek(0)
        return pdf_buffer