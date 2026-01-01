import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ArticlesTab = () => {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/chatbot/articles');
      setArticles(response.data.articles || []);
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  const handleBackToList = () => {
    setSelectedArticle(null);
  };

  // Article Detail View
  if (selectedArticle) {
    return (
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
          <button
            onClick={handleBackToList}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center 
              justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex-1">
            <p className="text-xs font-medium text-[#D32F2F]">{selectedArticle.category}</p>
            <h3 className="font-semibold text-gray-900 text-sm">{selectedArticle.title}</h3>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="prose prose-sm max-w-none">
            {selectedArticle.content.split('\n').map((paragraph, index) => {
              // Handle headings
              if (paragraph.startsWith('# ')) {
                return (
                  <h1 key={index} className="text-xl font-bold text-gray-900 mt-4 mb-3">
                    {paragraph.replace('# ', '')}
                  </h1>
                );
              }
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-lg font-semibold text-gray-900 mt-3 mb-2">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              // Handle bold text
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <p key={index} className="font-semibold text-gray-900 mt-2">
                    {paragraph.replace(/\*\*/g, '')}
                  </p>
                );
              }
              // Regular paragraph
              if (paragraph.trim()) {
                return (
                  <p key={index} className="text-sm text-gray-700 leading-relaxed mb-3">
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <p className="text-xs text-gray-600 text-center">
            Was this article helpful?
          </p>
          <div className="flex items-center justify-center space-x-2 mt-2">
            <button className="px-4 py-1.5 bg-white border border-gray-300 rounded-lg 
              text-xs hover:bg-gray-50 transition-colors">
              👍 Yes
            </button>
            <button className="px-4 py-1.5 bg-white border border-gray-300 rounded-lg 
              text-xs hover:bg-gray-50 transition-colors">
              👎 No
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Articles List View
  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      {/* Header */}
      <div className="p-4 bg-white border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Help Articles</h3>
        <p className="text-xs text-gray-600 mt-1">Detailed guides and documentation</p>
      </div>

      {/* Articles List */}
      <div className="p-4">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D32F2F]"></div>
          </div>
        ) : (
          <div className="space-y-3">
            {articles.map((article) => (
              <button
                key={article.id}
                onClick={() => handleArticleClick(article)}
                className="w-full bg-white rounded-xl p-4 shadow-sm hover:shadow-md 
                  transition-all duration-200 text-left group border border-gray-100 
                  hover:border-[#D32F2F]"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D32F2F] 
                    to-[#b71c1c] flex items-center justify-center flex-shrink-0 
                    group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-medium text-[#D32F2F] px-2 py-0.5 
                        bg-red-50 rounded">
                        {article.category}
                      </span>
                    </div>
                    <h4 className="font-semibold text-sm text-gray-900 mb-1 
                      group-hover:text-[#D32F2F] transition-colors">
                      {article.title}
                    </h4>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {article.description}
                    </p>
                  </div>
                  <svg 
                    className="w-5 h-5 text-gray-400 group-hover:text-[#D32F2F] 
                      group-hover:translate-x-1 transition-all flex-shrink-0" 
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
        )}

        {!loading && articles.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-sm text-gray-600">No articles available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlesTab;