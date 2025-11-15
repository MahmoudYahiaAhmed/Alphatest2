'use client';

import { motion } from 'framer-motion';

export default function Navigation({ currentSlide, totalSlides, onNavigate }) {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 bg-gray-900/80 backdrop-blur-md px-6 py-4 rounded-full border border-neon-blue/30">
        {/* Previous Button */}
        <motion.button
          onClick={() => onNavigate(currentSlide - 1)}
          disabled={currentSlide === 0}
          className="px-4 py-2 rounded-full bg-neon-blue/20 text-neon-blue border border-neon-blue/50 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neon-blue/30 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Prev
        </motion.button>

        {/* Slide Indicators */}
        <div className="flex gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <motion.button
              key={index}
              onClick={() => onNavigate(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-neon-blue w-8'
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="text-neon-blue font-mono text-sm">
          {currentSlide + 1} / {totalSlides}
        </div>

        {/* Next Button */}
        <motion.button
          onClick={() => onNavigate(currentSlide + 1)}
          disabled={currentSlide === totalSlides - 1}
          className="px-4 py-2 rounded-full bg-neon-blue/20 text-neon-blue border border-neon-blue/50 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-neon-blue/30 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Next →
        </motion.button>
      </div>
    </div>
  );
}
