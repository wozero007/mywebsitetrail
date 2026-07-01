import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    MathJax?: {
      typesetPromise: (elements?: HTMLElement[]) => Promise<void>;
      startup?: { promise: Promise<void> };
      typeset?: (elements?: HTMLElement[]) => void;
    };
  }
}

/**
 * useMathJax — triggers MathJax typesetting whenever `deps` change.
 *
 * Usage:
 *   const ref = useMathJax([content]);
 *   return <div ref={ref}>{'The formula $E = mc^2$ is famous.'}</div>;
 *
 * Any element with class "no-mathjax" will be skipped.
 * Any element with class "mathjax" will be explicitly processed.
 */
export function useMathJax(deps: unknown[] = []) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const typeset = () => {
      if (!window.MathJax) return;

      const el = containerRef.current;
      if (!el) return;

      if (typeof window.MathJax.typesetPromise === 'function') {
        window.MathJax.typesetPromise([el]).catch((err: unknown) => {
          console.warn('MathJax typeset error:', err);
        });
      } else if (typeof window.MathJax.typeset === 'function') {
        window.MathJax.typeset([el]);
      }
    };

    // If MathJax is already loaded, typeset immediately
    if (window.MathJax?.startup?.promise) {
      window.MathJax.startup.promise.then(typeset).catch(() => {});
    } else {
      // Poll until MathJax is ready (CDN async load)
      const interval = setInterval(() => {
        if (window.MathJax?.typesetPromise) {
          clearInterval(interval);
          typeset();
        }
      }, 100);
      // Give up after 10 seconds
      setTimeout(() => clearInterval(interval), 10_000);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}

/**
 * typesetElement — one-shot MathJax typeset for a specific element.
 * Useful outside React hooks (e.g. after dynamic DOM inserts).
 */
export function typesetElement(el: HTMLElement) {
  if (!window.MathJax) return;
  if (typeof window.MathJax.typesetPromise === 'function') {
    window.MathJax.typesetPromise([el]).catch((err: unknown) => {
      console.warn('MathJax typeset error:', err);
    });
  }
}
