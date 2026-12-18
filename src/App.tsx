import { SmoothScrollProvider } from './hooks/smoothScroll';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Lanes from './components/Lanes';
import Research from './components/Research';
import Credentials from './components/Credentials';
import Contact, { Footer } from './components/Contact';

function Site() {
  useRevealOnScroll();

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <Cursor />
      <Header />
      <main id="content">
        <Hero />
        <Work />
        <Lanes />
        <Research />
        <Credentials />
        <Contact />
      </main>
      <Footer />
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
