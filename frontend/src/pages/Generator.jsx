import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DesignTemplateCarousel from '../components/DesignTemplateCarousel';
import DesignTemplatePreviewModal from '../components/DesignTemplatePreviewModal';
import OfferTypeSelector from '../components/OfferTypeSelector';
import OfferPreview from '../components/OfferPreview';
import DynamicForm from '../components/DynamicForm';
import composeOfferTemplate from '../utils/composeOfferTemplate';
import designTemplates from '../config/designTemplates';
import offerTemplates from '../config/offerTemplates';

const API_BASE_URL = 'http://localhost:8000';

const Generator = () => {
  // STATE: Design & Content Selection (SEPARATE)
  const [selectedDesignTemplateId, setSelectedDesignTemplateId] = useState('professional-blue');
  const [selectedOfferTemplateId, setSelectedOfferTemplateId] = useState('employment-offer');
  
  // STATE: Form Data
  const [formData, setFormData] = useState({});
  
  // STATE: UI
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewTemplateId, setPreviewTemplateId] = useState(null);
  const [generating, setGenerating] = useState(false);

  // DERIVED STATE: Get selected templates from config
  const selectedDesignTemplate = designTemplates.find(t => t.id === selectedDesignTemplateId);
  const selectedOfferTemplate = offerTemplates.find(t => t.id === selectedOfferTemplateId);
  
  // DERIVED STATE: Final HTML (SINGLE SOURCE OF TRUTH)
  const finalHtml = composeOfferTemplate({
    designTemplate: selectedDesignTemplate,
    offerTemplate: selectedOfferTemplate,
    formData
  });

  // Initialize form data when offer template changes
  useEffect(() => {
    if (selectedOfferTemplate) {
      const initialData = {};
      selectedOfferTemplate.placeholders.forEach(placeholder => {
        initialData[placeholder] = '';
      });
      setFormData(initialData);
    }
  }, [selectedOfferTemplateId]);

  // HANDLERS
  const handleDesignTemplateSelect = (templateId) => {
    setSelectedDesignTemplateId(templateId);
  };

  const handleOfferTemplateSelect = (templateId) => {
    setSelectedOfferTemplateId(templateId);
  };

  const handleFieldChange = (placeholder, value) => {
    setFormData(prev => ({
      ...prev,
      [placeholder]: value
    }));
  };

  const handlePreviewTemplate = (templateId) => {
    setPreviewTemplateId(templateId);
    setPreviewModalOpen(true);
  };

  const handleDownloadPDF = async () => {
    setGenerating(true);
    try {
      // Send EXACT HTML to backend
      const response = await axios.post(
        `${API_BASE_URL}/offers/pdf-direct`,
        {
          html: finalHtml,
          filename: `offer_letter_${selectedOfferTemplateId}_${selectedDesignTemplateId}.pdf`
        },
        { responseType: 'blob' }
      );

      // Download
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

        {/* 1. DESIGN TEMPLATE CAROUSEL */}
        <DesignTemplateCarousel
          templates={designTemplates}
          selectedTemplateId={selectedDesignTemplateId}
          onSelectTemplate={handleDesignTemplateSelect}
          onPreviewTemplate={handlePreviewTemplate}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 2. OFFER TYPE SELECTOR */}
          <div className="lg:col-span-1">
            <OfferTypeSelector
              templates={offerTemplates}
              selectedTemplateId={selectedOfferTemplateId}
              onSelectTemplate={handleOfferTemplateSelect}
            />
          </div>

          {/* 3. PREVIEW + FORM */}
          <div className="lg:col-span-2 space-y-6">
            {/* Preview */}
            <OfferPreview
              finalHtml={finalHtml}
              designTemplate={selectedDesignTemplate}
              onDownloadPDF={handleDownloadPDF}
              generating={generating}
            />

            {/* Dynamic Form */}
            {selectedOfferTemplate && (
              <DynamicForm
                placeholders={selectedOfferTemplate.placeholders}
                fieldValues={formData}
                onFieldChange={handleFieldChange}
              />
            )}
          </div>
        </div>
      </div>

      {/* Design Preview Modal */}
      <DesignTemplatePreviewModal
        template={designTemplates.find(t => t.id === previewTemplateId)}
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        onSelect={handleDesignTemplateSelect}
      />
    </div>
  );
};

export default Generator;