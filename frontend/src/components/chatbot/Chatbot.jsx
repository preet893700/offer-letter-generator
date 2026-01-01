import React, { useState } from 'react';
import ChatbotLauncher from './ChatbotLauncher';
import ChatbotPanel from './ChatbotPanel';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <>
      <ChatbotLauncher onClick={handleOpen} isOpen={isOpen} />
      <ChatbotPanel
        isOpen={isOpen}
        onClose={handleClose}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
    </>
  );
};

export default Chatbot;