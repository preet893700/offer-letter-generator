import React, { useState, useRef, useEffect } from 'react';

const OfferTypeNav = ({ templates, selectedTemplateId, onSelectTemplate }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedTemplate = templates.find(t => t.id === selectedTemplateId);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-14">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-gray-900 
                hover:bg-gray-50 rounded-md transition-all duration-150 font-medium"
            >
              <span>Offer Types</span>
              <svg 
                className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 
                rounded-lg shadow-lg z-50 overflow-hidden animate-fadeIn">
                <div className="py-2">
                  {templates.map((template) => {
                    const isSelected = template.id === selectedTemplateId;
                    
                    return (
                      <button
                        key={template.id}
                        onClick={() => {
                          onSelectTemplate(template.id);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 transition-all duration-150
                          ${isSelected 
                            ? 'bg-[#D32F2F] text-white' 
                            : 'hover:bg-gray-50 text-gray-900'
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-medium">{template.name}</div>
                            <div className={`text-xs mt-0.5 ${isSelected ? 'text-white opacity-90' : 'text-gray-500'}`}>
                              {template.description}
                            </div>
                          </div>
                          {isSelected && (
                            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Show selected template */}
          {selectedTemplate && (
            <div className="ml-4 flex items-center space-x-2 text-sm text-gray-600">
              <span className="text-gray-400">→</span>
              <span className="font-medium text-gray-900">{selectedTemplate.name}</span>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 150ms ease-out;
        }
      `}</style>
    </div>
  );
};

export default OfferTypeNav;