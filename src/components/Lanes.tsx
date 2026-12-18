import { useRef, useState, type KeyboardEvent } from 'react';
import { lanes, rolesOfInterest } from '../data/portfolio';

export default function Lanes() {
  const [activeId, setActiveId] = useState(lanes[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = lanes.find((l) => l.id === activeId) ?? lanes[0];
  const activeIdx = lanes.findIndex((l) => l.id === active.id);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % lanes.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + lanes.length) % lanes.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = lanes.length - 1;
    else return;
    e.preventDefault();
    setActiveId(lanes[next].id);
    tabRefs.current[lanes[next].id]?.focus();
  };

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-label" data-reveal>
            <b>02 / 04</b> What I do
          </p>
          <h2 id="skills-title" className="sec-title" data-reveal style={{ ['--d' as string]: '70ms' }}>
            Four ways I can <em>help.</em>
          </h2>
          <p className="sec-note" data-reveal style={{ ['--d' as string]: '130ms' }}>
            Writing, documentation, teaching support, and hands-on building — the work I&rsquo;m looking for, and what sits
            behind each one. Pick a lane.
          </p>
        </div>

        <div className="lanes" data-reveal>
          <div className="lane-tabs" role="tablist" aria-label="What I do" aria-orientation="vertical">
            {lanes.map((lane, i) => (
              <button
                key={lane.id}
                ref={(el) => {
                  tabRefs.current[lane.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${lane.id}`}
                aria-selected={active.id === lane.id}
                aria-controls="lane-panel"
                tabIndex={active.id === lane.id ? 0 : -1}
                className="lane-tab"
                onClick={() => setActiveId(lane.id)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <span className="n">{lane.index}</span>
                <span className="t">{lane.title}</span>
              </button>
            ))}
          </div>

          <div
            className="lane-panel"
            id="lane-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            key={active.id}
          >
            <span className="lane-ghost" aria-hidden="true">
              {active.index}
            </span>
            <div className="lane-content" key={active.id}>
              <p className="lane-kicker">
                No. {active.index} of {String(lanes.length).padStart(2, '0')}
              </p>
              <h3 className="lane-title">{active.title}</h3>
              <p className="lane-lead">{active.lead}</p>

              <ul className="lane-items">
                {active.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {active.tools && (
                <>
                  <p className="lane-kicker" style={{ marginTop: 24 }}>
                    Digital tools
                  </p>
                  <div className="lane-tools">
                    {active.tools.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="roles" data-reveal>
          <h3>Roles of interest</h3>
          <ul className="roles-list">
            {rolesOfInterest.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing lane {activeIdx + 1} of {lanes.length}: {active.title}
        </p>
      </div>
    </section>
  );
}
