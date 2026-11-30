import type { ReactNode } from 'react';
import { ArrowUpRight, Bell, Clock, Lock, Play } from 'lucide-react';
import { games, site, type Game } from '@/lib/site';
import { Reveal, RevealText } from '@/components/Reveal';
import { Tilt } from '@/components/Tilt';

const statusStyles: Record<Game['status'], string> = {
  Released: 'text-emerald-300',
  'Coming Soon': 'text-devil-gold',
  'In Development': 'text-devil-orange',
};

const Badge = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span
    className={`glass glass-dark inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${className}`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
    {children}
  </span>
);

/**
 * Collectible-style card. The Tilt wrapper is the hover area and never moves,
 * so hovering near an edge can't flicker.
 */
const CardShell = ({ children }: { children: ReactNode }) => (
  <Tilt max={7} className="group h-full rounded-[1.75rem]">
    <article className="panel flex h-full flex-col overflow-clip p-3">{children}</article>
  </Tilt>
);

const CardArt = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`relative aspect-square overflow-clip rounded-[1.25rem] border-2 border-ink-900 ${className}`}>
    {children}
  </div>
);

const CardBody = ({
  title,
  tagline,
  description,
  children,
}: {
  title: string;
  tagline: string;
  description: string;
  children: ReactNode;
}) => (
  <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
    <h3 className="font-display text-3xl font-extrabold leading-none text-cream">{title}</h3>
    <p className="mt-2 font-display text-lg font-medium text-devil-gold">{tagline}</p>
    <p className="mt-3 leading-relaxed text-cream/65">{description}</p>
    {children}
  </div>
);

const GameCard = ({ game, featured }: { game: Game; featured: boolean }) => (
  <CardShell>
    <CardArt>
      <img
        src={game.image}
        alt={`${game.title} key art`}
        width={1024}
        height={1024}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="sl-img h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
        <Badge className={statusStyles[game.status]}>{game.status}</Badge>
        {featured && (
          <span className="sticker rotate-6 rounded-full px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wide !shadow-[3px_3px_0_#E0362C]">
            Featured
          </span>
        )}
      </div>
    </CardArt>

    <CardBody title={game.title} tagline={game.tagline} description={game.description}>
      <ul className="mt-5 flex flex-wrap gap-2">
        {game.tags.map((tag) => (
          <li key={tag} className="glass rounded-full px-3 py-1 text-xs text-cream/85">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        {game.playtime && (
          <p className="mb-4 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-cream/60">
            <Clock size={14} /> Playtime <span className="ml-auto font-display font-bold text-cream">{game.playtime}</span>
          </p>
        )}
        <a href={game.link} target="_blank" rel="noopener" className="btn-primary w-full !py-3.5">
          {game.linkLabel}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </CardBody>
  </CardShell>
);

/** Teaser for the next, unannounced game. */
const SecretCard = () => (
  <CardShell>
    <CardArt className="bg-ink-900">
      <div className="sunburst pointer-events-none absolute inset-[-40%] opacity-70 transition-transform duration-[2s] group-hover:rotate-45" aria-hidden />
      <div className="halftone pointer-events-none absolute inset-0 opacity-20" aria-hidden />
      {/* Mascot silhouette */}
      <img
        src={site.logo}
        alt=""
        aria-hidden
        draggable={false}
        className="absolute inset-[18%] h-[64%] w-[64%] rounded-[2rem] object-cover opacity-50 blur-[2px] brightness-0"
      />
      <span className="sticker absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 -rotate-6 place-items-center rounded-3xl font-display text-5xl font-extrabold text-devil-red transition-transform duration-500 group-hover:rotate-6">
        ?
      </span>
      <div className="absolute inset-x-0 top-0 p-3">
        <Badge className="text-devil-gold">Under wraps</Badge>
      </div>
      <Lock className="absolute bottom-4 right-4 h-5 w-5 text-cream/40" aria-hidden />
    </CardArt>

    <CardBody
      title="Secret project"
      tagline="Something devilish is brewing"
      description="Our next world is still in the cauldron. Join the newsletter and you'll hear about it before anyone else."
    >
      <div className="mt-auto pt-6">
        <a href="#contact" className="btn-ghost w-full !py-3.5">
          <Bell size={16} />
          Get notified
        </a>
      </div>
    </CardBody>
  </CardShell>
);

/** Points people at the YouTube devlogs. */
const DevlogCard = () => (
  <CardShell>
    <CardArt className="bg-devil-red">
      <div className="sunburst pointer-events-none absolute inset-[-40%] opacity-60 mix-blend-multiply" aria-hidden />
      <div className="halftone pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply" aria-hidden />
      <span className="glass glass-refract absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white transition-transform duration-500 group-hover:scale-110">
        <Play className="ml-1 h-10 w-10 fill-current" />
      </span>
      <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center font-display text-4xl font-extrabold uppercase tracking-tight text-ink-900/80">
        Devlogs
      </p>
      <div className="absolute inset-x-0 top-0 p-3">
        <Badge className="text-cream">On YouTube</Badge>
      </div>
    </CardArt>

    <CardBody
      title="Behind the scenes"
      tagline="Watch us build, bug by bug"
      description="Follow every prototype, art pass and happy accident in our devlog series."
    >
      <div className="mt-auto pt-6">
        <a href={site.socials.youtube} target="_blank" rel="noopener" className="btn-ghost w-full !py-3.5">
          <Play size={16} className="fill-current" />
          Watch on YouTube
        </a>
      </div>
    </CardBody>
  </CardShell>
);

export const FeaturedGames = () => {
  return (
    <section id="games" className="relative z-10 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Our games</p>
            <RevealText
              className="section-title mt-4"
              parts={[{ text: 'Featured' }, { text: 'worlds', className: 'text-ember' }]}
            />
          </div>
          <p className="max-w-md text-lg text-cream/65">
            Carefully crafted universes, each with its own story, characters and delightfully
            mischievous mysteries waiting to be found.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game, i) => (
            <Reveal key={game.title} variant="flip" delay={i * 140} className="h-full">
              <GameCard game={game} featured={i === 0} />
            </Reveal>
          ))}
          <Reveal variant="flip" delay={games.length * 140} className="h-full">
            <SecretCard />
          </Reveal>
          <Reveal variant="flip" delay={(games.length + 1) * 140} className="h-full">
            <DevlogCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
