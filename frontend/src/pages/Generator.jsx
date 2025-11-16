import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TemplateSidebar from '../components/TemplateSidebar';
import OfferPreview from '../components/OfferPreview';
import DynamicForm from '../components/DynamicForm';

const API_BASE_URL = 'http://localhost:8000';

const Generator = () => {
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [placeholders, setPlaceholders] = useState([]);
  const [fieldValues, setFieldValues] = useState({});
  const [generatedContent, setGeneratedContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/templates`);
      setTemplates(response.data);
      if (response.data.length > 0) {
        selectTemplate(response.data[0]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching templates:', error);
      setLoading(false);
    }
  };

  const selectTemplate = async (template) => {
    setSelectedTemplate(template);
    setGeneratedContent(template.content);
    
    try {
      const response = await axios.get(
        `${API_BASE_URL}/templates/${template._id}/placeholders`
      );
      setPlaceholders(response.data.placeholders);
      
      const initialValues = {};
      response.data.placeholders.forEach(placeholder => {
        initialValues[placeholder] = '';
      });
      setFieldValues(initialValues);
    } catch (error) {
      console.error('Error fetching placeholders:', error);
    }
  };

  const handleFieldChange = (placeholder, value) => {
    const updatedValues = { ...fieldValues, [placeholder]: value };
    setFieldValues(updatedValues);
    generatePreview(updatedValues);
  };

  const generatePreview = (values) => {
    let content = selectedTemplate.content;
    Object.keys(values).forEach(placeholder => {
      if (values[placeholder]) {
        const regex = new RegExp(`\\[${placeholder}\\]`, 'g');
        content = content.replace(regex, values[placeholder]);
      }
    });
    setGeneratedContent(content);
  };

  const handleDownloadPDF = async () => {
    setGenerating(true);
    try {
      // Generate HTML content (use current preview content)
      let htmlContent = `<html><body><pre>${generatedContent}</pre></body></html>`;
      
      // Try to generate offer with current field values
      try {
        const generateResponse = await axios.post(
          `${API_BASE_URL}/offers/generate`,
          {
            template_id: selectedTemplate._id,
            field_values: fieldValues
          }
        );
        htmlContent = generateResponse.data.html_content;
      } catch (err) {
        console.log('Using fallback HTML content');
      }

      // Request professional PDF with field values (works even if empty)
      const response = await axios.post(
        `${API_BASE_URL}/offers/pdf`,
        {
          html_content: htmlContent,
          field_values: fieldValues,
          filename: 'offer_letter_hekaos.pdf'
        },
        { responseType: 'blob' }
      );

      // Download the PDF
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'offer_letter_hekaos.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to generate PDF. Please try again or contact support.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D32F2F] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Generate offer letter:
          </h1>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Template Sidebar */}
          <div className="lg:col-span-1">
            <TemplateSidebar
              templates={templates}
              selectedTemplate={selectedTemplate}
              onSelectTemplate={selectTemplate}
            />
          </div>

          {/* Right: Preview and Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Preview */}
            <OfferPreview
              content={generatedContent}
              onDownloadPDF={handleDownloadPDF}
              generating={generating}
            />

            {/* Dynamic Form */}
            {placeholders.length > 0 && (
              <DynamicForm
                placeholders={placeholders}
                fieldValues={fieldValues}
                onFieldChange={handleFieldChange}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Generator;