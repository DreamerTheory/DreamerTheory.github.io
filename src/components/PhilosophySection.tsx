import type { CSSProperties } from 'react';
import { Flame, Heart, Wand2, type LucideIcon } from 'lucide-react';
import { Reveal, RevealText } from '@/components/Reveal';
import { site } from '@/lib/site';

type Pillar = { icon: LucideIcon; title: string; description: string };

const pillars: Pillar[] = [
  {
    icon: Wand2,
    title: 'Mischief & Magic',
    description:
      "The best games have a spark of rebellious creativity. Every world we make starts with a devilish 'what if' that breaks the rules in the most delightful way.",
  },
  {
    icon: Heart,
    title: 'Stories That Stick',
    description:
      'Games are emotional roller coasters that stay with you. We craft stories that make you laugh, cry and everything in between, because the best stories are felt, not just played.',
  },
  {
    icon: Flame,
    title: 'Playful Innovation',
    description:
      'Why be serious when you can be seriously fun? We chase mechanics that feel natural and exciting, building depth through joyful, intuitive design.',
  },
];

// The outer div is the still hover area; only the card inside lifts.
// Quote words light up one after another as the card scrolls through the screen
const quote = [
  { text: 'We don’t just make games. We craft' },
  { text: 'delightful chaos.', className: 'text-devil-red' },
];
const quoteWords = quote.flatMap((part) => part.text.split(' ').map((word) => ({ word, className: part.className ?? '' })));
const quoteLabel = quote.map((p) => p.text).join(' ');

const PillarCard = ({ pillar, index, large = false }: { pillar: Pillar; index: number; large?: boolean }) => (
  <div className="group h-full">
    <article
      className={`panel flex h-full flex-col overflow-clip p-8 transition-transform duration-300 group-hover:-translate-y-1 sm:p-9 ${
        large ? 'lg:p-12' : ''
      }`}
    >
      {large && (
        <div
          className="sunburst sl-parallax pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] opacity-60 transition-transform duration-[2s] group-hover:rotate-45"
          aria-hidden
        />
      )}
      <div className="relative flex items-start justify-between">
        <span className="sticker grid h-14 w-14 place-items-center rounded-2xl !shadow-[4px_4px_0_#E0362C] transition-transform duration-300 group-hover:-rotate-6">
          <pillar.icon className="h-6 w-6 text-devil-red" strokeWidth={2.5} />
        </span>
        <span
          className="font-display text-6xl font-extrabold leading-none text-transparent"
          style={{ WebkitTextStroke: '1.5px rgba(255, 236, 214, 0.18)' }}
          aria-hidden
        >
          0{index + 1}
        </span>
      </div>
      <div className="relative mt-auto pt-10">
        <h3
          className={`font-display font-bold text-cream transition-colors group-hover:text-devil-gold ${
            large ? 'text-3xl sm:text-4xl' : 'text-2xl'
          }`}
        >
          {pillar.title}
        </h3>
        <p className={`mt-3 leading-relaxed text-cream/65 ${large ? 'max-w-lg text-lg' : ''}`}>{pillar.description}</p>
      </div>
    </article>
  </div>
);

export const PhilosophySection = () => {
  const [first, second, third] = pillars;

  return (
    <section id="philosophy" className="relative z-10 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Our philosophy</p>
            <RevealText
              className="section-title mt-4"
              parts={[{ text: 'Built on' }, { text: 'creative chaos', className: 'text-ember' }]}
            />
          </div>
          <p className="max-w-md text-lg text-cream/65">
            Three principles guide everything we make and define what it means to be a DreamerTheory
            experience.
          </p>
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          <Reveal variant="left" className="md:col-span-4">
            <PillarCard pillar={first} index={0} large />
          </Reveal>
          <Reveal variant="right" delay={120} className="md:col-span-2">
            <PillarCard pillar={second} index={1} />
          </Reveal>
          <Reveal variant="left" delay={80} className="md:col-span-2">
            <PillarCard pillar={third} index={2} />
          </Reveal>

          {/* Manifesto card */}
          <Reveal variant="zoom" delay={160} className="md:col-span-4">
            <figure className="sticker relative flex h-full flex-col justify-between overflow-clip rounded-[1.75rem] p-8 !shadow-[10px_10px_0_#E0362C] sm:p-10 lg:p-12">
              <div
                className="halftone pointer-events-none absolute -right-8 -top-8 h-48 w-48 opacity-50 [mask-image:radial-gradient(circle,#000_20%,transparent_70%)]"
                aria-hidden
              />
              <span className="font-display text-7xl font-extrabold leading-[0.5] text-devil-red" aria-hidden>
                &ldquo;
              </span>
              <blockquote
                aria-label={quoteLabel}
                className="relative mt-4 font-display text-3xl font-extrabold leading-[1.05] text-ink-900 sm:text-[2.75rem]"
              >
                {quoteWords.map(({ word, className }, i) => (
                  <span key={`${word}-${i}`} aria-hidden>
                    <span
                      className={`sl-word ${className}`}
                      style={{ animationRange: `cover ${16 + i * 3.5}% cover ${28 + i * 3.5}%` } as CSSProperties}
                    >
                      {word}
                    </span>
                    {i < quoteWords.length - 1 ? ' ' : null}
                  </span>
                ))}
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-3">
                <img src={site.logo} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-lg border-2 border-ink-900" />
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-ink-900/60">The DreamerTheory team</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
