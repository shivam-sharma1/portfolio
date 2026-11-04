import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ExpertiseSlider({ items }) {
  const track = useRef(null);
  const drag = useRef(null);
  const frame = useRef(0);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const measure = useCallback(() => {
    frame.current = 0;
    const node = track.current;
    if (!node) return;
    const center = node.scrollLeft + node.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(node.children).forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });
    setActive(best);
  }, []);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", schedule);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener("resize", schedule);
    };
  }, [schedule]);

  const goTo = useCallback(
    (index) => {
      const node = track.current;
      const slide = node && node.children[Math.max(0, Math.min(items.length - 1, index))];
      if (!slide) return;
      node.scrollTo({
        left: slide.offsetLeft - (node.clientWidth - slide.offsetWidth) / 2,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [items.length]
  );

  // Mouse drag only: touch devices already swipe natively.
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
    goTo(active);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <div className="xs" role="region" aria-roledescription="carousel" aria-label="Areas of expertise">
      <div className="xs-controls">
        <span className="xs-counter" aria-live="polite">
          <b>{String(active + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
        </span>
        <span className="handwritten xs-hint">swipe or drag →</span>
        <div className="xs-arrows">
          <button
            type="button"
            className="xs-arrow"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous slide"
          >
            <FiArrowLeft />
          </button>
          <button
            type="button"
            className="xs-arrow"
            onClick={() => goTo(active + 1)}
            disabled={active === items.length - 1}
            aria-label="Next slide"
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
            className={`xs-slide${index === active ? " is-active" : ""}`}
            style={{ "--c": item.color }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
          >
            <div className="xs-art">
              <span className="xs-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="xs-emoji" aria-hidden="true">
                {item.icon}
              </span>
            </div>
            <div className="xs-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="xs-dots">
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`xs-dot${index === active ? " is-active" : ""}`}
            onClick={() => goTo(index)}
            aria-label={`Go to ${item.title}`}
            aria-current={index === active ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export default ExpertiseSlider;
