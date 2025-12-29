import React from 'react';

const OfferTypeSelector = ({ templates, selectedTemplateId, onSelectTemplate }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden h-fit sticky top-24">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Offer Type</h2>
        <p className="text-xs text-gray-600 mt-1">Choose content template</p>
      </div>
      <div className="divide-y divide-gray-200">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template.id)}
            className={`w-full text-left px-6 py-4 transition-all duration-200 ease-in-out ${
              selectedTemplateId === template.id
                ? 'bg-[#D32F2F] text-white shadow-lg'
                : 'bg-white text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{template.name}</div>
                <div className="text-xs opacity-75 mt-0.5">{template.description}</div>
              </div>
              {selectedTemplateId === template.id && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default OfferTypeSelector;