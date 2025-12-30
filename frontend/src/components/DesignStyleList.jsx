import React, { useState, useRef } from 'react';

const CARD_HEIGHT = 148; // adjust if card height changes
const VISIBLE_CARDS = 4;

const DesignStyleList = ({
  templates,
  selectedTemplateId,
  onSelectTemplate,
  onPreviewTemplate,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelLock = useRef(false);

  const maxIndex = Math.max(0, templates.length - VISIBLE_CARDS);

  const slideUp = () =>
    setActiveIndex((prev) => Math.max(0, prev - 1));

  const slideDown = () =>
    setActiveIndex((prev) => Math.min(maxIndex, prev + 1));

  const handleWheel = (e) => {
    if (wheelLock.current) return;

    wheelLock.current = true;
    e.deltaY > 0 ? slideDown() : slideUp();

    setTimeout(() => {
      wheelLock.current = false;
    }, 300);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">
          Choose design style
        </h2>
        <p className="text-sm text-gray-600">
          This style will be applied to the preview and PDF.
        </p>
      </div>

      {/* Carousel */}
      <div
        className="relative overflow-hidden pr-10"
        style={{ height: CARD_HEIGHT * VISIBLE_CARDS }}
        onWheel={handleWheel}
      >
        {/* Slider Track */}
        <div
          className="transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)]"
          style={{
            transform: `translateY(-${activeIndex * CARD_HEIGHT}px)`,
          }}
        >
          {templates.map((template) => {
            const isSelected = selectedTemplateId === template.id;

            return (
              <div
                key={template.id}
                style={{ height: CARD_HEIGHT }}
                className="px-1 py-2 pr-3"
              >
                <div
                  className={`bg-white rounded-xl border border-gray-200 h-full p-3
                    transition-all
                    ${isSelected
                      ? 'border-[#D32F2F] shadow-md'
                      : 'border-gray-200 hover:shadow-sm'
                    }`}
                >
                  <div className="flex items-center space-x-4 mb-3">
                    <div
                      className={`w-14 h-14 rounded-lg bg-gradient-to-br ${template.preview.gradient}
                      flex items-center justify-center`}
                    >
                      <span className="text-white font-bold">Aa</span>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {template.name}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onPreviewTemplate(template.id)}
                      className="flex-1 text-xs px-2 py-1.5 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      Preview
                    </button>
                    <button
                      onClick={() => onSelectTemplate(template.id)}
                      className={`flex-1 text-xs px-2 py-1.5 rounded font-semibold
                        ${isSelected
                          ? 'bg-[#D32F2F] text-white'
                          : 'bg-gray-800 text-white hover:bg-gray-900'
                        }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="absolute inset-y-0 right-3 flex flex-col justify-center gap-2">
        <button
            onClick={slideUp}
            disabled={activeIndex === 0}
            className="group w-9 h-9 rounded-full bg-white/90 backdrop-blur
            shadow-md border border-gray-200
            flex items-center justify-center
            transition-all hover:scale-105 hover:shadow-lg
            disabled:opacity-30 disabled:hover:scale-100"
        >
            <span className="text-gray-700 text-sm group-hover:-translate-y-0.5 transition-transform">
            ↑
            </span>
        </button>

        <button
            onClick={slideDown}
            disabled={activeIndex === maxIndex}
            className="group w-9 h-9 rounded-full bg-white/90 backdrop-blur
            shadow-md border border-gray-200
            flex items-center justify-center
            transition-all hover:scale-105 hover:shadow-lg
            disabled:opacity-30 disabled:hover:scale-100"
        >
            <span className="text-gray-700 text-sm group-hover:translate-y-0.5 transition-transform">
            ↓
            </span>
        </button>
        </div>

      </div>
    </div>
  );
};

export default DesignStyleList;
