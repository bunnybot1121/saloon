import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils/cn';

interface WatercolorBackgroundProps {
  variant?: 'dual' | 'lavender' | 'pink';
  className?: string;
}

/**
 * Dreamy hand-painted lavender & baby-pink watercolor cloud atmosphere
 * rendered from extracted watercolor pigment textures with soft edges.
 */
export function WatercolorBackground({
  variant = 'dual',
  className,
}: WatercolorBackgroundProps) {
  const src =
    variant === 'lavender'
      ? '/assets/beauty-editorial/watercolor/watercolor-cloud-lavender.webp'
      : variant === 'pink'
        ? '/assets/beauty-editorial/watercolor/watercolor-cloud-pink.webp'
        : '/assets/beauty-editorial/watercolor/watercolor-clouds-dual.webp';

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
    >
      <img
        src={src}
        alt=""
        decoding="async"
        className="h-full w-full object-cover opacity-85"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 94% 90% at 50% 50%, #000 58%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 94% 90% at 50% 50%, #000 58%, transparent 100%)',
        }}
      />
    </div>
  );
}

interface FloralDecorationProps {
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function FloralDecoration({ className, loading = 'lazy' }: FloralDecorationProps) {
  return (
    <img
      src="/assets/beauty-editorial/flowers/lily-lavender-bouquet.webp"
      alt=""
      aria-hidden="true"
      loading={loading}
      decoding="async"
      className={cn('pointer-events-none select-none object-contain', className)}
    />
  );
}

export type BeautyToolId =
  | 'scissors'
  | 'mirror'
  | 'chair'
  | 'hairdryer'
  | 'comb-brush'
  | 'perfume-lavender';

const TOOL_PATHS: Record<BeautyToolId, { src: string; alt: string }> = {
  scissors: {
    src: '/assets/beauty-editorial/beauty-tools/scissors-ribbon.webp',
    alt: 'Hand-painted gold hairdressing scissors with satin pink ribbon',
  },
  mirror: {
    src: '/assets/beauty-editorial/beauty-tools/vanity-mirror-lily.webp',
    alt: 'Ornate gold oval salon mirror with pink watercolor lily',
  },
  chair: {
    src: '/assets/beauty-editorial/beauty-tools/salon-chair-towel.webp',
    alt: 'Watercolor blush and brass salon chair with pastel lavender towel',
  },
  hairdryer: {
    src: '/assets/beauty-editorial/beauty-tools/hairdryer-lavender.webp',
    alt: 'Pastel lavender watercolor salon hairdryer',
  },
  'comb-brush': {
    src: '/assets/beauty-editorial/beauty-tools/comb-brush-ribbon.webp',
    alt: 'Wooden wide-tooth comb and round hairbrush tied with pink ribbon',
  },
  'perfume-lavender': {
    src: '/assets/beauty-editorial/beauty-tools/cosmetic-perfume-lavender.webp',
    alt: 'Faceted pink fragrance bottle and botanical serum with lavender sprig',
  },
};

interface BeautyIllustrationProps {
  tool: BeautyToolId;
  className?: string;
  decorative?: boolean;
}

export function BeautyIllustration({
  tool,
  className,
  decorative = true,
}: BeautyIllustrationProps) {
  const asset = TOOL_PATHS[tool];
  return (
    <img
      src={asset.src}
      alt={decorative ? '' : asset.alt}
      aria-hidden={decorative ? true : undefined}
      loading="lazy"
      decoding="async"
      className={cn('select-none object-contain', decorative && 'pointer-events-none', className)}
    />
  );
}

interface OrganicImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Reveals authentic salon imagery with an organic vertical + mask sweep
 * rather than jarring pop-in or heavy drop shadows.
 */
export function OrganicImageReveal({
  children,
  className,
  delayMs = 0,
}: OrganicImageRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-[var(--ease-editorial)]',
        revealed ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

interface WatercolorTransitionProps {
  variant?: 'pink' | 'lavender';
  flip?: boolean;
  className?: string;
}

/**
 * Soft organic watercolor cloud overlap bridging adjacent sections without
 * hard rectangular block cuts or repetitive geometric waves.
 */
export function WatercolorSectionTransition({
  variant = 'pink',
  flip = false,
  className,
}: WatercolorTransitionProps) {
  const src =
    variant === 'lavender'
      ? '/assets/beauty-editorial/brushstrokes/brushstroke-lavender.webp'
      : '/assets/beauty-editorial/brushstrokes/brushstroke-pink.webp';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative -my-12 z-20 mx-auto h-24 w-full max-w-[var(--container-max)] overflow-hidden select-none opacity-65 sm:-my-16 sm:h-32',
        flip && '-scale-x-100',
        className,
      )}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain object-center"
      />
    </div>
  );
}
