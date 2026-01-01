import React, { useState, useEffect } from 'react';
import ChatWindow from './ChatWindow';
import axios from 'axios';

const ConversationsTab = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/chatbot/conversations');
      setConversations(response.data.conversations || []);
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConversationClick = (conv) => {
    setSelectedConversation(conv);
  };

  const handleBackToList = () => {
    setSelectedConversation(null);
    fetchConversations(); // Refresh list
  };

  const handleNewConversation = () => {
    setSelectedConversation({ id: null, messages: [] }); // New conversation
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString();
  };

  if (selectedConversation) {
    return (
      <ChatWindow
        conversation={selectedConversation}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="p-4 bg-white border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Your Conversations</h3>
        <button
          onClick={handleNewConversation}
          className="px-3 py-1.5 bg-[#D32F2F] text-white rounded-lg text-sm 
            font-medium hover:bg-[#b71c1c] transition-colors flex items-center space-x-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>New</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D32F2F]"></div>
          </div>
        ) : conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full px-6 text-center">
            <svg className="w-16 h-16 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <p className="text-sm font-medium text-gray-900 mb-1">No conversations yet</p>
            <p className="text-xs text-gray-600 mb-4">Start a new conversation to get help</p>
            <button
              onClick={handleNewConversation}
              className="px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm 
                font-medium hover:bg-[#b71c1c] transition-colors"
            >
              Start Conversation
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => handleConversationClick(conv)}
                className="w-full p-4 hover:bg-white transition-colors text-left 
                  flex items-start space-x-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D32F2F] 
                  to-[#b71c1c] flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <p className="font-medium text-sm text-gray-900 truncate pr-2 
                      group-hover:text-[#D32F2F] transition-colors">
                      {conv.title}
                    </p>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {formatTime(conv.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2">{conv.last_message}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationsTab;