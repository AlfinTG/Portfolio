import { useEffect } from 'react';

export function useRevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const revealAll = () => els.forEach((el) => el.classList.add('in'));

    if (!('IntersectionObserver' in window)) {
      revealAll();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );
    els.forEach((el) => io.observe(el));

    const t = window.setTimeout(revealAll, 1900);
    const onVisibility = () => {
      if (!document.hidden) {
        els.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 120) el.classList.add('in');
        });
      }
    };
    const onHash = () => {
      const id = window.location.hash.replace('#', '');
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      target.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => el.classList.add('in'));
      let p: HTMLElement | null = target.parentElement;
      while (p) {
        p.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight + 200) el.classList.add('in');
        });
        p = p.parentElement;
      }
    };
    const onPrint = () => revealAll();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('beforeprint', onPrint);
    onHash();

    return () => {
      io.disconnect();
      window.clearTimeout(t);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('beforeprint', onPrint);
    };
  }, []);
}
