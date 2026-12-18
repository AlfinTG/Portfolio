import { useState, type FormEvent } from 'react';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Contact() {
  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || 'your portfolio'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name || 'Visitor'}${from ? ` (${from})` : ''}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div data-reveal>
          <p className="sec-label">
            <b>05 / 05</b> Contact
          </p>
          <h2 id="contact-title" className="contact-title" style={{ marginTop: 18 }}>
            Open to part-time work. <em>Let&rsquo;s talk.</em>
          </h2>
          <p className="contact-note">
            I am available for part-time and flexible work alongside my undergraduate studies. If you value clear writing, patient
            explanation, and structured research, send me a note.
          </p>

          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>
              <span className="k">Email</span>
              <span className="v">{profile.email}</span>
            </a>
            <a href={profile.phoneHref}>
              <span className="k">Phone</span>
              <span className="v">{profile.phone}</span>
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <span className="k">GitHub</span>
              <span className="v">github.com/AlfinTG ↗</span>
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <span className="k">LinkedIn</span>
              <span className="v">alfin-tom-george ↗</span>
            </a>
            <div>
              <span className="k">Based in</span>
              <span className="v">{profile.location}</span>
            </div>
          </div>
        </div>

        <div className="form-card" data-reveal style={{ ['--d' as string]: '120ms' }}>
          <h3>Send a message</h3>
          <p>Write a short note here. It opens your mail app with everything filled in.</p>
          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="cf-name">Your name</label>
              <input
                id="cf-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Your email</label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea
                id="cf-message"
                name="message"
                placeholder="Hi Alfin, I'd like to talk about…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Open email draft <ArrowUpRight />
            </button>
            <p className="form-note">No data leaves this page. Your mail app handles the rest.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>
          <b>Alfin Tom George</b> · Indore, India · 2026
        </span>
        <span className="footer-right">
          <span>Night Shift palette</span>
          <button
            type="button"
            className="to-top"
            onClick={() => scrollTo(0, { offset: 0, immediate: false })}
          >
            Back to top ↑
          </button>
        </span>
      </div>
    </footer>
  );
}
