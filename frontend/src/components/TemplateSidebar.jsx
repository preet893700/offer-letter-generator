import React from 'react';

const TemplateSidebar = ({ templates, selectedTemplate, onSelectTemplate }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Templates</h2>
      </div>
      <div className="divide-y divide-gray-200">
        {templates.map((template) => (
          <button
            key={template._id}
            onClick={() => onSelectTemplate(template)}
            className={`w-full text-left px-6 py-4 transition-all duration-200 ease-in-out ${
              selectedTemplate?._id === template._id
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="font-medium">{template.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSidebar;