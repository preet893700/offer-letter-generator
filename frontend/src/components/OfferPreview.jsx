import React from 'react';

const OfferPreview = ({ finalHtml, designTemplate, onDownloadPDF, generating }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Preview</h2>
          {designTemplate && (
            <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              Style: {designTemplate.name}
            </span>
          )}
        </div>
        
        {/* CRITICAL: iframe renders EXACT HTML that will become PDF */}
        <div className="border-2 border-gray-200 rounded-lg overflow-hidden bg-white">
          <iframe
            srcDoc={finalHtml}
            className="w-full h-[600px] border-0"
            title="Offer Letter Preview"
            style={{ backgroundColor: 'white' }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={onDownloadPDF}
          disabled={generating}
          className={`bg-[#D32F2F] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
            generating
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-[#b71c1c] shadow-lg hover:shadow-xl'
          }`}
        >
          {generating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Download PDF</span>
            </>
          )}
        </button>

        <button
          className="bg-white text-[#D32F2F] border-2 border-[#D32F2F] px-6 py-3 rounded-lg font-semibold hover:bg-[#D32F2F] hover:text-white transition-all duration-300 flex items-center space-x-2"
          disabled={generating}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>Send Email</span>
        </button>
      </div>
    </div>
  );
};

export default OfferPreview;