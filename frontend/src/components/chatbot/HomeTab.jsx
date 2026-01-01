import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeTab = () => {
  const navigate = useNavigate();

  const actions = [
    {
      id: 1,
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      label: 'Generate Offer Letter',
      description: 'Create a professional offer letter',
      action: () => navigate('/generator')
    },
    {
      id: 2,
      icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      label: 'View Templates',
      description: 'Browse all offer letter templates',
      action: () => navigate('/generator')
    },
    {
      id: 3,
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      label: 'Contact Support',
      description: 'Get help from our team',
      action: () => window.location.href = 'mailto:support@hekaos.com'
    }
  ];

  return (
    <div className="h-full overflow-y-auto p-5 bg-gray-50">
      {/* Welcome Message */}
      <div className="mb-6">
        <div className="flex items-start space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#D32F2F] flex items-center 
            justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
            </svg>
          </div>
          <div className="bg-white rounded-2xl rounded-tl-none p-4 shadow-sm flex-1">
            <p className="text-sm text-gray-800 leading-relaxed">
              👋 <strong>Welcome to HEKAOS!</strong>
              <br />
              <br />
              I'm your offer letter assistant. I can help you create professional 
              offer letters, answer questions about our templates, and guide you 
              through the process.
              <br />
              <br />
              How can I assist you today?
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-1">
          Quick Actions
        </h4>
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.action}
            className="w-full bg-white rounded-xl p-4 shadow-sm hover:shadow-md 
              transition-all duration-200 text-left group border border-gray-100
              hover:border-[#D32F2F]"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center 
                justify-center group-hover:bg-[#D32F2F] transition-colors">
                <svg 
                  className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-gray-900 group-hover:text-[#D32F2F] 
                  transition-colors">
                  {action.label}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">{action.description}</p>
              </div>
              <svg 
                className="w-4 h-4 text-gray-400 group-hover:text-[#D32F2F] 
                  group-hover:translate-x-1 transition-all" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
        <div className="flex items-start space-x-2">
          <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div className="flex-1">
            <p className="text-xs font-semibold text-blue-900 mb-1">Need Help?</p>
            <p className="text-xs text-blue-700 leading-relaxed">
              Check out our FAQs and Articles for detailed guides, or start a 
              conversation to get instant help.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeTab;