import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BookingDrawer } from './components/BookingDrawer';
import { GallerySection } from './components/GallerySection';
import { PreloaderOverlay } from './components/PreloaderOverlay';
import { ServiceMenuSection } from './components/ServiceMenuSection';
import { StudioFooter } from './components/StudioFooter';
import { StudioHeader, type NavSectionId } from './components/StudioHeader';
import { StudioTeamSection } from './components/StudioTeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VisitSection } from './components/VisitSection';
import { WalkthroughSection } from './components/WalkthroughSection';
import { WatercolorSectionTransition } from './components/WatercolorBackground';
import { WatercolorBrushIntro } from './components/WatercolorBrushIntro';
import { WelcomeSection } from './components/WelcomeSection';
import { SALON_SERVICES, SHOWCASE_STOPS, type SalonService } from './data/salonData';
import { useFramePreloader } from './hooks/useFramePreloader';

gsap.registerPlugin(ScrollTrigger);

function getStageIndexForProgress(p: number): number {
  for (let i = SHOWCASE_STOPS.length - 1; i >= 0; i -= 1) {
    if (p >= SHOWCASE_STOPS[i].progress) {
      return i;
    }
  }
  return 0;
}

function getBeatEnvelope(p: number, idx: number): { alpha: number; y: number } {
  const start = SHOWCASE_STOPS[idx].progress;
  const end = idx < SHOWCASE_STOPS.length - 1 ? SHOWCASE_STOPS[idx + 1].progress : 1.05;
  const span = Math.max(0.05, end - start);
  const local = Math.max(0, Math.min(1, (p - start) / span));

  let alpha = 1;
  let y = 0;

  if (idx > 0 && local < 0.12) {
    const t = local / 0.12;
    alpha = 0.55 + t * 0.45;
    y = (1 - t) * 8;
  } else if (idx < SHOWCASE_STOPS.length - 1 && local > 0.9) {
    const t = (1 - local) / 0.1;
    alpha = 0.55 + t * 0.45;
    y = -(1 - t) * 6;
  }

  return { alpha, y };
}

export function App() {
  const { framesRef, progress, ready, error, retry } = useFramePreloader();
  const walkthroughRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const tourProgressBarRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSection, setActiveSection] = useState<NavSectionId>('tour');
  const [scrolled, setScrolled] = useState(false);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [selectedService, setSelectedService] = useState<SalonService>(SALON_SERVICES[0]);
  const [guestCount, setGuestCount] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Continuous ScrollTrigger synchronization with Lenis + deterministic overlay sync
  useEffect(() => {
    const walkthroughEl = walkthroughRef.current;
    if (!walkthroughEl) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.01 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleLenisScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(500, 33);

    let lastStageIdx = 0;

    const trigger = ScrollTrigger.create({
      trigger: walkthroughEl,
      start: 'top top',
      end: () => `+=${Math.max(1, walkthroughEl.offsetHeight - window.innerHeight)}`,
      scrub: true,
      onUpdate: (self) => {
        const clamped = Math.max(0, Math.min(1, self.progress));
        progressRef.current = clamped;

        const nextStageIdx = getStageIndexForProgress(clamped);
        if (nextStageIdx !== lastStageIdx) {
          lastStageIdx = nextStageIdx;
          setActiveStageIndex(nextStageIdx);
        }

        const env = prefersReducedMotion
          ? { alpha: 1, y: 0 }
          : getBeatEnvelope(clamped, nextStageIdx);
        walkthroughEl.style.setProperty('--tour-p', clamped.toFixed(4));
        walkthroughEl.style.setProperty('--beat-alpha', env.alpha.toFixed(3));
        walkthroughEl.style.setProperty('--beat-y', env.y.toFixed(2));

        if (tourProgressBarRef.current) {
          tourProgressBarRef.current.style.height = `${(clamped * 100).toFixed(2)}%`;
        }
      },
    });

    const pageProgressTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${(self.progress * 100).toFixed(2)}%`;
        }
      },
    });

    const onWindowScroll = () => {
      const nextScrolled = window.scrollY > 40;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    onWindowScroll();

    return () => {
      window.removeEventListener('scroll', onWindowScroll);
      trigger.kill();
      pageProgressTrigger.kill();
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const sections: Array<{ id: string; nav: NavSectionId }> = [
      { id: 'studio-tour', nav: 'tour' },
      { id: 'welcome-story', nav: 'welcome' },
      { id: 'service-menu', nav: 'services' },
      { id: 'stylist-team', nav: 'team' },
      { id: 'salon-gallery', nav: 'gallery' },
      { id: 'visit-studio', nav: 'visit' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const match = sections.find((s) => s.id === visible[0].target.id);
          if (match) {
            setActiveSection(match.nav);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] },
    );

    for (const item of sections) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (drawerOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [drawerOpen]);

  const scrollToTourProgress = useCallback((targetProgress: number) => {
    const walkthroughEl = walkthroughRef.current;
    if (!walkthroughEl) {
      return;
    }

    const maxScroll = Math.max(0, walkthroughEl.offsetHeight - window.innerHeight);
    const targetY = Math.round(maxScroll * Math.max(0, Math.min(1, targetProgress)));

    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) {
      return;
    }

    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const openBookingWithService = useCallback((service?: SalonService) => {
    if (service) {
      setSelectedService(service);
    }
    setDrawerOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-soft-white)] text-[var(--color-deep-violet)]">
      <PreloaderOverlay progress={progress} ready={ready} error={error} onRetry={retry} />
      <WatercolorBrushIntro />

      <StudioHeader
        activeSection={activeSection}
        scrolled={scrolled}
        progressBarRef={progressBarRef}
        onNavigateSection={navigateToSection}
        onScrollToTourProgress={scrollToTourProgress}
        onOpenBooking={() => openBookingWithService()}
      />

      <main className="w-full">
        <WalkthroughSection
          walkthroughRef={walkthroughRef}
          framesRef={framesRef}
          progressRef={progressRef}
          tourProgressBarRef={tourProgressBarRef}
          ready={ready}
          activeStageIndex={activeStageIndex}
          selectedService={selectedService}
          guestCount={guestCount}
          onSelectService={setSelectedService}
          onChangeGuestCount={setGuestCount}
          onNavigateSection={navigateToSection}
          onOpenBooking={openBookingWithService}
        />

        <WelcomeSection />

        <WatercolorSectionTransition variant="lavender" />

        <ServiceMenuSection onBookService={openBookingWithService} />

        <WatercolorSectionTransition variant="pink" flip />

        <StudioTeamSection />

        <GallerySection onScrollToTourProgress={scrollToTourProgress} />

        <TestimonialsSection />

        <VisitSection onOpenBooking={openBookingWithService} />
      </main>

      <StudioFooter
        onScrollToTourProgress={scrollToTourProgress}
        onNavigateSection={navigateToSection}
        onOpenBooking={() => openBookingWithService()}
      />

      <BookingDrawer
        open={drawerOpen}
        selectedService={selectedService}
        guestCount={guestCount}
        onSelectService={setSelectedService}
        onChangeGuestCount={setGuestCount}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
