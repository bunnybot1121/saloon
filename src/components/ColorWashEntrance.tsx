import { useEffect, useState } from 'react';
import { STUDIO_INFO } from '../data/salonData';

const SESSION_KEY = 'lm_studio_color_wash_seen';

export function ColorWashEntrance() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1580);

    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      data-slot="color-wash-entrance"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {/* Secondary Butter Yellow Sweep Layer */}
      <div className="animate-butter-wash absolute inset-0 bg-[var(--color-butter)]" />

      {/* Primary Cherry Coral Layer with Organic Curved Bottom Edge */}
      <div className="animate-coral-wash absolute inset-0 flex flex-col items-center justify-center bg-[var(--color-coral)] px-6 text-center text-[var(--color-cream)]">
        <div className="animate-wash-wordmark">
          <p className="font-display text-5xl font-bold italic tracking-[-0.02em] sm:text-7xl">
            {STUDIO_INFO.brand}
          </p>
          <p className="mt-2 text-xs font-bold tracking-[0.22em] uppercase text-[var(--color-butter)]">
            Beauty begins with you.
          </p>
        </div>

        {/* Organic Painted Wave Bottom Lip */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-24 h-24 w-full text-[var(--color-coral)]"
        >
          <path
            d="M0,0 L1440,0 L1440,48 C1140,115 840,15 540,78 C280,128 110,45 0,68 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}
