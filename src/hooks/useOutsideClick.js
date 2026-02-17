import { useEffect } from 'react';

export function useOutsideClick({ ref, handler, enabled = true }) {
  useEffect(() => {
    if (!enabled) return;

    const listener = (event) => {
      if (!ref?.current || ref.current.contains(event.target)) return;
      handler?.(event);
    };

    document.addEventListener('pointerdown', listener);
    document.addEventListener('touchstart', listener, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [enabled, ref, handler]);
}
