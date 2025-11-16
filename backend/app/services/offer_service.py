import re
from io import BytesIO
from weasyprint import HTML, CSS
from jinja2 import Template
from app.services.template_service import TemplateService
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
from app.config import settings
from datetime import datetime
import os

class OfferService:
    @staticmethod
    def extract_placeholders(content: str) -> list:
        """Extract all placeholders [field_name] from template content"""
        pattern = r'\[([^\]]+)\]'
        placeholders = re.findall(pattern, content)
        return list(set(placeholders))  # Remove duplicates
    
    @staticmethod
    def _format_content_as_html(content: str) -> str:
        """Convert plain text content to formatted HTML paragraphs"""
        # Split by double newlines to identify paragraphs
        paragraphs = content.split('\n\n')
        html_parts = []
        
        for para in paragraphs:
            para = para.strip()
            if not para:
                continue
                
            # Check if it's a list item or structured content
            if para.startswith('-') or para.startswith('•'):
                # Format as list
                items = para.split('\n')
                html_parts.append('<div class="compensation-details">')
                for item in items:
                    item = item.strip()
                    if item:
                        # Remove leading dash/bullet
                        item = re.sub(r'^[-•]\s*', '', item)
                        html_parts.append(f'<p>• {item}</p>')
                html_parts.append('</div>')
            else:
                # Regular paragraph
                # Replace single newlines with <br> within paragraph
                para = para.replace('\n', '<br/>')
                html_parts.append(f'<p>{para}</p>')
        
        return '\n'.join(html_parts)
    
    @staticmethod
    def _get_template_html() -> str:
        """Load the HTML template for PDF generation"""
        template_path = os.path.join(
            os.path.dirname(__file__), 
            '..', 
            'templates', 
            'offer_letter_template.html'
        )
        
        # Fallback inline template if file doesn't exist
        if not os.path.exists(template_path):
            return """<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    @page { size: A4; margin: 1in; }
    body {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
      color: #333333;
      line-height: 1.6;
      font-size: 12pt;
      margin: 0;
      padding: 0;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5em;
      padding-bottom: 1em;
      border-bottom: 1px solid #e0e0e0;
    }
    .company-name {
      font-family: "Orbitron", "Helvetica", Arial, sans-serif;
      font-size: 16pt;
      font-weight: bold;
      color: #003B73;
      margin: 0;
      line-height: 1.2;
    }
    .company-tagline {
      font-size: 9pt;
      font-style: italic;
      color: #666666;
      margin: 4px 0 0 0;
    }
    .contact-info {
      text-align: right;
      font-size: 11pt;
      color: #555555;
    }
    .contact-info p { margin: 0; line-height: 1.4; }
    .company-header {
      font-weight: 600;
      color: #003B73;
      margin-bottom: 0.5em;
      font-size: 11pt;
    }
    .subject {
      color: #003B73;
      font-size: 13pt;
      font-weight: bold;
      margin: 1.2em 0 1em 0;
      line-height: 1.3;
    }
    .greeting { margin-bottom: 1em; font-size: 12pt; }
    p {
      margin: 0 0 1em 0;
      text-align: justify;
      font-size: 12pt;
      line-height: 1.6;
    }
    .compensation-details {
      margin: 1.2em 0;
      padding-left: 1em;
    }
    .compensation-details p { margin: 0.5em 0; }
    .signature {
      margin-top: 2.5em;
      padding-top: 1em;
      border-top: 2px solid #FFB400;
    }
    .signature p { margin: 0.3em 0; text-align: left; }
    .signature-name {
      font-weight: bold;
      font-size: 12pt;
      color: #003B73;
      margin-top: 0.5em;
    }
    .signature-title {
      font-size: 11pt;
      color: #555555;
    }
    footer {
      text-align: center;
      font-size: 9pt;
      color: #777777;
      margin-top: 3em;
      padding-top: 1em;
      border-top: 1px solid #f0f0f0;
    }
    footer .footer-brand {
      font-weight: 600;
      color: #003B73;
    }
    footer .footer-tagline {
      font-style: italic;
      margin-top: 0.2em;
    }
    strong { font-weight: 600; color: #003B73; }
  </style>
</head>
<body>
  <header>
    <div class="logo-section">
      <div class="company-info">
        <div class="company-name">HEKAOS</div>
        <div class="company-tagline">Offer Letter Engine</div>
      </div>
    </div>
    <div class="contact-info">
      <p>{{ date }}</p>
      <p>{{ contact_info }}</p>
    </div>
  </header>

  <main>
    <div class="company-header">{{ company_name }}</div>
    
    <h1 class="subject">Subject: {{ subject_line }}</h1>

    <p class="greeting">Dear {{ employee_first_name }},</p>

    {{ body_content }}

    <div class="signature">
      <p class="closing">Sincerely,</p>
      <p class="signature-name">{{ hiring_manager_name }}</p>
      <p class="signature-title">{{ hiring_manager_title }}</p>
      <p class="signature-company">{{ company_name }}</p>
    </div>
  </main>

  <footer>
    <div class="footer-brand">HEKAOS Offer Letter Engine</div>
    <div class="footer-tagline">Where Cutting-Edge Tech Awakens Ancient Lore</div>
  </footer>
</body>
</html>"""
        
        with open(template_path, 'r', encoding='utf-8') as f:
            return f.read()
    
    @staticmethod
    async def generate_offer(template_id: str, field_values: dict) -> dict:
        """Generate offer letter by replacing placeholders"""
        template = await TemplateService.get_template_by_id(template_id)
        if not template:
            raise ValueError(f"Template {template_id} not found")
        
        content = template["content"]
        
        # Replace placeholders with actual values
        for placeholder, value in field_values.items():
            content = content.replace(f"[{placeholder}]", value)
        
        # Generate preview HTML (simple version for frontend)
        preview_html = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <style>
                body {{
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 800px;
                    margin: 40px auto;
                    padding: 20px;
                }}
                .letter-content {{
                    white-space: pre-wrap;
                    font-size: 14px;
                }}
            </style>
        </head>
        <body>
            <div class="letter-content">{content}</div>
        </body>
        </html>
        """
        
        return {
            "html_content": preview_html,
            "preview_text": content,
            "field_values": field_values
        }
    
    @staticmethod
    def generate_pdf(html_content: str, field_values: dict = None) -> BytesIO:
        """Convert HTML to professional PDF using WeasyPrint with enhanced formatting"""
        
        try:
            # Always try to use professional template
            # Get the professional template
            template_html = OfferService._get_template_html()
            template = Template(template_html)
            
            # Prepare template variables with safe defaults
            current_date = datetime.now().strftime("%B %d, %Y")
            
            # Extract key fields with empty string defaults (no validation)
            if field_values:
                company_name = field_values.get('Company Name', field_values.get('Company name', '[Company Name]'))
                employee_first_name = field_values.get("Employee's First Name", '[Employee Name]')
                designation = field_values.get('designation', '[Position]')
                hiring_manager_name = field_values.get("Hiring Manager's Name", 
                                                       field_values.get('Hiring Manager Name', '[Hiring Manager]'))
                hiring_manager_title = field_values.get('Title', 
                                                        field_values.get('hiring_manager_title', '[Title]'))
                contact_info = field_values.get('Date and contact information', company_name)
            else:
                company_name = '[Company Name]'
                employee_first_name = '[Employee Name]'
                designation = '[Position]'
                hiring_manager_name = '[Hiring Manager]'
                hiring_manager_title = '[Title]'
                contact_info = '[Contact Information]'
            
            # Determine subject line
            subject_line = f"Employment Offer | {company_name}"
            
            # Extract the preview text if available
            if isinstance(html_content, str) and '<pre' in html_content:
                # Extract content from preview HTML
                match = re.search(r'<pre[^>]*>(.*?)</pre>', html_content, re.DOTALL)
                if match:
                    plain_content = match.group(1)
                else:
                    plain_content = html_content
            else:
                plain_content = html_content
            
            # Remove any existing HTML tags
            plain_content = re.sub(r'<[^>]+>', '', plain_content)
            
            # Split content into sections
            lines = plain_content.split('\n')
            
            # Skip header lines (company name, date, subject)
            body_start = 0
            for i, line in enumerate(lines):
                if line.strip().lower().startswith('dear '):
                    body_start = i + 1
                    break
            
            # Get body content (skip signature at end)
            body_lines = []
            signature_start = len(lines)
            for i in range(body_start, len(lines)):
                line = lines[i].strip()
                if line.lower() in ['sincerely,', 'best regards,', 'regards,']:
                    signature_start = i
                    break
                if line and not line.startswith('---'):
                    body_lines.append(line)
            
            # Join body content
            body_text = '\n\n'.join([line for line in body_lines if line])
            
            # Format as HTML
            body_html = OfferService._format_content_as_html(body_text)
            
            # Render template with all values (empty or filled)
            rendered_html = template.render(
                date=current_date,
                contact_info=contact_info,
                company_name=company_name,
                subject_line=subject_line,
                employee_first_name=employee_first_name,
                body_content=body_html,
                hiring_manager_name=hiring_manager_name,
                hiring_manager_title=hiring_manager_title
            )
            
            html_to_convert = rendered_html
            
        except Exception as e:
            # If anything fails, fallback to simple HTML conversion
            print(f"Template rendering failed, using fallback: {e}")
            html_to_convert = html_content
        
        # Generate PDF
        pdf_buffer = BytesIO()
        HTML(string=html_to_convert).write_pdf(
            pdf_buffer,
            stylesheets=[CSS(string='''
                @page {
                    size: A4;
                    margin: 1in;
                }
            ''')]
        )
        pdf_buffer.seek(0)
        return pdf_buffer
    
    @staticmethod
    async def send_email(to_email: str, subject: str, html_content: str, 
                        candidate_name: str, pdf_buffer: BytesIO = None):
        """Send offer letter via email"""
        if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
            raise ValueError("SMTP credentials not configured")
        
        msg = MIMEMultipart()
        msg['From'] = settings.SMTP_USER
        msg['To'] = to_email
        msg['Subject'] = subject
        
        # Email body with HEKAOS branding
        body = f"""
        Dear {candidate_name},
        
        Please find attached your offer letter from HEKAOS Offer Letter Engine.
        
        We look forward to working with you!
        
        Best regards,
        HEKAOS HR Team
        
        ---
        Where Cutting-Edge Tech Awakens Ancient Lore
        """
        msg.attach(MIMEText(body, 'plain'))
        
        # Attach PDF if provided
        if pdf_buffer:
            pdf_buffer.seek(0)
            part = MIMEBase('application', 'octet-stream')
            part.set_payload(pdf_buffer.read())
            encoders.encode_base64(part)
            part.add_header('Content-Disposition', 
                          'attachment; filename=offer_letter_hekaos.pdf')
            msg.attach(part)
        
        # Send email
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
            server.starttls()
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(msg)
        
        return {"status": "sent", "to": to_email}