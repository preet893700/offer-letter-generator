import React, { useRef } from "react";

const DesignTemplateCarousel = ({
  templates,
  selectedTemplate,
  onSelectTemplate,
  onPreviewTemplate,
}) => {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 320;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const getTemplateColor = (id) => {
    const colors = {
      "professional-blue": "from-blue-500 to-blue-600",
      "modern-gray": "from-gray-700 to-gray-900",
      "elegant-serif": "from-stone-500 to-stone-600",
      "minimalist-gold": "from-yellow-500 to-yellow-600",
      "classic-black": "from-black to-gray-800",
    };
    return colors[id] || "from-gray-400 to-gray-600";
  };

  return (
    <div className="relative py-4 mb-12">
      {/* Section Header */}
      <h2 className="text-2xl font-bold text-gray-900 mb-1">
        Choose Design Style
      </h2>
      <p className="text-gray-600 mb-6">
        Pick how your offer letter will look
      </p>

      {/* Left minimal fade */}
      <div
        className="pointer-events-none absolute left-0 top-[80px] h-[260px] w-6 z-0
        bg-[linear-gradient(to_right,rgba(255,255,255,0.55),rgba(255,255,255,0))]"
        ></div>


      {/* Right minimal fade */}
      <div
        className="pointer-events-none absolute right-0 top-[80px] h-[260px] w-6 z-0
        bg-[linear-gradient(to_left,rgba(255,255,255,0.55),rgba(255,255,255,0))]"
        ></div>



      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm 
        shadow-sm hover:shadow-md rounded-full p-2 transition-all"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Scrollable carousel (snap + rounded track + clean spacing) */}
      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide py-2 px-2
        snap-x snap-mandatory rounded-xl"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {templates.map((template) => (
          <div
            key={template.id}
            className={`flex-shrink-0 w-72 rounded-lg bg-white border snap-start
              transition-all hover:-translate-y-0.5
              ${
                selectedTemplate?.id === template.id
                  ? "border-[#D32F2F]"
                  : "border-gray-200 hover:border-gray-300"
              }`}
          >
            {/* Thumbnail */}
            <div
              className={`h-40 bg-gradient-to-br ${getTemplateColor(
                template.id
              )} flex items-center justify-center rounded-t-xl`}
            >
              <div className="text-white text-center p-4">
                <div className="text-3xl font-bold mb-1">Aa</div>
                <div className="text-sm opacity-90">{template.name}</div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 text-center mb-3">
                {template.name}
              </h3>

              <div className="flex gap-2">
                <button
                  onClick={() => onPreviewTemplate(template)}
                  className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-md 
                  hover:bg-gray-200 transition text-sm"
                >
                  Preview
                </button>

                <button
                  onClick={() => onSelectTemplate(template)}
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all 
                    ${
                      selectedTemplate?.id === template.id
                        ? "bg-[#D32F2F] text-white"
                        : "bg-gray-800 text-white hover:bg-gray-900"
                    }`}
                >
                  {selectedTemplate?.id === template.id ? "Selected" : "Select"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm 
        shadow-sm hover:shadow-md rounded-full p-2 transition-all"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default DesignTemplateCarousel;
