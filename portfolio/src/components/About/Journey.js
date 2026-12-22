import React, { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import Reveal from "../fx/Reveal";
import { journeyStops } from "../../data/journey";

function Stop({ stop }) {
  const [open, setOpen] = useState(Boolean(stop.current));
  const panelId = `tl-details-${stop.id}`;

  return (
    <Reveal as="li" className={`tl-item${stop.current ? " is-current" : ""}`}>
      <div className="tl-meta">
        <span className="tl-period">{stop.period}</span>
        <span className="tl-place">{stop.place}</span>
      </div>

      <span className="tl-node" aria-hidden="true" />

      <article className="tl-card">
        <header>
          <div className="tl-title">
            <h3>{stop.org}</h3>
            {stop.current && <span className="badge">Current</span>}
          </div>
          <p className="tl-role">{stop.role}</p>
        </header>

        <p className="tl-story">{stop.story}</p>

        <div className={`tl-details${open ? " is-open" : ""}`} id={panelId}>
          <div className="tl-details-inner" aria-hidden={!open} inert={open ? undefined : ""}>
            {stop.projects ? (
              stop.projects.map((project) => (
                <div className="tl-project" key={project.name}>
                  <h4>{project.name}</h4>
                  <ul>
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <ul>
                {stop.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {stop.tags.length > 0 && (
          <ul className="tags" aria-label="Technologies">
            {stop.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        <button
          type="button"
          className="tl-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
        >
          {open ? "Hide details" : "Show details"}
          <FiChevronDown aria-hidden="true" />
        </button>
      </article>
    </Reveal>
  );
}

function Journey() {
  const list = useRef(null);

  useEffect(() => {
    const node = list.current;
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.style.setProperty("--fill", "100%");
      return undefined;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - rect.top) / rect.height;
      node.style.setProperty("--fill", `${Math.max(0, Math.min(1, progress)) * 100}%`);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ol className="tl" ref={list}>
      <span className="tl-rail" aria-hidden="true">
        <span className="tl-fill" />
      </span>
      {journeyStops.map((stop) => (
        <Stop key={stop.id} stop={stop} />
      ))}
    </ol>
  );
}

export default Journey;
