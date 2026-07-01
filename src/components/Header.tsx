import React, { useState, useEffect } from 'react';
import { Menu, X, Home, FileText, Camera, Palette, BookOpen, Edit3 } from 'lucide-react';
import { PageType } from '../hooks/useHashRouter';
import { useDb } from '../context/DbContext';
import { triggerHaptic } from '../utils/haptics';

interface HeaderProps {
  activePage: PageType;
  onNavigate: (page: PageType) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [spinRotation, setSpinRotation] = useState(0);
  const { siteSettings, editModeActive, setSiteSettingsTab } = useDb();

  const brandLogo = siteSettings?.headerBrandLogo || 'M';
  const brandName = siteSettings?.headerBrandName || 'Manjunatha P.';
  const brandSub = siteSettings?.headerBrandSub || 'ಮಂಜುನಾಥ ಪಿ. • SRF Math';

  const isImageLogo = typeof brandLogo === 'string' && (
    brandLogo.startsWith('http://') ||
    brandLogo.startsWith('https://') ||
    brandLogo.startsWith('/') ||
    brandLogo.includes('.png') ||
    brandLogo.includes('.jpg') ||
    brandLogo.includes('.jpeg') ||
    brandLogo.includes('.webp') ||
    brandLogo.includes('.svg') ||
    brandLogo.startsWith('data:image/')
  );

  const finalLogoUrl = isImageLogo 
    ? brandLogo 
    : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150&h=150&fm=png';

  const heroConfigs: Record<PageType, { title: string; subtitle: string }> = {
    home: {
      title: siteSettings?.homeHeaderTitle || 'Manjunatha P.',
      subtitle: siteSettings?.homeHeaderDesc || 'Senior Research Fellow, Department of Mathematics',
    },
    cv: {
      title: siteSettings?.cvHeaderTitle || 'Curriculum Vitae',
      subtitle: siteSettings?.cvHeaderDesc || 'Academic Qualifications, Research Contributions, & Technical Competencies',
    },
    photography: {
      title: siteSettings?.photoHeaderTitle || 'Photography Portfolio',
      subtitle: siteSettings?.photoHeaderDesc || 'Capturing symmetric geometries, organic rhythms, and natural light lattices',
    },
    drawings: {
      title: siteSettings?.drawingsHeaderTitle || 'Graphite & Ink Sketches',
      subtitle: siteSettings?.drawingsHeaderDesc || 'Manual perspective renderings, fractal trees, and geometric symmetries',
    },
    writings: {
      title: siteSettings?.writingsHeaderTitle || 'Selected Writings',
      subtitle: siteSettings?.writingsHeaderDesc || 'Exploring literature, poetic symmetries, narratives, and mathematical proofs',
    },
  };
  
  const currentHero = heroConfigs[activePage] || heroConfigs.home;

  // Scroll tracking to transition visual styling
  useEffect(() => {
    // Disabled scrolling/floating behavior based on user request
    const handleScroll = () => {
      setScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navItems = [
    { id: 'home' as PageType, label: 'Home', icon: Home },
    { id: 'cv' as PageType, label: 'CV', icon: FileText },
    { id: 'photography' as PageType, label: 'Photography', icon: Camera },
    { id: 'drawings' as PageType, label: 'Drawings', icon: Palette },
    { id: 'writings' as PageType, label: 'Writings', icon: BookOpen },
  ];

  const handleLinkClick = (pageId: PageType) => {
    triggerHaptic('pop');
    onNavigate(pageId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Professional Transparent Top Navigation Bar */}
      <header
        id="navigation-header"
        className="absolute top-0 left-0 right-0 w-full z-50 transition-all duration-500 bg-gradient-to-b from-stone-950/80 to-transparent border-b border-white/10"
      >
        <div className="max-w-[1600px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            
            {/* Logo & Brand Name */}
            <div 
              className="flex items-center gap-4 cursor-pointer group"
              onClick={() => handleLinkClick('home')}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-stone-700 group-hover:border-stone-500 transition-colors shrink-0">
                <img
                  src={finalLogoUrl}
                  alt="Brand Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-white font-display font-bold tracking-widest uppercase text-sm md:text-base">
                  {brandName}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className={`text-sm font-sans font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
                      isActive ? 'text-white border-b-2 border-emerald-500 pb-1' : 'text-stone-400 hover:text-stone-200 border-b-2 border-transparent pb-1'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden p-2 text-stone-300 hover:text-white transition-colors cursor-pointer relative z-50"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Edit Mode Button */}
            {editModeActive && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSiteSettingsTab('branding');
                }}
                className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-700/50 hover:bg-emerald-800 transition-colors cursor-pointer"
                title="Edit Header & Welcome branding details"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide-in Overlay */}
      <div
        id="mobile-drawer-overlay"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-stone-950/60 backdrop-blur-sm z-[100] transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Navigation Drawer Container */}
      <div
        id="mobile-drawer-container"
        className={`fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-stone-950 z-[110] shadow-2xl border-r border-stone-800 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 overflow-y-auto">
          {/* Header row in mobile menu */}
          <div className="flex items-center justify-between pb-6 border-b border-stone-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-700 bg-stone-900 flex items-center justify-center shrink-0">
                <img src={finalLogoUrl} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold uppercase tracking-widest text-white text-sm leading-tight max-w-[150px] truncate">
                  {brandName}
                </span>
              </div>
            </div>
            <button
              id="mobile-drawer-close"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Actions/Links Vertical Stack */}
          <nav className="mt-8 space-y-3">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full flex items-center space-x-4 px-4 py-4 rounded-2xl font-sans text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-emerald-400 bg-emerald-900/20 border border-emerald-800/50 shadow-sm'
                      : 'text-stone-400 hover:bg-stone-800/60 hover:text-stone-200'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-500' : 'text-stone-500'}`} />
                  <span className="uppercase tracking-[0.1em] font-bold">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
};
