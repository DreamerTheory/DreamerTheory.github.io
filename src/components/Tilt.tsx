import { useRef, type PointerEvent, type ReactNode } from 'react';

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}

const canTilt = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Tilts its children toward the cursor like a collectible card, with an optional glare.
 *
 * The pointer is tracked on a wrapper that never moves, and only the inner layer is
 * rotated. If the rotating element itself were the hover target, its edge would swing
 * out from under the cursor, end the hover, snap back and start it again (a flicker loop).
 */
export const Tilt = ({ children, className = '', max = 10, glare = true }: TiltProps) => {
  const hitRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const hit = hitRef.current;
    const el = tiltRef.current;
    if (!hit || !el || !canTilt()) return;
    const r = hit.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty('--ry', `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
    el.classList.add('is-tilting');
  };

  const onLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.classList.remove('is-tilting');
  };

  return (
    <div ref={hitRef} onPointerMove={onMove} onPointerLeave={onLeave} className={`relative ${className}`}>
      <div ref={tiltRef} className="tilt relative h-full rounded-[inherit]">
        {children}
        {glare && <span className="tilt-glare" aria-hidden />}
      </div>
    </div>
  );
};
