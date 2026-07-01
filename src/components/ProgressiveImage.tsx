import React, { useState, useEffect } from 'react';

export interface ProgressiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  placeholderSrc?: string;
  containerClassName?: string;
}

/**
 * Parses and generates optimal responsive resolutions from popular CDNs like Unsplash and Picsum.
 */
export function getOptimizedUrls(url: string) {
  if (!url) {
    return {
      placeholder: '',
      thumbnail: '',
      original: ''
    };
  }

  // 1. Unsplash URLs
  if (url.includes('images.unsplash.com')) {
    try {
      const baseUrl = url.split('?')[0];
      return {
        placeholder: `${baseUrl}?auto=format&fit=crop&q=20&w=50&blur=10`,
        thumbnail: `${baseUrl}?auto=format&fit=crop&q=75&w=600`, // Crisp 600px grid standard (Retina-ready)
        original: `${baseUrl}?auto=format&fit=crop&q=90&w=1600`
      };
    } catch {
      // Fallback
    }
  }

  // 2. Picsum.photos URLs
  // Standard formats: https://picsum.photos/id/124/800/600 or https://picsum.photos/id/124/1600/1600
  if (url.includes('picsum.photos')) {
    const parts = url.split('/');
    const idIdx = parts.indexOf('id');
    if (idIdx !== -1 && idIdx + 3 < parts.length) {
      const id = parts[idIdx + 1];
      const w = parseInt(parts[idIdx + 2], 10);
      const h = parseInt(parts[idIdx + 3], 10);
      
      if (!isNaN(w) && !isNaN(h)) {
        const ratio = w / h;
        const placeholderW = 50;
        const placeholderH = Math.round(50 / ratio);
        const thumbW = 500; // Perfect standard size for grid rendering (crisp yet extremely fast)
        const thumbH = Math.round(500 / ratio);
        const originalW = 1600;
        const originalH = Math.round(1600 / ratio);

        const baseParts = parts.slice(0, idIdx + 2).join('/'); // "https://picsum.photos/id/{id}"
        return {
          placeholder: `${baseParts}/${placeholderW}/${placeholderH}`,
          thumbnail: `${baseParts}/${thumbW}/${thumbH}`,
          original: `${baseParts}/${originalW}/${originalH}`
        };
      }
    }
  }

  // Default fallback for self-hosted / direct upload URLs
  return {
    placeholder: url,
    thumbnail: url,
    original: url
  };
}

/**
 * Drop-in Progressive Image Loading component.
 * Displays a blurred placeholder instantly, and crossfades to the loaded, optimized thumbnail.
 */
export const ProgressiveImage: React.FC<ProgressiveImageProps> = ({
  src,
  placeholderSrc,
  alt = 'Photographic asset',
  className = '',
  containerClassName = '',
  loading = 'lazy',
  ...props
}) => {
  const { placeholder: autoPlaceholder, thumbnail: autoThumbnail } = getOptimizedUrls(src);
  const finalPlaceholder = placeholderSrc || autoPlaceholder;
  const finalThumbnail = autoThumbnail;

  const [currentSrc, setCurrentSrc] = useState(finalPlaceholder);
  const [isHighResLoaded, setIsHighResLoaded] = useState(false);

  useEffect(() => {
    // Reset state when source image changes
    setIsHighResLoaded(false);
    setCurrentSrc(finalPlaceholder);

    const img = new Image();
    img.src = finalThumbnail;
    img.onload = () => {
      setCurrentSrc(finalThumbnail);
      setIsHighResLoaded(true);
    };
  }, [src, finalPlaceholder, finalThumbnail]);

  return (
    <div className={`relative overflow-hidden w-full h-full bg-stone-100 ${containerClassName}`}>
      {/* Background Micro shimmer animation shown before any assets resolve */}
      {!isHighResLoaded && (
        <div className="absolute inset-0 bg-linear-to-r from-stone-100 via-stone-200/50 to-stone-100 animate-pulse z-0" />
      )}

      {/* Actual rendered image */}
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        className={`${className} transition-all duration-[800ms] ease-out ${
          isHighResLoaded 
            ? 'filter-none opacity-100 scale-100' 
            : 'filter-blur-lg scale-[1.03] opacity-60'
        }`}
        {...props}
      />
    </div>
  );
};
