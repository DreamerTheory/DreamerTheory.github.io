import { ArrowUpRight, Github, Mail, Send, Twitter, Youtube } from 'lucide-react';
import { site } from '@/lib/site';
import { Reveal, RevealText } from '@/components/Reveal';

const socials = [
  { label: 'YouTube', note: 'Devlogs', href: site.socials.youtube, icon: Youtube },
  { label: 'X / Twitter', note: 'News & updates', href: site.socials.x, icon: Twitter },
  { label: 'GitHub', note: 'Unity tools', href: site.socials.github, icon: Github },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="relative z-10 px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <p className="eyebrow justify-center">Say hello</p>
          <RevealText
            className="section-title mt-4"
            parts={[{ text: 'Let’s' }, { text: 'connect', className: 'text-ember' }]}
          />
          <p className="mt-6 text-lg text-cream/65">
            Have a question, a wild idea, or just want to talk games? We&rsquo;d love to hear from
            fellow dreamers and rebels.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact details */}
          <Reveal variant="left" className="h-full">
            <div className="panel flex h-full flex-col p-6 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-cream">Get in touch</h3>

              <p className="mt-2 text-cream/60">Collabs, press, playtests or just a hello. We read everything.</p>

              {/* The link is a fixed hover area; only the inner card lifts */}
              <a href={`mailto:${site.email}`} className="group mt-8 block rounded-2xl">
                <span className="glass flex items-center gap-4 rounded-2xl p-4 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-devil-red text-white shadow-[0_8px_20px_-6px_rgba(224,54,44,0.8)]">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">Email us</span>
                    <span className="block break-all text-sm font-medium text-cream group-hover:text-devil-gold sm:text-base">{site.email}</span>
                  </span>
                  <ArrowUpRight size={18} className="ml-auto shrink-0 text-cream/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-devil-gold" />
                </span>
              </a>

              <div className="mt-auto pt-10">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cream/50">Follow the journey</p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {socials.map(({ label, note, href, icon: Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener" className="group block rounded-2xl">
                      <span className="glass flex h-full items-center gap-3 rounded-2xl p-4 transition-transform duration-300 group-hover:-translate-y-1 sm:flex-col sm:items-start">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink-900 bg-paper text-ink-900 shadow-[3px_3px_0_#E0362C] transition-transform group-hover:-rotate-6">
                          <Icon size={18} />
                        </span>
                        <span>
                          <span className="block font-display font-bold text-cream group-hover:text-devil-gold">{label}</span>
                          <span className="block text-xs text-cream/50">{note}</span>
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Mailchimp newsletter */}
          <Reveal variant="right" delay={120} className="h-full">
            <div className="sticker relative h-full overflow-hidden rounded-[1.75rem] p-6 !shadow-[10px_10px_0_#E0362C] sm:p-10">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-devil-red/15 blur-2xl"
                aria-hidden
              />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-devil-red">Newsletter</p>
              <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink-900 sm:text-4xl">
                Get devlogs &amp; early news first.
              </h3>
              <p className="mt-3 text-ink-700/80">
                Behind-the-scenes updates, playtest invites and release dates. No spam, unsubscribe anytime.
              </p>

              <form
                action="https://dreamertheory.us1.list-manage.com/subscribe/post?u=c677225c1bf89b6b1dc9de5fe&amp;id=7a8c98eab1&amp;f_id=00f1f5e5f0"
                method="post"
                target="_blank"
                noValidate
                className="mt-8 space-y-4"
              >
                <div>
                  <label htmlFor="mce-EMAIL" className="mb-1.5 block text-sm font-semibold text-ink-900">
                    Email address <span className="text-devil-red">*</span>
                  </label>
                  <input
                    type="email"
                    name="EMAIL"
                    id="mce-EMAIL"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border-2 border-ink-900 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-900/35 focus:outline-none focus:ring-4 focus:ring-devil-gold/50"
                  />
                </div>

                <div>
                  <label htmlFor="mce-PHONE" className="mb-1.5 block text-sm font-semibold text-ink-900">
                    Phone number <span className="font-normal text-ink-900/50">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="PHONE"
                    id="mce-PHONE"
                    autoComplete="tel"
                    placeholder="+91"
                    className="w-full rounded-xl border-2 border-ink-900 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-900/35 focus:outline-none focus:ring-4 focus:ring-devil-gold/50"
                  />
                </div>

                {/* Anti-bot field (hidden) */}
                <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                  <input type="text" name="b_c677225c1bf89b6b1dc9de5fe_7a8c98eab1" tabIndex={-1} defaultValue="" />
                </div>

                {/* The button stays put as the hover area; only the inner face moves */}
                <button type="submit" className="group block w-full rounded-xl focus-visible:outline-offset-4">
                  <span className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ink-900 bg-devil-red px-6 py-3.5 font-display text-lg font-bold text-white shadow-[4px_4px_0_#0D0607] transition-all group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[6px_6px_0_#0D0607] group-active:translate-x-0.5 group-active:translate-y-0.5 group-active:shadow-[2px_2px_0_#0D0607]">
                    Subscribe
                    <Send size={18} />
                  </span>
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
