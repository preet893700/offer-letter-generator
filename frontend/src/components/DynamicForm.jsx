import React from 'react';

const DynamicForm = ({ placeholders, fieldValues, onFieldChange }) => {
  const formatLabel = (placeholder) => {
    return placeholder
      .split(/(?=[A-Z])/)
      .join(' ')
      .replace(/^\w/, (c) => c.toUpperCase());
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Fill in Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {placeholders.map((placeholder) => (
          <div key={placeholder} className="space-y-2">
            <label
              htmlFor={placeholder}
              className="block text-sm font-semibold text-gray-700"
            >
              {formatLabel(placeholder)}
            </label>
            <input
              type="text"
              id={placeholder}
              value={fieldValues[placeholder] || ''}
              onChange={(e) => onFieldChange(placeholder, e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder={`Enter ${formatLabel(placeholder).toLowerCase()}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DynamicForm;