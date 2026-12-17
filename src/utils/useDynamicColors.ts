import { useEffect } from 'react';

export const useDynamicColors = () => {
  useEffect(() => {
    document.documentElement.style.setProperty('--color-neon', '#65f5e2');
    document.documentElement.style.setProperty('--color-accent', '#9d8cff');
  }, []);
};
