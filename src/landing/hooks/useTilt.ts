import { useCallback, useRef } from 'react';

interface TiltOptions {
  maxRotation?: number;
  scale?: number;
  perspective?: number;
}

export function useTilt(options: TiltOptions = {}) {
  const { maxRotation = 12, scale = 1.02, perspective = 1000 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      if (window.innerWidth < 1024) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      const rotateX = (-mouseY / (rect.height / 2)) * maxRotation;
      const rotateY = (mouseX / (rect.width / 2)) * maxRotation;

      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
        }
      });
    },
    [maxRotation, scale, perspective]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    if (ref.current) {
      ref.current.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
  }, [perspective]);

  return { ref, handleMouseMove, handleMouseLeave };
}
