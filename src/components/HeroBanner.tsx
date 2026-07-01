import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit3, ChevronDown, ChevronUp } from 'lucide-react';
import { PageType } from '../hooks/useHashRouter';
import { useDb } from '../context/DbContext';

interface HeroBannerProps {
  page: PageType;
}

interface BannerConfig {
  bgUrl: string;
  title: string;
  subtitle: string;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ page }) => {
  const { siteSettings, editModeActive, setSiteSettingsTab } = useDb();
  const [isExpanded, setIsExpanded] = useState(false);

  const configs: Record<PageType, BannerConfig> = {
    home: {
      bgUrl: siteSettings?.homeHeroBg || 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1920&h=600',
      title: siteSettings?.homeHeaderTitle || 'Manjunatha P.',
      subtitle: siteSettings?.homeHeaderDesc || 'Senior Research Fellow, Department of Mathematics',
    },
    cv: {
      bgUrl: siteSettings?.cvHeroBg || 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1920&h=650',
      title: siteSettings?.cvHeaderTitle || 'Curriculum Vitae',
      subtitle: siteSettings?.cvHeaderDesc || 'Academic Qualifications, Research Contributions, & Technical Competencies',
    },
    photography: {
      bgUrl: siteSettings?.photoHeroBg || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1920&h=600',
      title: siteSettings?.photoHeaderTitle || 'Photography Portfolio',
      subtitle: siteSettings?.photoHeaderDesc || 'Capturing symmetric geometries, organic rhythms, and natural light lattices',
    },
    drawings: {
      bgUrl: siteSettings?.drawingsHeroBg || 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1920&h=600',
      title: siteSettings?.drawingsHeaderTitle || 'Graphite & Ink Sketches',
      subtitle: siteSettings?.drawingsHeaderDesc || 'Manual perspective renderings, fractal trees, and geometric symmetries',
    },
    writings: {
      bgUrl: siteSettings?.writingsHeroBg || 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=1920&h=600',
      title: siteSettings?.writingsHeaderTitle || 'Selected Writings',
      subtitle: siteSettings?.writingsHeaderDesc || 'Exploring literature, poetic symmetries, narratives, and mathematical proofs',
    },
  };

  const current = configs[page] || configs.home;

  // Reset expanded state on page change
  React.useEffect(() => {
    setIsExpanded(false);
  }, [page]);

  const isLongSubtitle = current.subtitle && current.subtitle.length > 120;

  return (
    <div
      id="hero-banner-container"
      className="relative w-full flex items-center justify-center overflow-hidden bg-stone-950 min-h-[220px] md:min-h-[260px] pt-24 pb-8"
    >
      {editModeActive && (
        <button
          onClick={() => setSiteSettingsTab('heroes')}
          className="absolute top-4 right-4 z-20 flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-[11px] font-mono tracking-wide shadow-lg cursor-pointer border border-emerald-500 transition-all hover:scale-105"
          title="Edit Banner backgrounds, titles & subtitles"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Banner</span>
        </button>
      )}
      {/* Background Image with Parallax Fade-in Effect */}
      <motion.div
        key={page}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.35, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute inset-0 bg-cover bg-center select-none pointer-events-none"
        style={{ backgroundImage: `url("${current.bgUrl}")` }}
      />

      {/* Solid to Transparent Vignette Gradients for Text Separation */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-stone-950/40 pointer-events-none" />

      {/* Decorative Diagonal Mesh Accents */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Hero Text Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8 text-center mt-6">
        <h1 className="font-display font-bold uppercase text-white tracking-[0.2em] md:tracking-[0.3em] text-2xl md:text-4xl lg:text-5xl mb-4 drop-shadow-xl">
          {current.title}
        </h1>

        <div className="relative max-w-2xl mx-auto flex flex-col items-center">
          <motion.div
            animate={{ height: isExpanded ? 'auto' : (isLongSubtitle ? 48 : 'auto') }}
            className={`overflow-hidden transition-all duration-500`}
          >
            <p className={`font-sans text-stone-200 text-sm md:text-base tracking-wide font-light opacity-90 leading-relaxed drop-shadow-md ${!isExpanded && isLongSubtitle ? 'line-clamp-2' : ''}`}>
              {current.subtitle}
            </p>
          </motion.div>

          {isLongSubtitle && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              {isExpanded ? (
                <>Read Less <ChevronUp className="w-3.5 h-3.5" /></>
              ) : (
                <>Read More <ChevronDown className="w-3.5 h-3.5" /></>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Elegant Bottom Silhouette Border */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-stone-50 to-transparent pointer-events-none" />
    </div>
  );
};
