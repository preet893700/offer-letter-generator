/**
 * Design Template Configuration
 * Controls HOW the offer letter LOOKS (colors, fonts, spacing, layout)
 */

export const designTemplates = [
  {
    id: "professional-blue",
    name: "Professional Blue",
    category: "corporate",
    description: "Modern corporate design with blue accents",
    preview: {
      gradient: "from-blue-500 to-blue-600",
      accentColor: "#2563EB"
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
      baseFontSize: "11pt",
      headingWeight: 600
    },
    layout: {
      pageMargin: "1in",
      headerStyle: "gradient",
      footerStyle: "minimal"
    },
    css: `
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
      h2 { color: #1e40af; }
      .signature { border-top: 3px solid #3b82f6; }
      .signature-name { color: #1e40af; }
      footer .footer-brand { color: #1e40af; }
    `
  },
  {
    id: "modern-gray",
    name: "Modern Gray",
    category: "minimalist",
    description: "Sleek minimalist design with dark tones",
    preview: {
      gradient: "from-gray-500 to-gray-700",
      accentColor: "#6B7280"
    },
    typography: {
      fontFamily: "'Helvetica Neue', -apple-system, sans-serif",
      baseFontSize: "11pt",
      headingWeight: 300
    },
    layout: {
      pageMargin: "1in",
      headerStyle: "solid",
      footerStyle: "minimal"
    },
    css: `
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
      h2 { color: #111827; }
      .signature { border-top: 2px solid #9ca3af; }
      .signature-name { color: #4b5563; }
      footer .footer-brand { color: #6b7280; }
    `
  },
  {
    id: "elegant-serif",
    name: "Elegant Serif",
    category: "traditional",
    description: "Classic serif typography with warm tones",
    preview: {
      gradient: "from-amber-500 to-rose-400",
      accentColor: "#78716C"
    },
    typography: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      baseFontSize: "11pt",
      headingWeight: 400
    },
    layout: {
      pageMargin: "1in",
      headerStyle: "solid",
      footerStyle: "elegant"
    },
    css: `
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
      h2 { color: #57534e; }
      .signature { border-top: 1px solid #d6d3d1; font-style: italic; }
      .signature-name { color: #44403c; }
      footer .footer-brand { color: #57534e; }
    `
  },
  {
    id: "minimalist-gold",
    name: "Minimalist Gold",
    category: "luxury",
    description: "Premium design with gold accents",
    preview: {
      gradient: "from-yellow-400 to-yellow-500",
      accentColor: "#F59E0B"
    },
    typography: {
      fontFamily: "'Helvetica', Arial, sans-serif",
      baseFontSize: "11pt",
      headingWeight: 600
    },
    layout: {
      pageMargin: "1in",
      headerStyle: "minimal",
      footerStyle: "minimal"
    },
    css: `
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
      h2 { color: #92400e; }
      .signature { border-top: 2px solid #fbbf24; }
      .signature-name { color: #b45309; }
      footer .footer-brand { color: #b45309; }
    `
  },
  {
    id: "classic-black",
    name: "Classic Black",
    category: "traditional",
    description: "Timeless black and white design",
    preview: {
      gradient: "from-gray-900 to-gray-700",
      accentColor: "#000000"
    },
    typography: {
      fontFamily: "'Arial', sans-serif",
      baseFontSize: "11pt",
      headingWeight: 700
    },
    layout: {
      pageMargin: "1in",
      headerStyle: "solid",
      footerStyle: "minimal"
    },
    css: `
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
      h2 { color: #000000; }
      .signature { border-top: 3px solid #000000; }
      .signature-name { color: #000000; font-weight: bold; }
      footer .footer-brand { color: #000000; }
    `
  },
  {
  id: "professional-teal",
  name: "Professional Teal",
  category: "corporate",
  description: "Executive professional design with calm teal accents",
  preview: {
    gradient: "from-teal-500 to-teal-600",
    accentColor: "#0D9488"
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
    baseFontSize: "11pt",
    headingWeight: 600
  },
  layout: {
    pageMargin: "1in",
    headerStyle: "solid",
    footerStyle: "minimal"
  },
  css: `
    body { 
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; 
      color: #134e4a;
      line-height: 1.6;
      background: #ffffff;
    }
    .header { 
      background: #0f766e;
      color: white;
      padding: 1.5rem 2rem;
      border-bottom: 4px solid #2dd4bf;
      margin-bottom: 2rem;
    }
    .header h1 { 
      margin: 0;
      font-size: 20pt;
      font-weight: 600;
      color: white;
    }
    .header p { 
      margin: 0.3rem 0 0 0;
      font-size: 10pt;
      opacity: 0.9;
      color: #ecfeff;
    }
    h2 { 
      color: #0f766e; 
      border-bottom: 1px solid #99f6e4;
      padding-bottom: 0.25rem;
    }
    .signature { 
      border-top: 3px solid #2dd4bf; 
      margin-top: 2rem;
    }
    .signature-name { 
      color: #0f766e; 
      font-weight: 600; 
    }
    footer .footer-brand { 
      color: #0f766e; 
    }
  `
}

];

export default designTemplates;