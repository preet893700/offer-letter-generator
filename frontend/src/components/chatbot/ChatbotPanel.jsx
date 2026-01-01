import React from 'react';
import ChatbotTabs from './ChatbotTabs';
import HomeTab from './HomeTab';
import ConversationsTab from './ConversationsTab';
import FAQsTab from './FAQsTab';
import ArticlesTab from './ArticlesTab';

const ChatbotPanel = ({ isOpen, onClose, activeTab, onTabChange }) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'conversations':
        return <ConversationsTab />;
      case 'faqs':
        return <FAQsTab />;
      case 'articles':
        return <ArticlesTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div
      className={`fixed bottom-6 right-6 w-[380px] h-[600px] bg-white rounded-2xl 
        shadow-2xl flex flex-col overflow-hidden z-50 transition-all duration-300 ease-out
        ${isOpen 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
    >
      {/* Header */}
      <div className="bg-[#D32F2F] text-white px-5 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-base">HEKAOS Assistant</h3>
            <p className="text-xs text-white/80">Online</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center 
            justify-center transition-colors"
          aria-label="Close chatbot"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <ChatbotTabs activeTab={activeTab} onTabChange={onTabChange} />

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ChatbotPanel;