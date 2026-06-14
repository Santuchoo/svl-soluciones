import { useState, useEffect } from 'react';

export function useGlow(ms) {
  const [glow, setGlow] = useState(true);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setGlow(false);

      setTimeout(() => {
        setGlow(true);
      }, 100);
    }, ms);

    return () => clearInterval(interval);
  }, [ms]);

  return { glow }
}