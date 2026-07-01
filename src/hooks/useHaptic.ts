import { useCallback } from 'react';
import { triggerHaptic } from '../utils/haptics';

export function useHaptic() {
  return useCallback((type: 'light' | 'medium' | 'heavy' | 'success' | 'error' | 'click' | 'double' | 'tick' | 'pop') => {
    triggerHaptic(type);
  }, []);
}
