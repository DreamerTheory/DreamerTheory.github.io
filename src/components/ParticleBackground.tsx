import { useEffect, useRef } from 'react';

type Ember = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
  hue: number;
  phase: number;
};

const COLORS = [
  [255, 194, 61], // gold
  [255, 138, 42], // orange
  [236, 66, 55], // red
];

/**
 * Glowing embers drifting up from the bottom of the screen, drawn on a single
 * canvas. Pauses when the tab is hidden and stays still for reduced-motion users.
 */
export const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let embers: Ember[] = [];

    const spawn = (anywhere = false): Ember => {
      const maxLife = 360 + Math.random() * 520;
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : height + 10,
        r: 0.6 + Math.random() * 1.9,
        vy: 0.25 + Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        life: anywhere ? Math.random() * maxLife : 0,
        maxLife,
        hue: Math.floor(Math.random() * COLORS.length),
        phase: Math.random() * Math.PI * 2,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(70, (width * height) / 22000));
      embers = Array.from({ length: target }, () => spawn(true));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.life += 1;
        e.phase += 0.02;
        e.y -= e.vy;
        e.x += e.vx + Math.sin(e.phase) * 0.25;

        if (e.life > e.maxLife || e.y < -20) {
          embers[i] = spawn();
          continue;
        }

        const t = e.life / e.maxLife;
        const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        const flicker = 0.75 + Math.sin(e.phase * 3) * 0.25;
        const alpha = Math.max(0, fade * flicker * 0.85);
        const [r, g, b] = COLORS[e.hue];

        const glow = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 6);
        glow.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
        glow.addColorStop(0.3, `rgba(${r},${g},${b},${alpha * 0.35})`);
        glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(loop);
    };

    resize();
    if (reduceMotion) {
      draw();
    } else {
      frame = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Warm glows that give the black some depth */}
      <div className="sl-bg absolute -top-40 left-1/2 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-devil-red/20 blur-[140px]" />
      <div className="absolute bottom-[-18rem] right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-devil-orange/10 blur-[140px]" />
      <div className="absolute top-1/3 left-[-14rem] h-[28rem] w-[28rem] rounded-full bg-devil-red-darker/50 blur-[120px]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
};
