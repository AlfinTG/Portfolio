import { useState } from 'react';
import { SmoothScrollProvider } from './hooks/smoothScroll';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useReducedMotionPref } from './hooks/useMedia';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Writing from './components/Writing';
import Work from './components/Work';
import Events from './components/Events';
import Journey from './components/Journey';
import Services from './components/Services';
import Contact from './components/Contact';
import ClosingSlide from './components/ClosingSlide';
import ScrollLine from './components/ScrollLine';
import StartScreen from './components/StartScreen';

function Site() {
  useRevealOnScroll();

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <ScrollLine />
      <Header />
      <main id="content">
        <Hero />
        <Ticker />
        <Writing />
        <Work />
        <Events />
        <Journey />
        <Services />
        <Contact />
        <ClosingSlide />
      </main>
    </>
  );
}

export default function App() {
  const reduced = useReducedMotionPref();
  const [revealed, setRevealed] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  // The site mounts under the colour flood, so the hero letters build as it melts.
  const showSite = reduced || revealed;
  const showIntro = !reduced && !introDone;

  return (
    <SmoothScrollProvider>
      {showSite ? <Site /> : null}
      {showIntro ? (
        <StartScreen onReveal={() => setRevealed(true)} onDone={() => setIntroDone(true)} />
      ) : null}
    </SmoothScrollProvider>
  );
}
