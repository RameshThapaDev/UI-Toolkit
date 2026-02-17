import { useCallback, useRef, useState } from 'react';

export function useClipboard(timeout = 1500) {
  const [hasCopied, setHasCopied] = useState(false);
  const timerRef = useRef(null);

  const copy = useCallback(async (text) => {
    if (!text) return false;

    try {
      await navigator.clipboard.writeText(text);
      setHasCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setHasCopied(false), timeout);
      return true;
    } catch (error) {
      console.error('Copy failed:', error);
      return false;
    }
  }, [timeout]);

  return { copy, hasCopied };
}
