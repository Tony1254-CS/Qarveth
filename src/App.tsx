'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { RouterProvider, useRouter } from './router';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { BrandLogo } from './components/BrandLogo';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { InsightsPage } from './pages/InsightsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

function ArchitecturalTransitionCurtain() {
  const { transitionPhase, transitionMeta } = useRouter();
  const isVisible = transitionPhase !== 'idle';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="architectural-curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={
            transitionPhase === 'covering'
              ? { clipPath: 'inset(0% 0% 0% 0%)' }
              : { clipPath: 'inset(0% 0% 100% 0%)' }
          }
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.36, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background:
              'radial-gradient(65% 60% at 50% 45%, rgba(28, 25, 52, 0.96) 0%, #07080C 72%)',
            borderTop: '1px solid rgba(167, 154, 240, 0.45)',
            borderBottom: '1px solid rgba(221, 212, 198, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            pointerEvents: 'all',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.24, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              textAlign: 'center',
            }}
          >
            <BrandLogo size={38} showWordmark={false} />
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                letterSpacing: '0.26em',
                color: 'var(--color-iris-soft)',
              }}
            >
              {transitionMeta ? `${transitionMeta.code} // ${transitionMeta.label}` : 'QARVETH'}
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: 140,
                height: 1.5,
                transformOrigin: 'left center',
                background:
                  'linear-gradient(90deg, var(--color-champagne), var(--color-iris-soft), transparent)',
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PageSwitch() {
  const { path } = useRouter();

  const renderPage = () => {
    if (path === '/services') return <ServicesPage />;
    if (path.startsWith('/services/')) return <ServicesPage slug={path.replace('/services/', '')} />;
    if (path === '/solutions') return <SolutionsPage />;
    if (path === '/insights') return <InsightsPage />;
    if (path.startsWith('/insights/')) return <InsightsPage slug={path.replace('/insights/', '')} />;
    if (path === '/about') return <AboutPage />;
    if (path === '/contact') return <ContactPage />;
    return <HomePage />;
  };

  return (
    <motion.div
      key={path}
      initial={{ opacity: 0, scale: 0.986, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: 'transform, opacity' }}
    >
      {renderPage()}
    </motion.div>
  );
}

function AppShell() {
  const { path } = useRouter();
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  // Lenis smooth scroll inertia synced to GSAP ScrollTrigger
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset Lenis scroll position and refresh ScrollTrigger markers on route change
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.location.hash) {
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 360);

    return () => window.clearTimeout(refreshId);
  }, [path]);

  // Magnetic pull for interactive .mag controls
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('.mag') as HTMLElement | null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate3d(${x * 0.14}px, ${y * 0.18}px, 0)`;
    };
    const handleOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('.mag') as HTMLElement | null;
      if (el) el.style.transform = '';
    };

    document.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });
    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseout', handleOut);
    };
  }, []);

  return (
    <>
      <div className="manuscript-grid" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: 'linear-gradient(90deg, var(--color-champagne), var(--color-iris-soft))',
          transformOrigin: '0% 50%',
          scaleX,
          zIndex: 80,
          pointerEvents: 'none',
        }}
      />

      <ArchitecturalTransitionCurtain />
      <CustomCursor />
      <Navigation />

      <main>
        <PageSwitch />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
