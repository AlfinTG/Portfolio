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

/** Sunrise over a quiet horizon: the night sky gives way to dawn. */
function Horizon() {
  return (
    <div className="horizon" aria-hidden="true">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id="dawn-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c102a" />
            <stop offset="0.34" stopColor="#1b1a48" />
            <stop offset="0.56" stopColor="#4d2f63" />
            <stop offset="0.74" stopColor="#a05468" />
            <stop offset="0.88" stopColor="#e58a6f" />
            <stop offset="1" stopColor="#f9c48e" />
          </linearGradient>
          <radialGradient id="dawn-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe2b0" stopOpacity="0.85" />
            <stop offset="0.45" stopColor="#f7a96f" stopOpacity="0.35" />
            <stop offset="1" stopColor="#f7a96f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sun-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff3d2" />
            <stop offset="0.55" stopColor="#ffc98c" />
            <stop offset="1" stopColor="#f28b62" />
          </linearGradient>
          <linearGradient id="limb-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fad9b1" />
            <stop offset="0.35" stopColor="#fcf0dc" />
            <stop offset="1" stopColor="#fbf3e4" />
          </linearGradient>
        </defs>
        <rect width="1440" height="320" fill="url(#dawn-sky)" />
        <g fill="#f6eee1">
          <circle cx="120" cy="34" r="1.2" opacity="0.7" />
          <circle cx="262" cy="58" r="0.9" opacity="0.5" />
          <circle cx="404" cy="28" r="1.3" opacity="0.75" />
          <circle cx="538" cy="66" r="0.9" opacity="0.45" />
          <circle cx="896" cy="40" r="1.1" opacity="0.6" />
          <circle cx="1050" cy="70" r="0.9" opacity="0.4" />
          <circle cx="1210" cy="36" r="1.3" opacity="0.7" />
          <circle cx="1330" cy="72" r="0.9" opacity="0.4" />
        </g>
        <ellipse cx="720" cy="250" rx="380" ry="200" fill="url(#dawn-glow)" />
        <circle cx="720" cy="228" r="104" fill="url(#sun-fill)" />
        <path d="M0 268 Q360 208 720 204 Q1080 208 1440 268 L1440 320 L0 320 Z" fill="url(#limb-fill)" />
        <path d="M0 268 Q360 208 720 204 Q1080 208 1440 268" fill="none" stroke="#fff6e4" strokeOpacity="0.55" strokeWidth="1.5" />
      </svg>
    </div>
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
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-top">
        <p className="sec-label">
          <b>05 / 05</b> Contact
        </p>
        <h2 id="contact-title" className="contact-title">
          Open to part-time work. <em>Let&rsquo;s talk.</em>
        </h2>
        <p className="contact-note">
          I&rsquo;m looking for part-time and flexible work alongside my studies — writing, documentation, teaching support, or
          research help. If that sounds useful, send me a note. I usually reply after class.
        </p>
      </div>

      <Horizon />

      <div className="dawn">
        <div className="wrap contact-inner">
          <div data-reveal>
            <p className="contact-aside">The quickest way to reach me is email.</p>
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
            <h3>Send a short note</h3>
            <p>Write it here. Your mail app opens with everything already filled in.</p>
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
        <span className="footer-sky">Written from Indore, under the same sky.</span>
        <button type="button" className="to-top" onClick={() => scrollTo(0, { offset: 0, immediate: false })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
