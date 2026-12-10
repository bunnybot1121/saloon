import { useEffect, useState } from 'react';
import { STUDIO_INFO } from '../data/salonData';

const THEME_STORAGE_KEY = 'lm_studio_intro_theme_cursor';

interface PaintIntroTheme {
  id: string;
  primaryBg: string;
  secondaryBg: string;
  inkColor: string;
  subColor: string;
}

/* Curated rotating beauty-editorial paint themes cycled cleanly on every page load/refresh */
const INTRO_THEMES: PaintIntroTheme[] = [
  {
    id: 'lavender',
    primaryBg: '#DCD0FA',
    secondaryBg: '#FCE4EE',
    inkColor: '#30243F',
    subColor: '#59254F',
  },
  {
    id: 'baby-pink',
    primaryBg: '#FCE4EE',
    secondaryBg: '#DCD0FA',
    inkColor: '#30243F',
    subColor: '#B13B70',
  },
  {
    id: 'orchid',
    primaryBg: '#8055C7',
    secondaryBg: '#FCE4EE',
    inkColor: '#FFF9FC',
    subColor: '#FCE4EE',
  },
  {
    id: 'dusty-rose',
    primaryBg: '#D85A91',
    secondaryBg: '#EEE5FC',
    inkColor: '#FFF9FC',
    subColor: '#FCE4EE',
  },
  {
    id: 'deep-plum',
    primaryBg: '#59254F',
    secondaryBg: '#DCD0FA',
    inkColor: '#FFF9FC',
    subColor: '#F9D9E4',
  },
  {
    id: 'soft-lilac',
    primaryBg: '#EEE5FC',
    secondaryBg: '#D85A91',
    inkColor: '#30243F',
    subColor: '#59254F',
  },
];

let pageLoadTheme: PaintIntroTheme | null = null;

function selectNextIntroTheme(): PaintIntroTheme {
  if (pageLoadTheme) {
    return pageLoadTheme;
  }
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prevIdx = raw !== null ? Number.parseInt(raw, 10) : -1;
    const nextIdx = Number.isNaN(prevIdx) ? 0 : (prevIdx + 1) % INTRO_THEMES.length;
    window.localStorage.setItem(THEME_STORAGE_KEY, String(nextIdx));
    pageLoadTheme = INTRO_THEMES[nextIdx];
    return pageLoadTheme;
  } catch {
    pageLoadTheme = INTRO_THEMES[Math.floor(Math.random() * INTRO_THEMES.length)];
    return pageLoadTheme;
  }
}

/**
 * Full-Screen Rotating Color-Paint & Watercolor Brush Entrance:
 * - Picks the next curated Lavender / Baby Pink / Orchid / Dusty Rose / Plum theme on every refresh.
 * - Sweeps real extracted lavender & pink watercolor brushstrokes across the painted canvas.
 * - Lifts smoothly with a two-layer organic painted edge wave to unveil the live hero website.
 * - Never replays on scroll-back or navigation, never blocks interaction, and skips under reduced motion.
 */
export function WatercolorBrushIntro() {
  const [theme] = useState<PaintIntroTheme>(() => {
    if (typeof window === 'undefined') return INTRO_THEMES[0];
    return selectNextIntroTheme();
  });

  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1960);

    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      data-slot="watercolor-brush-intro"
      data-theme={theme.id}
      aria-hidden="true"
      style={{ zIndex: 90 }}
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Layer 1: Secondary Trailing Watercolor Pigment Wash */}
      <div
        className="intro-curtain-secondary absolute inset-0"
        style={{ backgroundColor: theme.secondaryBg }}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-24 h-24 w-full"
          style={{ color: theme.secondaryBg }}
        >
          <path
            d="M0,0 L1440,0 L1440,56 C1200,118 920,24 620,86 C340,132 140,38 0,72 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Layer 2: Primary Rotating Watercolor Paint Canvas with Animated Brushstrokes */}
      <div
        className="intro-curtain-primary absolute inset-0 flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: theme.primaryBg }}
      >
        {/* Ambient Watercolor Pigment Clouds Texture */}
        <img
          src="/assets/beauty-editorial/watercolor/watercolor-clouds-dual.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-soft-light"
        />

        {/* Progressive Lavender & Pink Watercolor Brushstrokes Across the Paint Canvas */}
        <img
          src="/assets/beauty-editorial/brushstrokes/brushstroke-lavender.webp"
          alt=""
          className="intro-stroke-right pointer-events-none absolute -left-16 top-[10%] h-auto w-[75vw] max-w-[780px] -rotate-6 opacity-80 mix-blend-soft-light sm:top-[14%]"
        />
        <img
          src="/assets/beauty-editorial/brushstrokes/brushstroke-pink.webp"
          alt=""
          className="intro-stroke-left pointer-events-none absolute -right-12 bottom-[12%] h-auto w-[75vw] max-w-[760px] rotate-6 opacity-80 mix-blend-soft-light sm:bottom-[15%]"
        />

        {/* Centered Editorial Signature */}
        <div
          className="intro-signature relative z-10 text-center"
          style={{ color: theme.inkColor }}
        >
          <p className="font-display text-5xl font-bold tracking-[-0.02em] sm:text-7xl">
            {STUDIO_INFO.brand}
          </p>
          <p
            className="font-italic mt-2 text-xl italic sm:text-3xl"
            style={{ color: theme.subColor }}
          >
            Beauty begins with you.
          </p>
        </div>

        {/* Organic Painted Brush Wave Edge at Bottom */}
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-28 h-28 w-full"
          style={{ color: theme.primaryBg }}
        >
          <path
            d="M0,0 L1440,0 L1440,44 C1180,124 890,12 560,92 C290,140 120,34 0,68 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}
