const top = ['Mischief', 'Magic', 'Stories that stick', 'Playful innovation', 'Cozy chaos'];
const bottom = ['Made playable', 'Worlds worth dreaming', 'Devilishly fun', 'Hand-crafted', 'Story first'];

const Spark = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 ${className}`} fill="currentColor">
    <path d="M12 0l2.6 8.4L24 12l-9.4 3.6L12 24l-2.6-8.4L0 12l9.4-3.6z" />
  </svg>
);

const Band = ({
  words,
  reverse = false,
  className,
  textClass,
  sparkClass,
}: {
  words: string[];
  reverse?: boolean;
  className: string;
  textClass: string;
  sparkClass: string;
}) => {
  const row = [...words, ...words];
  return (
    <div className={`border-y-[3px] border-ink-900 ${className}`}>
      <div
        className="flex w-max animate-marquee py-3 motion-reduce:animate-none"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {row.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className={`px-6 font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl ${textClass}`}>
                  {word}
                </span>
                <Spark className={sparkClass} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Two ticker bands crossing in an X between the hero and the games. */
export const Marquee = () => (
  <div className="relative z-10 overflow-clip py-14 sm:py-16" aria-hidden>
    <div className="absolute inset-x-[-20%] top-1/2 -translate-y-1/2 rotate-[3deg]">
      <div className="sl-drift-right">
        <Band words={bottom} reverse className="bg-paper" textClass="text-ink-900" sparkClass="text-devil-red" />
      </div>
    </div>
    <div className="relative -mx-[15%] -rotate-[2.5deg] shadow-[0_14px_0_#0D0607]">
      <div className="sl-drift-left">
        <Band words={top} className="bg-devil-red" textClass="text-ink-900" sparkClass="text-devil-gold" />
      </div>
    </div>
  </div>
);
