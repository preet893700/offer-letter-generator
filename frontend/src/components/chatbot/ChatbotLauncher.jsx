import React from 'react';

const ChatbotLauncher = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#D32F2F] 
        text-white shadow-lg hover:shadow-xl transition-all duration-200 z-50
        flex items-center justify-center group
        ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      aria-label="Open chatbot"
    >
      <svg 
        className="w-6 h-6 transition-transform group-hover:scale-110" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" 
        />
      </svg>
      
      {/* Pulse animation ring */}
      <span className="absolute inset-0 rounded-full bg-[#D32F2F] animate-ping opacity-20"></span>
    </button>
  );
};

export default ChatbotLauncher;