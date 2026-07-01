import { useState, useEffect } from 'react';
import { WRITINGS_DATA } from '../data/writingsData';

export type PageType = 'home' | 'cv' | 'photography' | 'drawings' | 'writings';

export interface RouteState {
  page: PageType;
  openImgId: string | null;
  openWritingId: string | null;
  subSolutionIndex: number | null; // e.g. ?sub=0
}

export function useHashRouter() {
  const [routeState, setRouteState] = useState<RouteState>({
    page: 'home',
    openImgId: null,
    openWritingId: null,
    subSolutionIndex: null,
  });

  const parseHash = () => {
    const hash = window.location.hash; // e.g. "#photography", "#img=photo-3", "#math-special-functions?sub=0"
    
    if (!hash || hash === '#' || hash === '#home') {
      setRouteState({
        page: 'home',
        openImgId: null,
        openWritingId: null,
        subSolutionIndex: null,
      });
      return;
    }

    // Check if it's the standard page navigation first
    if (hash === '#cv') {
      setRouteState({ page: 'cv', openImgId: null, openWritingId: null, subSolutionIndex: null });
      return;
    }
    if (hash === '#photography') {
      setRouteState({ page: 'photography', openImgId: null, openWritingId: null, subSolutionIndex: null });
      return;
    }
    if (hash === '#drawings') {
      setRouteState({ page: 'drawings', openImgId: null, openWritingId: null, subSolutionIndex: null });
      return;
    }
    if (hash === '#writings') {
      setRouteState({ page: 'writings', openImgId: null, openWritingId: null, subSolutionIndex: null });
      return;
    }

    // Check if it's an image lightbox deep link: #img=photo-1 or #img=draw-3
    if (hash.startsWith('#img=')) {
      const imgId = hash.substring(5);
      // Determine page by ID prefix
      const page: PageType = imgId.startsWith('draw-') ? 'drawings' : 'photography';
      setRouteState({
        page,
        openImgId: imgId,
        openWritingId: null,
        subSolutionIndex: null,
      });
      return;
    }

    // Check if it is a writing item deep link
    // Format could be: #poem-symmetry or #math-special-functions?sub=0
    // Let's strip the leading '#'
    const rawPath = hash.substring(1);
    const [writingIdAndQuery, queryStr] = rawPath.split('?');
    
    // Find if this writing item exists
    const matchedWriting = WRITINGS_DATA.find(w => w.id === writingIdAndQuery);
    if (matchedWriting) {
      let subSolutionIndex: number | null = null;
      if (queryStr && queryStr.startsWith('sub=')) {
        const val = parseInt(queryStr.substring(4), 10);
        if (!isNaN(val)) {
          subSolutionIndex = val;
        }
      }

      setRouteState({
        page: 'writings',
        openImgId: null,
        openWritingId: matchedWriting.id,
        subSolutionIndex,
      });
      return;
    }

    // Default Fallback
    setRouteState({
      page: 'home',
      openImgId: null,
      openWritingId: null,
      subSolutionIndex: null,
    });
  };

  useEffect(() => {
    // Initial parse on load
    parseHash();

    // Listen to hash changes
    window.addEventListener('hashchange', parseHash);
    return () => {
      window.removeEventListener('hashchange', parseHash);
    };
  }, []);

  // Set hash with page & optional parameters
  const navigateTo = (page: PageType) => {
    window.location.hash = page === 'home' ? '' : page;
  };

  const openImageInLightbox = (imgId: string | null) => {
    if (imgId) {
      window.location.hash = `img=${imgId}`;
    } else {
      // Revert flat to active page
      window.location.hash = routeState.page;
    }
  };

  const openWritingModal = (writingId: string | null, subIndex: number | null = null) => {
    if (writingId) {
      const q = subIndex !== null ? `?sub=${subIndex}` : '';
      window.location.hash = `${writingId}${q}`;
    } else {
      window.location.hash = 'writings';
    }
  };

  return {
    ...routeState,
    navigateTo,
    openImageInLightbox,
    openWritingModal,
  };
}
