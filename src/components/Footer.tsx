import { Github, Twitter, Youtube } from 'lucide-react';
import { navLinks, site } from '@/lib/site';

const socials = [
  { label: 'YouTube', href: site.socials.youtube, icon: Youtube },
  { label: 'X / Twitter', href: site.socials.x, icon: Twitter },
  { label: 'GitHub', href: site.socials.github, icon: Github },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-clip border-t border-white/[0.07] bg-ink-900/60 px-5 pt-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-3">
              <span className="block h-11 w-11 overflow-hidden rounded-xl border-2 border-ink-900 shadow-[3px_3px_0_#E0362C]">
                <img src={site.logo} alt="" width={44} height={44} loading="lazy" className="h-full w-full object-cover" />
              </span>
              <span className="font-display text-xl font-extrabold text-cream">
                Dreamer<span className="text-devil-red">Theory</span>
              </span>
            </a>
            <p className="mt-5 font-display text-2xl font-extrabold text-cream">{site.tagline}.</p>
            <p className="mt-2 text-cream/55">{site.promise}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/40">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-cream/75 transition-colors hover:text-devil-gold">
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={site.docs} target="_blank" rel="noopener" className="text-cream/75 transition-colors hover:text-devil-gold">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/40">Follow</p>
              <ul className="mt-4 space-y-2.5">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-2 text-cream/75 transition-colors hover:text-devil-gold"
                    >
                      <Icon size={15} /> {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] py-6 text-center text-sm text-cream/45 sm:flex-row sm:text-left">
          <p>&copy; {year} DreamerTheory. All rights reserved.</p>
          <p>Made with love and endless mischievous imagination.</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden
        className="sl-rise pointer-events-none -mb-[0.22em] select-none text-center font-display text-[12.5vw] font-extrabold leading-none tracking-tighter text-transparent"
        style={{ WebkitTextStroke: '1px rgba(255, 236, 214, 0.08)' }}
      >
        DreamerTheory
      </p>
    </footer>
  );
};
