import React, { useEffect, useRef } from "react";
import Reveal from "../fx/Reveal";
import { journeyStops } from "../../data/journey";
import { openInquiryModal } from "../FloatingInquiry";

function Stop({ stop }) {
  return (
    <Reveal as="li" className={`jr-stop${stop.current ? " is-current" : ""}`}>
      <span className="jr-node" style={{ "--c": stop.color }} aria-hidden="true">
        {stop.icon}
      </span>

      <article className="jr-card" style={{ "--c": stop.color }}>
        {stop.current && <span className="jr-here">📍 You are here</span>}

        <header className="jr-head">
          <span className="jr-period">{stop.period}</span>
          <h3>{stop.org}</h3>
          <p className="jr-role">
            {stop.role} · {stop.place}
          </p>
        </header>

        <p className="jr-story">{stop.story}</p>

        {stop.projects ? (
          stop.projects.map((project) => (
            <div className="jr-project" key={project.name}>
              <span className="jr-project-name">{project.name}</span>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <ul className="jr-points">
            {stop.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {stop.tags.length > 0 && (
          <div className="jr-tags">
            {stop.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </article>
    </Reveal>
  );
}

function Journey() {
  const road = useRef(null);

  useEffect(() => {
    const node = road.current;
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
    <div className="journey">
      <Reveal>
        <h2 className="project-heading">
          My <strong className="purple">Journey</strong>
        </h2>
        <p className="journey-intro">
          From campus to production: where I've been, and where I am right now.{" "}
          <span className="handwritten">scroll to ride the road ↓</span>
        </p>
      </Reveal>

      <div className="jr-road" ref={road}>
        <span className="jr-fill" aria-hidden="true" />
        <span className="jr-traveler" aria-hidden="true">
          SS
        </span>

        <ol className="jr-list">
          {journeyStops.map((stop) => (
            <Stop key={stop.id} stop={stop} />
          ))}

          <Reveal as="li" className="jr-stop jr-end">
            <span className="jr-node" style={{ "--c": "var(--yellow)" }} aria-hidden="true">
              🎯
            </span>
            <article className="jr-card jr-card-end" style={{ "--c": "var(--yellow)" }}>
              <span className="jr-period">Next stop</span>
              <h3>Your project?</h3>
              <p className="jr-story">The road continues. Let's build the next chapter together.</p>
              <button type="button" className="comic-btn comic-btn-pink" onClick={openInquiryModal}>
                Let's talk 💌
              </button>
            </article>
          </Reveal>
        </ol>
      </div>
    </div>
  );
}

export default Journey;
