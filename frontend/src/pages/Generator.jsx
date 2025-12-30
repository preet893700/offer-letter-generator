import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OfferTypeNav from '../components/OfferTypeNav';
import DesignStyleList from '../components/DesignStyleList';
import DesignTemplatePreviewModal from '../components/DesignTemplatePreviewModal';
import OfferPreview from '../components/OfferPreview';
import DynamicForm from '../components/DynamicForm';
import composeOfferTemplate from '../utils/composeOfferTemplate';
import designTemplates from '../config/designTemplates';
import offerTemplates from '../config/offerTemplates';

const API_BASE_URL = 'http://localhost:8000';

const Generator = () => {
  // STATE: Design & Content Selection (SEPARATE) - UNCHANGED
  const [selectedDesignTemplateId, setSelectedDesignTemplateId] = useState('professional-blue');
  const [selectedOfferTemplateId, setSelectedOfferTemplateId] = useState('employment-offer');
  
  // STATE: Form Data - UNCHANGED
  const [formData, setFormData] = useState({});
  
  // STATE: UI - UNCHANGED
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewTemplateId, setPreviewTemplateId] = useState(null);
  const [generating, setGenerating] = useState(false);

  // DERIVED STATE - UNCHANGED
  const selectedDesignTemplate = designTemplates.find(t => t.id === selectedDesignTemplateId);
  const selectedOfferTemplate = offerTemplates.find(t => t.id === selectedOfferTemplateId);
  
  // DERIVED STATE: Final HTML (SINGLE SOURCE OF TRUTH) - UNCHANGED
  const finalHtml = composeOfferTemplate({
    designTemplate: selectedDesignTemplate,
    offerTemplate: selectedOfferTemplate,
    formData
  });

  // Initialize form data when offer template changes - UNCHANGED
  useEffect(() => {
    if (selectedOfferTemplate) {
      const initialData = {};
      selectedOfferTemplate.placeholders.forEach(placeholder => {
        initialData[placeholder] = '';
      });
      setFormData(initialData);
    }
  }, [selectedOfferTemplateId]);

  // HANDLERS - ALL UNCHANGED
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
      const response = await axios.post(
        `${API_BASE_URL}/offers/pdf-direct`,
        {
          html: finalHtml,
          filename: `offer_letter_${selectedOfferTemplateId}_${selectedDesignTemplateId}.pdf`
        },
        { responseType: 'blob' }
      );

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
    <>
      {/* NEW: Offer Type Navigation Bar (below header, not sticky) */}
      <OfferTypeNav
        templates={offerTemplates}
        selectedTemplateId={selectedOfferTemplateId}
        onSelectTemplate={handleOfferTemplateSelect}
      />

      {/* Main Content Area */}
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Generate Offer Letter
            </h1>
            <p className="text-gray-600">
              Choose a design style, select offer type, fill in details, and download your professional offer letter
            </p>
          </div>

          {/* NEW LAYOUT: Two Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
            {/* LEFT COLUMN: Design Style List (Vertical) */}
            <div>
              <DesignStyleList
                templates={designTemplates}
                selectedTemplateId={selectedDesignTemplateId}
                onSelectTemplate={handleDesignTemplateSelect}
                onPreviewTemplate={handlePreviewTemplate}
              />
            </div>

            {/* RIGHT COLUMN: Preview + Form (UNCHANGED) */}
            <div className="space-y-6">
              {/* Preview - UNCHANGED */}
              <OfferPreview
                finalHtml={finalHtml}
                designTemplate={selectedDesignTemplate}
                onDownloadPDF={handleDownloadPDF}
                generating={generating}
              />

              {/* Dynamic Form - UNCHANGED */}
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
      </div>

      {/* Design Preview Modal - UNCHANGED */}
      <DesignTemplatePreviewModal
        template={designTemplates.find(t => t.id === previewTemplateId)}
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        onSelect={handleDesignTemplateSelect}
      />
    </>
  );
};

export default Generator;