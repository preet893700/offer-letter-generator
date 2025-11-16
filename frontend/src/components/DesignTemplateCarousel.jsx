import React, { useRef } from 'react';

const DesignTemplateCarousel = ({ 
  templates, 
  selectedTemplate, 
  onSelectTemplate, 
  onPreviewTemplate 
}) => {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 320;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getTemplateColor = (id) => {
    const colors = {
      'professional-blue': 'from-blue-500 to-blue-600',
      'modern-gray': 'from-gray-700 to-gray-900',
      'elegant-serif': 'from-stone-500 to-stone-600',
      'minimalist-gold': 'from-yellow-500 to-yellow-600',
      'classic-black': 'from-black to-gray-800'
    };
    return colors[id] || 'from-gray-400 to-gray-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Choose Design Style
      </h2>
      <p className="text-gray-600 mb-6">
        Select how your offer letter will look
      </p>

      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-all"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-12"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {templates.map((template) => (
            <div
              key={template.id}
              className={`flex-shrink-0 w-72 border-2 rounded-lg overflow-hidden transition-all ${
                selectedTemplate?.id === template.id
                  ? 'border-[#D32F2F] shadow-xl'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              {/* Thumbnail */}
              <div className={`h-40 bg-gradient-to-br ${getTemplateColor(template.id)} flex items-center justify-center`}>
                <div className="text-white text-center p-4">
                  <div className="text-3xl font-bold mb-2">Aa</div>
                  <div className="text-sm opacity-90">{template.name}</div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-gray-900 mb-3 text-center">
                  {template.name}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => onPreviewTemplate(template)}
                    className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-all text-sm font-medium"
                  >
                    Preview
                  </button>
                  <button
                    onClick={() => onSelectTemplate(template)}
                    className={`flex-1 px-3 py-2 rounded-md transition-all text-sm font-medium ${
                      selectedTemplate?.id === template.id
                        ? 'bg-[#D32F2F] text-white'
                        : 'bg-gray-800 text-white hover:bg-gray-900'
                    }`}
                  >
                    {selectedTemplate?.id === template.id ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-all"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default DesignTemplateCarousel;