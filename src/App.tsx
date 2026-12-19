import { SmoothScrollProvider } from './hooks/smoothScroll';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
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

function Site() {
  useRevealOnScroll();

  return (
    <>
      <div className="grain" aria-hidden="true" />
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
  return (
    <SmoothScrollProvider>
      <Site />
    </SmoothScrollProvider>
  );
}
