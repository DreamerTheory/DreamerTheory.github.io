import type { CSSProperties } from 'react';
import { ArrowDown, Flame, Gamepad2, Play, Star } from 'lucide-react';
import { games, site } from '@/lib/site';
import { Tilt } from '@/components/Tilt';

const floaters = [
  { icon: Star, className: 'left-[-6%] top-[8%] h-14 w-14', rot: '-12deg', delay: '0s', fill: true },
  { icon: Flame, className: 'right-[-7%] top-[38%] h-16 w-16', rot: '10deg', delay: '1.2s', fill: false },
  { icon: Gamepad2, className: 'left-[2%] bottom-[18%] h-12 w-12 hidden sm:grid', rot: '-8deg', delay: '2.1s', fill: false },
];

export const HeroSection = () => {
  const featured = games[0];

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-24 pt-32 sm:px-8">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div
        className="halftone pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full opacity-30 [mask-image:radial-gradient(circle,#000_20%,transparent_70%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
        {/* Copy */}
        <div className="sl-hero-copy text-center lg:text-left">
          <p className="animate-fadeInUp">
            <span className="sticker inline-flex -rotate-2 items-center gap-2 rounded-full px-4 py-1.5 font-display text-sm font-extrabold uppercase tracking-wide !shadow-[3px_3px_0_#E0362C]">
              <span className="text-devil-red">★</span>
              {site.tagline}
            </span>
          </p>

          <h1 className="mt-7 animate-fadeInUp-delay-1 font-display text-[clamp(2.9rem,7.2vw,5.75rem)] font-extrabold leading-[0.96] text-cream">
            We build worlds{' '}
            <br className="hidden sm:block" />
            worth{' '}
            <span className="relative inline-block whitespace-nowrap">
              <span className="text-ember">dreaming</span>
              <svg
                aria-hidden
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-[0.28em] w-full sm:-bottom-3"
              >
                <path
                  d="M4 16 C 60 4, 120 22, 180 10 S 270 6, 296 14"
                  fill="none"
                  stroke="#E0362C"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="animate-draw"
                />
              </svg>
            </span>{' '}
            about.
          </h1>

          <p className="mx-auto mt-8 max-w-xl animate-fadeInUp-delay-2 text-lg leading-relaxed text-cream/70 sm:text-xl lg:mx-0">
            Story-rich games with a devilish grin. We craft mischievously fun worlds where every
            choice matters and every adventure sticks with you long after the credits roll.
          </p>

          <div className="mt-10 flex animate-fadeInUp-delay-3 flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#games" className="btn-primary w-full !px-7 !py-4 text-base sm:w-auto">
              Explore our worlds
            </a>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noopener"
              className="btn-ghost w-full !px-6 !py-4 text-base sm:w-auto"
            >
              <Play size={16} className="fill-current" />
              Watch devlogs
            </a>
          </div>
        </div>

        {/* Mascot (outer wrapper carries the scroll-away motion) */}
        <div className="sl-hero-art">
        <div className="relative mx-auto w-full max-w-[19rem] animate-scaleIn sm:max-w-[23rem]">
          {/* Sunburst + glow */}
          <div className="sunburst animate-spin-slow pointer-events-none absolute inset-[-55%] motion-reduce:animate-none" aria-hidden />
          <div className="pointer-events-none absolute inset-[-10%] rounded-full bg-devil-red/25 blur-3xl" aria-hidden />

          {/* The Tilt box is the still hover area. The float animation runs inside it,
              so the logo can bob without dragging its hover edge under the cursor. */}
          <Tilt max={12} glare={false} className="rounded-[2.25rem]">
            <div className="animate-float-slow">
              <div className="sticker relative overflow-hidden rounded-[2.25rem] !shadow-[12px_12px_0_#0D0607]">
                <img
                  src={site.logo}
                  alt="DreamerTheory's devil mascot"
                  width={1024}
                  height={1024}
                  draggable={false}
                  className="aspect-square w-full select-none object-cover"
                />
                <span className="tilt-glare" aria-hidden />
              </div>
            </div>
          </Tilt>

          {/* Floating stickers: decorative only, so they never steal the hover */}
          {floaters.map(({ icon: Icon, className, rot, delay, fill }) => (
            <span
              key={rot}
              aria-hidden
              className={`sticker animate-bob pointer-events-none absolute grid select-none place-items-center rounded-2xl !shadow-[4px_4px_0_#E0362C] ${className}`}
              style={{ '--rot': rot, animationDelay: delay } as CSSProperties}
            >
              <Icon
                className={`h-1/2 w-1/2 ${fill ? 'fill-devil-gold text-ink-900' : 'text-devil-red'}`}
                strokeWidth={2.5}
              />
            </span>
          ))}

          {/* Now building chip */}
          {featured && (
            <a
              href="#games"
              className="group absolute -bottom-8 left-1/2 z-10 block w-max -translate-x-1/2 rounded-[1.25rem] lg:-left-12 lg:translate-x-0"
            >
              {/* Only this inner chip lifts; the link around it stays still as the hover area */}
              <span className="glass glass-refract flex items-center gap-3 rounded-[1.25rem] py-2 pl-2 pr-4 transition-transform duration-300 group-hover:-translate-y-1">
                <img
                  src={featured.image}
                  alt=""
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 rounded-xl border-2 border-ink-900 object-cover"
                />
                <span className="text-left">
                  <span className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-devil-gold">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-devil-gold" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-devil-gold" />
                    </span>
                    Now building
                  </span>
                  <span className="block font-display text-base font-bold text-cream group-hover:text-devil-gold">
                    {featured.title}
                  </span>
                </span>
              </span>
            </a>
          )}
        </div>
        </div>
      </div>

      <a
        href="#games"
        aria-label="Scroll to games"
        className="sl-hero-copy absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-cream/40 transition-colors hover:text-devil-gold sm:block"
      >
        <ArrowDown className="h-6 w-6 animate-bounce-subtle" />
      </a>
    </section>
  );
};
