import { services, tools } from '../data/portfolio';
import { CircledNum, StrokeDraw } from './DrawOnScroll';
import { TypeText } from './TypeText';

export default function Services() {
  return (
    <section id="services" className="section band-lilac" aria-labelledby="services-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker" data-reveal>
            <CircledNum n="05" /> Work with me
          </p>
          <h2 id="services-title" className="sec-title" style={{ ['--d' as string]: '60ms' }}>
            <TypeText text="Open to part-time work alongside my studies." speed={58} pointer />
          </h2>
          <StrokeDraw className="sec-draw" viewBox="0 0 240 24" path="M3 13 C 40 5, 82 21, 122 11 S 182 3, 237 13" duration={900} />
          <p className="sec-note" style={{ ['--d' as string]: '120ms' }}>
            <TypeText text="Writing, documentation, teaching support, research help, and entry-level tech support. If you need one of these, tell me what you are working on." speed={24} mode="lines" />
          </p>
        </div>

        <div className="service-grid">
          {services
            .filter((s, i, arr) => arr.findIndex((x) => x.title === s.title) === i)
            .map((s, i) => (
            <article key={s.title} className={`service tilt-card tone-${s.tone}`} data-reveal style={{ ['--d' as string]: `${i * 55}ms` }}>
              <span className="service-n" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{s.title}</h3>
              <p className="service-lead">{s.lead}</p>
              <ul className="service-list">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="tools-row" data-reveal>
          <span className="hand">Tools I reach for:</span>
          {tools.map((t) => (
            <span className="tool-pill" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
