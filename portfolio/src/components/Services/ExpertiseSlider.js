import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const reduced = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ExpertiseSlider({ items }) {
  const track = useRef(null);
  const drag = useRef(null);
  const frame = useRef(0);
  const [state, setState] = useState({ index: 0, progress: 0, atStart: true, atEnd: false });
  const [dragging, setDragging] = useState(false);

  const step = useCallback(() => {
    const node = track.current;
    const first = node && node.children[0];
    if (!first) return 1;
    const second = node.children[1];
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  }, []);

  const measure = useCallback(() => {
    frame.current = 0;
    const node = track.current;
    if (!node) return;
    const max = node.scrollWidth - node.clientWidth;
    setState({
      index: Math.round(node.scrollLeft / step()),
      progress: max > 0 ? node.scrollLeft / max : 1,
      atStart: node.scrollLeft <= 2,
      atEnd: node.scrollLeft >= max - 2,
    });
  }, [step]);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", schedule);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener("resize", schedule);
    };
  }, [measure, schedule]);

  const scrollByCard = (direction) => {
    track.current.scrollBy({ left: direction * step(), behavior: reduced() ? "auto" : "smooth" });
  };

  // Mouse drag only: touch screens already swipe natively.
  const onPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: track.current.scrollLeft };
    setDragging(true);
  };

  const onPointerMove = (event) => {
    if (!drag.current) return;
    track.current.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
  };

  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    const node = track.current;
    node.scrollTo({
      left: Math.round(node.scrollLeft / step()) * step(),
      behavior: reduced() ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(-1);
    }
  };

  const shown = Math.min(items.length, state.index + 1);

  return (
    <div className="xs" role="region" aria-roledescription="carousel" aria-label="Areas of expertise">
      <div className="xs-head">
        <p className="xs-count" aria-live="polite">
          <b>{String(shown).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
        </p>
        <div className="xs-arrows">
          <button
            type="button"
            className="icon-btn"
            onClick={() => scrollByCard(-1)}
            disabled={state.atStart}
            aria-label="Previous"
          >
            <FiArrowLeft />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => scrollByCard(1)}
            disabled={state.atEnd}
            aria-label="Next"
          >
            <FiArrowRight />
          </button>
        </div>
      </div>

      <div
        className={`xs-track${dragging ? " is-dragging" : ""}`}
        ref={track}
        tabIndex={0}
        onScroll={schedule}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
      >
        {items.map((item, index) => (
          <article
            key={item.title}
            className="xs-slide"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
          >
            <span className="xs-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="xs-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.max(0.08, state.progress)})` }} />
      </div>
    </div>
  );
}

export default ExpertiseSlider;
