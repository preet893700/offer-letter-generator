import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DesignTemplateCarousel from '../components/DesignTemplateCarousel';
import DesignTemplatePreviewModal from '../components/DesignTemplatePreviewModal';
import OfferTypeSelector from '../components/OfferTypeSelector';
import OfferPreview from '../components/OfferPreview';
import DynamicForm from '../components/DynamicForm';
import combineTemplates from '../utils/combineTemplates';

const API_BASE_URL = 'http://localhost:8000';

const Generator = () => {
  // Design Templates State
  const [designTemplates, setDesignTemplates] = useState([]);
  const [selectedDesignTemplate, setSelectedDesignTemplate] = useState(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  // Offer Types State
  const [offerTypes, setOfferTypes] = useState([]);
  const [selectedOfferType, setSelectedOfferType] = useState(null);

  // Form State
  const [placeholders, setPlaceholders] = useState([]);
  const [fieldValues, setFieldValues] = useState({});
  
  // SINGLE SOURCE OF TRUTH: Final HTML used for BOTH preview AND PDF
  const [finalHtml, setFinalHtml] = useState('');

  // UI State
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchTemplatesAndOfferTypes();
  }, []);

  // Regenerate HTML whenever design, content, or field values change
  useEffect(() => {
    if (selectedDesignTemplate && selectedOfferType) {
      const html = combineTemplates(
        selectedDesignTemplate, 
        selectedOfferType.content,
        fieldValues
      );
      setFinalHtml(html);
    }
  }, [selectedDesignTemplate, selectedOfferType, fieldValues]);

  const fetchTemplatesAndOfferTypes = async () => {
    try {
      // Fetch design templates
      const designResponse = await axios.get(`${API_BASE_URL}/templates/design`);
      setDesignTemplates(designResponse.data);
      
      if (designResponse.data.length > 0) {
        setSelectedDesignTemplate(designResponse.data[0]);
      }

      // Fetch offer types
      const offerResponse = await axios.get(`${API_BASE_URL}/templates/offertypes`);
      setOfferTypes(offerResponse.data);
      
      if (offerResponse.data.length > 0) {
        selectOfferType(offerResponse.data[0]);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching templates:', error);
      setLoading(false);
    }
  };

  const selectOfferType = (offerType) => {
    setSelectedOfferType(offerType);
    setPlaceholders(offerType.placeholders);
    
    // Initialize field values
    const initialValues = {};
    offerType.placeholders.forEach(placeholder => {
      initialValues[placeholder] = '';
    });
    setFieldValues(initialValues);
  };

  const handleFieldChange = (placeholder, value) => {
    setFieldValues(prev => ({
      ...prev,
      [placeholder]: value
    }));
    // HTML will auto-regenerate via useEffect
  };

  const handlePreviewTemplate = (template) => {
    setPreviewTemplate(template);
    setPreviewModalOpen(true);
  };

  const handleSelectDesignTemplate = (template) => {
    setSelectedDesignTemplate(template);
    // HTML will auto-regenerate via useEffect
  };

  const handleDownloadPDF = async () => {
    setGenerating(true);
    try {
      // Send the EXACT same HTML that's shown in preview
      const response = await axios.post(
        `${API_BASE_URL}/offers/pdf-direct`,
        {
          html: finalHtml,
          filename: `offer_letter_${selectedOfferType.id}_${selectedDesignTemplate.id}.pdf`
        },
        { responseType: 'blob' }
      );

      // Download the PDF
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `offer_letter_hekaos.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to generate PDF. Please try again.');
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
            Generate Offer Letter
          </h1>
          <p className="text-gray-600">
            Choose a design style, select offer type, fill in details, and download your professional offer letter
          </p>
        </div>

        {/* 1. DESIGN TEMPLATE CAROUSEL (TOP) */}
        <DesignTemplateCarousel
          templates={designTemplates}
          selectedTemplate={selectedDesignTemplate}
          onSelectTemplate={handleSelectDesignTemplate}
          onPreviewTemplate={handlePreviewTemplate}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 2. OFFER TYPE SELECTOR (LEFT) */}
          <div className="lg:col-span-1">
            <OfferTypeSelector
              offerTypes={offerTypes}
              selectedOfferType={selectedOfferType}
              onSelectOfferType={selectOfferType}
            />
          </div>

          {/* 3. PREVIEW + FORM (RIGHT) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Preview - Shows EXACT final HTML */}
            <OfferPreview
              finalHtml={finalHtml}
              designTemplate={selectedDesignTemplate}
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

      {/* Design Preview Modal */}
      <DesignTemplatePreviewModal
        template={previewTemplate}
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        onSelect={handleSelectDesignTemplate}
      />
    </div>
  );
};

export default Generator;