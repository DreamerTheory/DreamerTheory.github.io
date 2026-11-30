import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

type Variant = 'up' | 'left' | 'right' | 'zoom' | 'flip';

const variantClass: Record<Variant, string> = {
  up: '',
  left: 'reveal-left',
  right: 'reveal-right',
  zoom: 'reveal-zoom',
  flip: 'reveal-flip',
};

/** Adds `is-visible` to the element the first time it scrolls into view. */
const useInView = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
};

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  variant?: Variant;
  className?: string;
}

/** Fades its children in, with a direction or flip, the first time they scroll into view. */
export const Reveal = ({ children, as: Tag = 'div', delay = 0, variant = 'up', className = '' }: RevealProps) => {
  const ref = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      className={`reveal ${variantClass[variant]} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
};

type TextPart = { text: string; className?: string };

interface RevealTextProps {
  parts: TextPart[];
  as?: ElementType;
  className?: string;
  delay?: number;
}

/**
 * Heading whose words rise out of a mask one after another when it scrolls into view.
 * The full sentence stays in an aria-label so screen readers read it normally.
 */
export const RevealText = ({ parts, as: Tag = 'h2', className = '', delay = 0 }: RevealTextProps) => {
  const ref = useInView<HTMLElement>();
  const words = parts.flatMap((part) =>
    part.text
      .split(' ')
      .filter(Boolean)
      .map((word) => ({ word, className: part.className ?? '' }))
  );
  const label = parts.map((p) => p.text).join(' ');

  return (
    <Tag ref={ref} className={className} aria-label={label} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
      {words.map(({ word, className: wordClass }, i) => (
        <span key={`${word}-${i}`} aria-hidden>
          <span className="rt-word">
            <span className={`rt-inner ${wordClass}`} style={{ '--i': i } as CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
};
