import React, { useRef, useState, useEffect } from "react";

const DesignTemplateCarousel = ({
  templates,
  selectedTemplate,
  onSelectTemplate,
  onPreviewTemplate,
}) => {
  const carouselRef = useRef(null);
  const [scrollIndex, setScrollIndex] = useState(0);

  const CARD_WIDTH = 480 + 24; // card width + gap

  const scroll = (direction) => {
    if (!carouselRef.current) return;

    const newIndex =
      direction === "left"
        ? Math.max(0, scrollIndex - 1)
        : Math.min(templates.length - 1, scrollIndex + 1);

    setScrollIndex(newIndex);

    carouselRef.current.scrollTo({
      left: newIndex * CARD_WIDTH,
      behavior: "smooth",
    });
  };

  // Track scroll position manually to move indicator bubbles
  const handleManualScroll = () => {
    const el = carouselRef.current;
    if (!el) return;

    const index = Math.round(el.scrollLeft / CARD_WIDTH);
    setScrollIndex(index);
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    el.addEventListener("scroll", handleManualScroll);
    return () => el.removeEventListener("scroll", handleManualScroll);
  }, []);

  const getTemplateColor = (id) => {
    const colors = {
      "professional-blue": "from-blue-500 to-blue-600",
      "modern-gray": "from-gray-500 to-gray-700",
      "elegant-serif": "from-amber-500 to-rose-400",
      "minimalist-gold": "from-yellow-400 to-yellow-500",
      "classic-black": "from-gray-900 to-gray-700",
    };
    return colors[id] || "from-slate-400 to-slate-600";
  };

  return (
    <div className="relative py-4 mb-16">
      {/* Section Header */}
      <h2 className="text-2xl font-bold text-gray-900 mb-1">
        Choose design style
      </h2>
      <p className="text-gray-600 mb-6">
        This style will be applied to the preview and PDF.
      </p>

      {/* Carousel */}
      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto scroll-smooth px-2 py-4 scrollbar-hide
        snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {templates.map((template) => {
          const isSelected = selectedTemplate?.id === template.id;

          return (
            <div
              key={template.id}
              className={`flex-shrink-0 w-[480px] h-56 rounded-2xl 
                bg-white border shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                hover:shadow-[0_6px_24px_rgba(0,0,0,0.08)]
                transition-all duration-200 overflow-hidden snap-center
                ${isSelected ? "border-[#D32F2F]" : "border-gray-200"}`}
            >
              {/* Split layout: Left color block, Right info */}
              <div className="flex h-full w-full">
                {/* Left gradient half */}
                <div
                  className={`w-1/2 h-full bg-gradient-to-br ${getTemplateColor(
                    template.id
                  )} flex items-center justify-center`}
                >
                  <div className="text-white text-center px-4">
                    <div className="text-4xl font-bold mb-1">Aa</div>
                    <div className="text-xs opacity-90 uppercase tracking-wide">
                      {template.name}
                    </div>
                  </div>
                </div>

                {/* Right panel */}
                <div className="w-1/2 flex flex-col justify-between p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {template.name}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {template.description ||
                        "Elegant visual styling for your offer letter."}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => onPreviewTemplate(template)}
                      className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-md 
                      hover:bg-gray-200 text-xs font-medium transition"
                    >
                      Preview
                    </button>

                    <button
                      onClick={() => onSelectTemplate(template)}
                      className={`flex-1 px-3 py-2 rounded-md text-xs font-semibold transition
                      ${
                        isSelected
                          ? "bg-[#D32F2F] text-white"
                          : "bg-gray-800 text-white hover:bg-gray-900"
                      }`}
                    >
                      {isSelected ? "Selected" : "Select"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom slider controls */}
      <div className="flex flex-col items-center mt-6 gap-3">
        {/* Navigation buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => scroll("left")}
            className="h-9 w-9 flex items-center justify-center rounded-full 
            bg-white border border-gray-300 shadow-sm hover:shadow-md
            hover:bg-gray-50 transition"
          >
            <svg
              className="w-4 h-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={() => scroll("right")}
            className="h-9 w-9 flex items-center justify-center rounded-full 
            bg-white border border-gray-300 shadow-sm hover:shadow-md
            hover:bg-gray-50 transition"
          >
            <svg
              className="w-4 h-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Page indicators */}
        <div className="flex gap-2">
          {templates.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full transition-all ${
                i === scrollIndex
                  ? "bg-[#D32F2F] scale-110"
                  : "bg-gray-300 opacity-60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignTemplateCarousel;
