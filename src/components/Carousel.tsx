import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { GalleryImage } from '../data/galleryData';
import { ProgressiveImage } from './ProgressiveImage';
import { triggerHaptic } from '../utils/haptics';

interface CarouselProps {
  images: GalleryImage[];
  onImageClick: (imgId: string) => void;
}

export const Carousel: React.FC<CarouselProps> = ({ images, onImageClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Take first 5 images for carousel
  const carouselImages = images.slice(0, 5);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselImages.length) % carouselImages.length);
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentIndex, carouselImages.length]);

  if (carouselImages.length === 0) return null;

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const activeImage = carouselImages[currentIndex];

  // Motion variants for slide transition
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-full overflow-hidden select-none">
      
      {/* Outer frame structure with exact standard aspect ratios */}
      <div className="relative w-full h-[280px] sm:h-[400px] md:h-[500px] bg-stone-900 rounded-2xl overflow-hidden shadow-lg border border-stone-800">
        
        {/* Animated Image Slides */}
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full cursor-zoom-in"
            onClick={() => onImageClick(activeImage.id)}
          >
            <ProgressiveImage
              src={activeImage.imageUrlCompressed}
              alt={activeImage.titleEn}
              className="w-full h-full object-cover transition-transform duration-[1.2s] hover:scale-[1.025]"
              referrerPolicy="no-referrer"
            />
            {/* Dark contrast gradient overlay for captions */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/30 pointer-events-none" />

            {/* In-slide Captions Container */}
            <div className="absolute bottom-6 left-6 right-6 text-white text-left select-text">
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded bg-emerald-600/30 backdrop-blur-md text-[9px] font-mono tracking-widest font-semibold uppercase border border-emerald-500/20 mb-2">
                <Compass className="w-3 h-3 text-emerald-400" />
                <span>Recent Photo Selection</span>
              </span>
              <h3 className="font-display font-bold text-lg md:text-2xl leading-snug tracking-tight">
                {activeImage.titleKn} <span className="font-light text-stone-300 font-sans text-sm md:text-base ml-2">/ {activeImage.titleEn}</span>
              </h3>
              <p className="text-xs text-stone-300 font-sans mt-1 leading-relaxed hidden sm:block max-w-xl">
                {activeImage.desc}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Gutters Left Chevron */}
        <button
          id="carousel-prev-btn"
          onClick={(e) => {
            e.stopPropagation();
            triggerHaptic('pop');
            handlePrev();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-stone-900/80 transition-all cursor-pointer hover:scale-105 active:scale-95"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Gutters Right Chevron */}
        <button
          id="carousel-next-btn"
          onClick={(e) => {
            e.stopPropagation();
            triggerHaptic('pop');
            handleNext();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-stone-900/80 transition-all cursor-pointer hover:scale-105 active:scale-95"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Visual Pagination Indicators */}
      <div className="flex items-center justify-center space-x-2.5 mt-4">
        {carouselImages.map((_, idx) => (
          <button
            key={idx}
            id={`carousel-dot-${idx}`}
            onClick={() => {
              triggerHaptic('tick');
              handleDotClick(idx);
            }}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === idx
                ? 'w-6 bg-emerald-600'
                : 'w-2 bg-stone-300 hover:bg-stone-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
