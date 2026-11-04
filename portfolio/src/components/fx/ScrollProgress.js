import React, { useEffect, useRef } from "react";

function ScrollProgress() {
  const bar = useRef(null);
  const rocket = useRef(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.current.style.transform = `scaleX(${progress})`;
      rocket.current.style.left = `${progress * 100}%`;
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
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" ref={bar} />
      <span className="scroll-progress-rocket" ref={rocket}>
        🚀
      </span>
    </div>
  );
}

export default ScrollProgress;
