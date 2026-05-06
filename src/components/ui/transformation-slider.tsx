import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface TransformationSliderProps {
  before: string;
  after: string;
  title: string;
  description: string;
}

export const TransformationSlider = ({ before, after, title, description }: TransformationSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: MouseEvent | TouchEvent) => {
    if (!isResizing || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const position = ((x - rect.left) / rect.width) * 100;

    if (position >= 0 && position <= 100) {
      setSliderPosition(position);
    }
  };

  const handleMouseDown = () => setIsResizing(true);
  const handleMouseUp = () => setIsResizing(false);

  useEffect(() => {
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isResizing]);

  return (
    <div className="flex flex-col gap-6">
      <div 
        ref={containerRef}
        className="relative aspect-[16/10] w-full rounded-[2.5rem] overflow-hidden select-none cursor-ew-resize border border-border group"
      >
        {/* After Image (Background) */}
        <img 
          src={after} 
          alt="After Transformation" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />

        {/* Before Image (Clip) */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden" 
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src={before} 
            alt="Before Transformation" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Divider Handle */}
        <div 
          className="absolute inset-y-0 w-1 bg-white shadow-xl z-10"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-border">
            <div className="flex gap-1">
              <div className="w-0.5 h-4 bg-dark/20 rounded-full" />
              <div className="w-0.5 h-4 bg-dark/20 rounded-full" />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-6 left-6 px-3 py-1 bg-black/20 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">
          Before
        </div>
        <div className="absolute top-6 right-6 px-3 py-1 bg-black/20 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">
          After
        </div>
      </div>

      <div className="text-center md:text-left">
        <h4 className="text-2xl font-serif italic text-dark mb-2">{title}</h4>
        <p className="text-muted text-sm leading-relaxed max-w-lg">{description}</p>
      </div>
    </div>
  );
};
