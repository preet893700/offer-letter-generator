import React, { useMemo } from 'react';
import combineTemplates from '../utils/combineTemplates';

const DesignTemplatePreviewModal = ({ template, isOpen, onClose, onSelect }) => {
  // Generate preview HTML with sample data - BEFORE early return
  const previewHtml = useMemo(() => {
    if (!template) return '';
    
    const sampleContent = `Subject: Employment Offer | Sample Company

Dear John Doe,

We at Sample Company are pleased to offer you the position of Senior Software Engineer in our Engineering department.

Your starting date will be January 15, 2025. The starting salary is $120,000 per year paid on a monthly basis by direct deposit.

Congratulations! We look forward to working with you.`;

    const sampleFieldValues = {
      'Company Name': 'Sample Company',
      "Employee's First Name": 'John Doe',
      "Hiring Manager's Name": 'Jane Smith',
      'Title': 'HR Manager'
    };

    return combineTemplates(template, sampleContent, sampleFieldValues);
  }, [template]);

  // Early return AFTER hooks
  if (!isOpen || !template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{template.name}</h2>
            <p className="text-sm text-gray-600 mt-1">Design Template Preview</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Preview Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="border-2 border-gray-200 rounded-lg overflow-hidden bg-white">
            {/* Render ACTUAL styled preview using iframe */}
            <iframe
              srcDoc={previewHtml}
              className="w-full h-[500px] border-0"
              title="Design Template Preview"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-medium"
          >
            Close
          </button>
          <button
            onClick={() => {
              onSelect(template);
              onClose();
            }}
            className="px-6 py-2 bg-[#D32F2F] text-white rounded-lg hover:bg-[#b71c1c] transition-all font-medium"
          >
            Select This Design
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignTemplatePreviewModal;