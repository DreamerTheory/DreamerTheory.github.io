import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, site } from '@/lib/site';

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');
  const [lens, setLens] = useState<{ left: number; width: number } | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > window.innerHeight * 1.2);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link for the section currently under the top third of the screen
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = `#${id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Move the glass "lens" under the active link
  useLayoutEffect(() => {
    const measure = () => {
      const el = active ? linkRefs.current[active] : null;
      setLens(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const solid = isScrolled || isOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main"
          className="glass glass-refract mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-2 py-2 pl-3 transition-[background,box-shadow] duration-500 sm:pl-4"
          style={
            {
              '--glass-tint': solid ? 'rgba(18, 8, 9, 0.5)' : 'rgba(255, 236, 214, 0.035)',
              '--glass-blur': '12px',
            } as CSSProperties
          }
        >
          <a href="#top" onClick={close} className="group flex items-center gap-3" aria-label="DreamerTheory home">
            <span className="relative block h-10 w-10 overflow-hidden rounded-xl border-2 border-ink-900 shadow-[3px_3px_0_#E0362C] transition-transform duration-300 group-hover:-rotate-6">
              <img src={site.logo} alt="" width={40} height={40} className="h-full w-full object-cover" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-cream sm:text-xl">
              Dreamer<span className="text-devil-red">Theory</span>
            </span>
          </a>

          <div className="relative hidden items-center gap-1 md:flex">
            {/* Sliding glass lens behind the active link */}
            <span
              aria-hidden
              className={`glass absolute top-0 h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)] ${
                lens ? 'opacity-100' : 'opacity-0'
              }`}
              style={
                {
                  left: lens?.left ?? 0,
                  width: lens?.width ?? 0,
                  '--glass-tint': 'rgba(255, 236, 214, 0.09)',
                  '--glass-blur': '6px',
                } as CSSProperties
              }
            />
            {navLinks.map((link) => (
              <a
                key={link.href}
                ref={(el) => (linkRefs.current[link.href] = el)}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === link.href ? 'text-devil-gold' : 'text-cream/75 hover:text-cream'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={site.docs}
              target="_blank"
              rel="noopener"
              className="relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-cream/75 transition-colors hover:text-cream"
            >
              Docs
              <ArrowUpRight size={14} className="opacity-60" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            {/* Hidden at md: the menu links and this button don't both fit in the pill until lg */}
            <a href="#games" className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex md:hidden lg:inline-flex">
              Our games
            </a>
            <button
              type="button"
              className="glass grid h-10 w-10 place-items-center rounded-full text-cream md:hidden"
              onClick={() => setIsOpen((v) => !v)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`glass glass-dark mx-auto mt-2 max-w-6xl origin-top rounded-[2rem] transition-all duration-300 md:hidden ${
            isOpen ? 'scale-100 opacity-100' : 'pointer-events-none invisible scale-95 opacity-0'
          }`}
        >
          <div className="flex flex-col p-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className={`rounded-2xl px-4 py-3.5 font-display text-2xl font-bold transition-colors hover:bg-white/5 hover:text-devil-gold ${
                  active === link.href ? 'text-devil-gold' : 'text-cream'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={site.docs}
              target="_blank"
              rel="noopener"
              onClick={close}
              className="flex items-center gap-2 rounded-2xl px-4 py-3.5 font-display text-2xl font-bold text-cream transition-colors hover:bg-white/5 hover:text-devil-gold"
            >
              Documentation <ArrowUpRight size={20} className="opacity-60" />
            </a>
            <a href="#games" onClick={close} className="btn-primary mt-2 w-full !py-3.5">
              See our games
            </a>
          </div>
        </div>
      </header>

      {/* Scroll progress */}
      <div
        aria-hidden
        className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-devil-red via-devil-orange to-devil-gold shadow-[0_0_12px_rgba(255,138,42,0.8)]"
      />

      {/* Floating back-to-top bubble */}
      <a
        href="#top"
        aria-label="Back to top"
        className={`glass glass-refract fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full text-cream transition-all duration-500 hover:scale-110 hover:text-devil-gold sm:bottom-8 sm:right-8 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <ArrowUp size={20} />
      </a>
    </>
  );
};
