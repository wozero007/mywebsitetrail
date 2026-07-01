import React, { useState } from 'react';
import { useHashRouter } from './hooks/useHashRouter';
import { useAssetProtection } from './hooks/useAssetProtection';
import { ShieldAlert, X } from 'lucide-react';

// Layout & Global Components
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { WritingViewerModal } from './components/WritingViewerModal';
import { AdminControls } from './components/AdminControls';

// Context
import { useDb } from './context/DbContext';

// Pages
import { Home } from './pages/Home';
import { CV } from './pages/CV';
import { Photography } from './pages/Photography';
import { Drawings } from './pages/Drawings';
import { Writings } from './pages/Writings';

export default function App() {
  // Activate right-click and image-dragging guards
  useAssetProtection();

  const { gallery, dbLoading, authError, setAuthError } = useDb();

  // Hash router coordinate controller
  const {
    page,
    openImgId,
    openWritingId,
    subSolutionIndex,
    navigateTo,
    openImageInLightbox,
    openWritingModal,
  } = useHashRouter();

  // Trigger modal launch with chosen preview limits
  const handleOpenImageInLightbox = (imgId: string) => {
    openImageInLightbox(imgId);
  };

  // Determine Lightbox image context loop
  const lightboxImages = openImgId?.startsWith('draw-') 
    ? gallery.filter(img => img.category === 'sketch') 
    : gallery.filter(img => img.category !== 'sketch');

  // Render loading screen on clean boot
  if (dbLoading) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center font-sans space-y-4">
        <div className="w-10 h-10 border-4 border-stone-200 border-t-emerald-600 rounded-full animate-spin"></div>
        <p className="text-xs text-stone-500 font-mono uppercase tracking-widest animate-pulse">Initializing Mathematics Portfolio...</p>
      </div>
    );
  }

  // Render the corresponding tab context
  const renderPageContent = () => {
    switch (page) {
      case 'home':
        return (
          <Home
            onNavigate={navigateTo}
            onOpenImage={handleOpenImageInLightbox}
          />
        );
      case 'cv':
        return <CV />;
      case 'photography':
        return (
          <Photography
            onOpenImage={handleOpenImageInLightbox}
          />
        );
      case 'drawings':
        return (
          <Drawings
            onOpenImage={handleOpenImageInLightbox}
          />
        );
      case 'writings':
        return <Writings onOpenWriting={(id) => openWritingModal(id, null)} />;
      default:
        return (
          <Home
            onNavigate={navigateTo}
            onOpenImage={handleOpenImageInLightbox}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900 scroll-smooth">
      <div className="flex-col relative w-full">
        {/* Persistent Sticky Navigation Header */}
        <Header activePage={page} onNavigate={navigateTo} />

        {/* Dynamic Image Hero Banner */}
        <HeroBanner page={page} />

        {/* Active Core Manuscript Page Layout */}
        <main className="relative py-4">
          {renderPageContent()}
        </main>
      </div>

      {/* Structured Bottom Scholar Footer */}
      <Footer />

      {/* Persistent Admin Floating Controls Panel */}
      <AdminControls />

      {/* Global Image Lightbox Overlay Portal */}
      {openImgId && (
        <LightboxModal
          openImgId={openImgId}
          allImages={lightboxImages}
          onClose={() => openImageInLightbox(null)}
          onNavigateImg={(id) => openImageInLightbox(id)}
        />
      )}

      {/* Global Scholastic Writings Manuscript & Solutions Portal */}
      {openWritingId && (
        <WritingViewerModal
          openWritingId={openWritingId}
          subSolutionIndex={subSolutionIndex}
          onClose={() => openWritingModal(null, null)}
          onNavigateWriting={(id, idx) => openWritingModal(id, idx)}
        />
      )}

      {/* Access Denied Auth Error Dialog */}
      {authError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white border border-stone-200 rounded-3xl shadow-2xl p-6 overflow-hidden">
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setAuthError(null)}
                className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-full text-rose-600 animate-bounce">
                <ShieldAlert className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-stone-950 text-lg">
                  Access Restricted
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Only the authorized portfolio administrator (<strong className="font-semibold text-emerald-800">manjuoffi@gmail.com</strong>) is permitted to sign in to edit contents.
                </p>
                <p className="text-xs text-stone-400 font-mono">
                  Your current Google Account session has been safely signed out.
                </p>
              </div>

              <div className="pt-2 w-full">
                <button
                  onClick={() => setAuthError(null)}
                  className="w-full py-3 bg-stone-900 hover:bg-stone-850 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer uppercase tracking-wider font-mono"
                >
                  Acknowledge
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

