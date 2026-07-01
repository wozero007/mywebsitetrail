import React, { useEffect, useState } from 'react';
import { X, Share2 } from 'lucide-react';
import { GalleryImage } from '../data/galleryData';
import { useDb } from '../context/DbContext';
import { ProgressiveImage } from './ProgressiveImage';
import { triggerHaptic } from '../utils/haptics';

interface LightboxModalProps {
  openImgId: string | null;
  allImages: GalleryImage[];
  onClose: () => void;
  onNavigateImg: (imgId: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  openImgId,
  allImages,
  onClose,
  onNavigateImg,
}) => {
  const { isAdmin } = useDb();
  const [copied, setCopied] = useState(false);

  // Find active image index in the list
  const activeIndex = allImages.findIndex((img) => img.id === openImgId);
  const activeImage = activeIndex !== -1 ? allImages[activeIndex] : null;

  const handleNext = () => {
    triggerHaptic('pop');
    const nextIdx = (activeIndex + 1) % allImages.length;
    onNavigateImg(allImages[nextIdx].id);
    setCopied(false);
  };

  const handlePrev = () => {
    triggerHaptic('pop');
    const prevIdx = (activeIndex - 1 + allImages.length) % allImages.length;
    onNavigateImg(allImages[prevIdx].id);
    setCopied(false);
  };

  const handleClose = () => {
    triggerHaptic('medium');
    onClose();
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  // Keyboard navigation Hooks
  useEffect(() => {
    if (!openImgId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowRight' && activeIndex !== -1) {
        handleNext();
      } else if (e.key === 'ArrowLeft' && activeIndex !== -1) {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openImgId, activeIndex, allImages]);

  if (!openImgId || !activeImage) return null;

  // Generate deep-link share URL and copy to clipboard or native share sheet
  const handleShare = async () => {
    triggerHaptic('click');
    const deepLinkUrl = `${window.location.origin}${window.location.pathname}#img=${activeImage.id}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: activeImage.titleEn,
          text: `Check out this artwork: ${activeImage.titleEn} (${activeImage.titleKn})`,
          url: deepLinkUrl,
        });
        triggerHaptic('success');
        return;
      } catch (err) {
        // Fallback to copying
      }
    }

    try {
      await navigator.clipboard.writeText(deepLinkUrl);
      triggerHaptic('success');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      triggerHaptic('error');
    }
  };

  // Use compressed resolution, fallback to original if compressed is not set
  const activeSrc = activeImage.imageUrlCompressed || activeImage.imageUrlOriginal;

  return (
    <div
      id="lightbox-scrim"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/90 md:p-6 lg:p-12 touch-none backdrop-blur-sm"
      onClick={handleClose}
    >
      <div 
        className="w-full h-full md:max-w-6xl md:h-[90vh] bg-white md:rounded-lg shadow-2xl flex flex-col relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Header */}
        <div className="flex items-center justify-end px-4 py-3 md:px-6 md:py-4 border-b border-gray-100 bg-white z-10">
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-black transition-colors cursor-pointer p-1"
            aria-label="Close"
          >
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 w-full relative bg-white flex items-center justify-center overflow-hidden">
          <ProgressiveImage
            id="lightbox-focused-image"
            src={activeSrc}
            alt={activeImage.titleEn}
            className="w-full h-full object-contain pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4 border-t border-gray-100 bg-white z-10">
          <div className="flex-1 flex items-center justify-start">
            {/* Show on non-touch screens only */}
            <button
              onClick={handlePrev}
              className="hidden [@media(pointer:fine)]:inline-flex px-5 py-2 md:px-6 md:py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs md:text-sm tracking-wide transition-colors active:scale-95 cursor-pointer"
            >
              PREVIOUS
            </button>
          </div>
          
          <div className="flex items-center space-x-3 md:space-x-4">
            <button
              onClick={handleShare}
              className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors relative active:scale-95 cursor-pointer"
              title="Share image"
            >
              <Share2 className="w-4 h-4 md:w-5 md:h-5" />
              {copied && (
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap">
                  Copied!
                </span>
              )}
            </button>
            <button
              onClick={handleNext}
              className="hidden [@media(pointer:fine)]:inline-flex px-5 py-2 md:px-6 md:py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs md:text-sm tracking-wide transition-colors active:scale-95 cursor-pointer"
            >
              NEXT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

