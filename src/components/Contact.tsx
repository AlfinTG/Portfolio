import { useEffect } from 'react';
import { contactKeys, profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { CircledNum, StrokeDraw } from './DrawOnScroll';
import { TypeText } from './TypeText';

const goText: Record<string, string> = {
  Email: 'Write to me ↗',
  Phone: 'Call me ↗',
  GitHub: 'See the code ↗',
  LinkedIn: 'Connect ↗',
};

export default function Contact() {
  const { scrollTo } = useSmoothScroll();

  // Small keyboard shortcuts: E, P, G, L — ignored while typing or with modifiers.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }
      const found = contactKeys.find((c) => c.key.toLowerCase() === e.key.toLowerCase());
      if (!found) return;
      e.preventDefault();
      if ('external' in found && found.external) window.open(found.href, '_blank', 'noopener,noreferrer');
      else window.location.href = found.href;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="contact" className="section band-teal contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="kicker" data-reveal>
          <CircledNum n="06" /> Say hi
        </p>
        <h2 id="contact-title" className="contact-title" style={{ ['--d' as string]: '60ms' }}>
          <TypeText text="Let’s make something useful." speed={28} pointer />
        </h2>
        <p className="contact-hand" style={{ ['--d' as string]: '110ms' }}>
          <TypeText text="I usually reply after class." speed={12} />
        </p>
        <p className="contact-note" style={{ ['--d' as string]: '160ms' }}>
          <TypeText text="I’m in Indore, open to part-time work, research help, and interesting projects. Email is the fastest way to reach me." speed={8} />
        </p>
        <StrokeDraw
          className="closing-draw"
          viewBox="0 0 420 160"
          path="M12 12 C 90 120, 170 24, 250 110 S 330 24, 408 126"
          duration={1500}
        />

        <div className="contact-about" data-reveal style={{ ['--d' as string]: '200ms' }}>
          <img
            className="contact-portrait"
            src={`${import.meta.env.BASE_URL}alfin-portrait.jpg`}
            alt="Alfin Tom George"
            width={160}
            height={160}
            loading="lazy"
            decoding="async"
          />
          <div className="contact-about-text">
            <p className="contact-about-name">
              <TypeText text="Alfin Tom George" speed={16} />
            </p>
            <p className="contact-about-intro">
              <TypeText text="Second-year Computer Science student in Indore. I write first and build after, and I keep the facts honest." speed={8} />
            </p>
          </div>
        </div>

        <div className="contact-cards">
          {contactKeys.map((c, i) => (
            <a
              key={c.label}
              className="contact-card"
              href={c.href}
              data-reveal
              style={{ ['--d' as string]: `${i * 60}ms` }}
              {...('external' in c && c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="ck-key" aria-hidden="true">
                {c.key}
              </span>
              <span className="ck-label">{c.label}</span>
              <span className="ck-value">
                {c.value.includes('@') ? (
                  <>
                    {c.value.split('@')[0]}@<wbr />
                    {c.value.split('@')[1]}
                  </>
                ) : (
                  c.value
                )}
              </span>
              <span className="ck-go">{goText[c.label]}</span>
            </a>
          ))}
        </div>

        <p className="keys-hint" data-reveal>
          psst — press <kbd>E</kbd> <kbd>P</kbd> <kbd>G</kbd> <kbd>L</kbd> anywhere on the page
        </p>

        <div className="contact-foot">
          <span>
            <b>{profile.name}</b> · Indore, India · 2026
          </span>
          <span className="foot-hand">made by hand, no template</span>
          <button type="button" className="to-top" onClick={() => scrollTo(0, { offset: 0 })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </section>
  );
}
