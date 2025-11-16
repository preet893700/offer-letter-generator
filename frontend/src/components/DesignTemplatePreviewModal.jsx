import React from 'react';

const DesignTemplatePreviewModal = ({ template, isOpen, onClose, onSelect }) => {
  if (!isOpen || !template) return null;

  const getTemplateColor = (id) => {
    const colors = {
      'professional-blue': 'from-blue-500 to-blue-600',
      'modern-gray': 'from-gray-700 to-gray-900',
      'elegant-serif': 'from-stone-500 to-stone-600',
      'minimalist-gold': 'from-yellow-500 to-yellow-600',
      'classic-black': 'from-black to-gray-800'
    };
    return colors[id] || 'from-gray-400 to-gray-600';
  };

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
          <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
            {/* Large Preview */}
            <div className={`h-64 bg-gradient-to-br ${getTemplateColor(template.id)} flex items-center justify-center`}>
              <div className="text-white text-center p-8">
                <div className="text-6xl font-bold mb-4">Aa</div>
                <div className="text-2xl font-semibold mb-2">HEKAOS</div>
                <div className="text-sm opacity-90">Offer Letter Engine</div>
              </div>
            </div>

            {/* Sample Content */}
            <div className="bg-white p-8">
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">November 16, 2025</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Subject: Employment Offer | Sample Company
                </h3>
              </div>

              <p className="text-gray-700 mb-4">Dear John Doe,</p>

              <p className="text-gray-700 mb-4">
                We at Sample Company are pleased to offer you the position of Senior Software Engineer 
                in our Engineering department.
              </p>

              <p className="text-gray-700 mb-4">
                Your starting date will be January 15, 2025. The starting salary is $120,000 per year 
                paid on a monthly basis by direct deposit.
              </p>

              <p className="text-gray-700 mb-6">
                Congratulations! We look forward to working with you.
              </p>

              <div className="border-t-2 pt-4 mt-6">
                <p className="text-gray-700 mb-1">Sincerely,</p>
                <p className="text-gray-900 font-semibold">Jane Smith</p>
                <p className="text-gray-600">HR Manager</p>
              </div>
            </div>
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