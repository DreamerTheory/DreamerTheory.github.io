import { useEffect } from 'react';

/** Feeds the cursor position to every `.panel` so its hover spotlight follows the mouse. */
export const useSpotlight = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const update = () => {
      frame = 0;
      document.querySelectorAll<HTMLElement>('.panel, .glass').forEach((panel) => {
        const r = panel.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        panel.style.setProperty('--mx', `${x - r.left}px`);
        panel.style.setProperty('--my', `${y - r.top}px`);
      });
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
};
