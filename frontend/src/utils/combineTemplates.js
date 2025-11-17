/**
 * Single source of truth for combining design templates with offer content
 * This EXACT HTML is used for both preview and PDF generation
 */

export const combineTemplates = (designTemplate, offerContent, fieldValues = {}) => {
  if (!designTemplate || !offerContent) {
    return '<html><body><p>Loading...</p></body></html>';
  }

  // Replace placeholders in content with actual values
  let processedContent = offerContent;
  Object.keys(fieldValues).forEach(placeholder => {
    if (fieldValues[placeholder]) {
      const regex = new RegExp(`\\[${placeholder}\\]`, 'g');
      processedContent = processedContent.replace(regex, fieldValues[placeholder]);
    }
  });

  // Extract metadata and clean content
  const lines = processedContent.split('\n');
  const contentLines = [];
  let subjectLine = 'Employment Offer';
  let skipNextLines = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (skipNextLines > 0) {
      skipNextLines--;
      continue;
    }

    // Skip metadata
    if (line.startsWith('[Company name]') || 
        line.startsWith('[Date and contact information]')) {
      continue;
    }

    // Extract subject
    if (line.startsWith('Subject:')) {
      subjectLine = line.replace('Subject:', '').trim();
      continue;
    }

    // Skip greeting (we'll add it separately)
    if (line.startsWith('Dear ')) {
      continue;
    }

    // Skip signature lines (we'll add them separately)
    if (line.startsWith('Sincerely,') || 
        line.startsWith('Best regards,') ||
        line === 'Sincerely,' ||
        line === 'Best regards,') {
      // Skip next 3 lines (name, title, company)
      skipNextLines = 3;
      continue;
    }

    // Add valid content lines
    if (line) {
      contentLines.push(line);
    }
  }

  // Format content as HTML
  const formattedContent = formatContentAsHTML(contentLines);

  // Extract key values for template
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  const companyName = fieldValues['Company Name'] || fieldValues['Company name'] || '[Company Name]';
  const employeeName = fieldValues["Employee's First Name"] || '[Employee Name]';
  const hiringManager = fieldValues["Hiring Manager's Name"] || fieldValues['Hiring Manager Name'] || '[Hiring Manager]';
  const hiringTitle = fieldValues['Title'] || '[Title]';

  // Build final HTML with design template CSS
  const finalHtml = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        ${designTemplate.css}
        
        /* Additional layout styles */
        @page { size: A4; margin: 1in; }
        * { box-sizing: border-box; }
        body { margin: 0; padding: 20px; }
        .date-section { 
            text-align: right; 
            font-size: 11pt; 
            margin-bottom: 1.5rem;
            color: inherit;
        }
        .date-section p {
            margin: 0.2rem 0;
        }
        .content-body { 
            margin: 1.5rem 0;
        }
        h2 { 
            font-size: 14pt; 
            font-weight: 600; 
            margin: 0 0 1.5rem 0;
            color: inherit;
        }
        p { 
            margin: 0 0 1rem 0; 
            font-size: 11pt; 
            line-height: 1.6;
            text-align: justify;
        }
        .section-header {
            font-weight: 600;
            margin-top: 1.5rem;
            margin-bottom: 0.5rem;
        }
        .list-item {
            margin-left: 1rem;
            margin-bottom: 0.3rem;
        }
        .signature { 
            margin-top: 2.5rem;
            padding-top: 1.5rem;
        }
        .signature p { 
            margin: 0.3rem 0;
            text-align: left;
        }
        .signature-name { 
            font-weight: bold; 
            font-size: 12pt;
            margin-top: 0.8rem;
        }
        .signature-title { 
            font-size: 10pt;
        }
        footer { 
            text-align: center; 
            font-size: 9pt;
            margin-top: 3rem; 
            padding-top: 1rem;
        }
        footer .footer-brand { 
            font-weight: 600;
        }
        footer .footer-tagline { 
            font-style: italic; 
            margin-top: 0.3rem;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>HEKAOS Offer Letter Engine</h1>
        <p>Where Cutting-Edge Tech Awakens Ancient Lore</p>
    </div>
    
    <div class="date-section">
        <p>${currentDate}</p>
        <p>${companyName}</p>
    </div>
    
    <div class="content">
        <h2>${subjectLine}</h2>
        <p>Dear ${employeeName},</p>
        <div class="content-body">
            ${formattedContent}
        </div>
    </div>
    
    <div class="signature">
        <p>Sincerely,</p>
        <p class="signature-name">${hiringManager}</p>
        <p class="signature-title">${hiringTitle}</p>
        <p class="signature-title">${companyName}</p>
    </div>
    
    <footer>
        <div class="footer-brand">HEKAOS Offer Letter Engine</div>
        <div class="footer-tagline">Where Cutting-Edge Tech Awakens Ancient Lore</div>
    </footer>
</body>
</html>`;

  return finalHtml;
};

/**
 * Format content lines as HTML paragraphs
 */
const formatContentAsHTML = (lines) => {
  const htmlParts = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Section headers (ending with colon)
    if (line.endsWith(':')) {
      htmlParts.push(`<p class="section-header">${line}</p>`);
      continue;
    }

    // List items
    if (line.startsWith('- ')) {
      htmlParts.push(`<p class="list-item">${line}</p>`);
      continue;
    }

    // Regular paragraph
    htmlParts.push(`<p>${line}</p>`);
  }

  return htmlParts.join('\n');
};

export default combineTemplates;