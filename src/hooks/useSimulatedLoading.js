import { useState, useCallback, useEffect, useRef } from 'react';

export function useSimulatedLoading(initialDelay = 450) {
  const [isLoading, setIsLoading] = useState(true);
  const timerRef = useRef(null);

  const triggerLoading = useCallback((duration = 420) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsLoading(true);
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, duration);
  }, []);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, initialDelay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [initialDelay]);

  return { isLoading, triggerLoading };
}
