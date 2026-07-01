import { useEffect } from 'react';

export function useAssetProtection() {
  useEffect(() => {
    // Disable right-click across the entire page
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Disable image dragging across the page
    const handleDragStart = (e: DragEvent) => {
      if ((e.target as HTMLElement).tagName === 'IMG') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);
}
