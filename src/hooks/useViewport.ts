import { useEffect, useState } from 'react';

export const useViewport = () => {
  const read = (): [number, number] => [window.innerWidth, window.innerHeight];
  const [v, set] = useState(read);
  useEffect(() => {
    const on = () => set(read());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return v;
};
