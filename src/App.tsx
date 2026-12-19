import { useState } from 'react';
import { SmoothScrollProvider } from './hooks/smoothScroll';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useReducedMotionPref } from './hooks/useMedia';
import { Connector } from './components/DrawOnScroll';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Writing from './components/Writing';
import Work from './components/Work';
import Events from './components/Events';
import Journey from './components/Journey';
import Services from './components/Services';
import Contact from './components/Contact';
import StartScreen from './components/StartScreen';

function TiltLayer() {
  const reduced = useReducedMotionPref();
  if (reduced) return null;
  return <TiltController />;
}

function TiltController() {
  const reduced = useReducedMotionPref();
  if (reduced) return null;
  return <TiltEffect />;
}

function TiltEffect() {
  useEffectSafe();
  return null;
}

import { useEffect } from 'react';

function useEffectSafe() {
  useEffect(() => {
    let raf = 0;
    let mx = 0;
    let my = 0;
    let scrollRaf = 0;

    const updateTilt = () => {
      raf = 0;
      const card = document.elementFromPoint(mx, my)?.closest('.tilt-card') as HTMLElement | null;
      document.querySelectorAll<HTMLElement>('.tilt-card').forEach((c) => {
        if (c !== card) {
          c.style.removeProperty('--rx');
          c.style.removeProperty('--ry');
        }
      });
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (mx - r.left) / r.width - 0.5;
        const y = (my - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-y * 3).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(x * 3).toFixed(2)}deg`);
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(updateTilt);
    };
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        document.documentElement.style.setProperty('--scroll', String(window.scrollY));
      });
    };
    const reset = () => {
      document.querySelectorAll<HTMLElement>('.tilt-card').forEach((c) => {
        c.style.removeProperty('--rx');
        c.style.removeProperty('--ry');
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', reset);
    onScroll();
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', reset);
      if (raf) cancelAnimationFrame(raf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, []);
}

function Site() {
  useRevealOnScroll();

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <TiltLayer />
      <Header />
      <main id="content">
        <Hero />
        <Ticker />
        <Writing />
        <Connector />
        <Work />
        <Connector />
        <Events />
        <Connector />
        <Journey />
        <Services />
        <Contact />
      </main>
    </>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <SmoothScrollProvider>
      {!started ? (
        <StartScreen onStart={() => setStarted(true)} />
      ) : (
        <Site />
      )}
    </SmoothScrollProvider>
  );
}
