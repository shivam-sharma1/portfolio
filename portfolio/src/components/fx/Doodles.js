import React, { useEffect, useRef } from "react";

const DOODLES = [
  { char: "✦", x: 6, y: 14, size: 34, depth: 26, color: "var(--yellow)" },
  { char: "{ }", x: 14, y: 62, size: 30, depth: 40, color: "var(--blue)" },
  { char: "✚", x: 24, y: 86, size: 28, depth: 18, color: "var(--pink)" },
  { char: "</>", x: 38, y: 8, size: 26, depth: 34, color: "var(--green)" },
  { char: "◯", x: 52, y: 78, size: 38, depth: 22, color: "var(--orange)" },
  { char: "★", x: 64, y: 22, size: 30, depth: 44, color: "var(--yellow)" },
  { char: "~", x: 72, y: 90, size: 44, depth: 28, color: "var(--purple)" },
  { char: "?!", x: 80, y: 48, size: 28, depth: 36, color: "var(--pink)" },
  { char: "♥", x: 92, y: 18, size: 28, depth: 20, color: "var(--pink)" },
  { char: "✦", x: 94, y: 70, size: 24, depth: 30, color: "var(--blue)" },
  { char: "=>", x: 3, y: 40, size: 24, depth: 32, color: "var(--purple)" },
  { char: "✚", x: 46, y: 46, size: 20, depth: 16, color: "var(--green)" },
];

function Doodles() {
  const layer = useRef(null);

  useEffect(() => {
    const fine =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return undefined;

    let raf = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      raf = 0;
      layer.current.style.setProperty("--mx", mx.toFixed(3));
      layer.current.style.setProperty("--my", my.toFixed(3));
    };
    const onMove = (event) => {
      mx = (event.clientX / window.innerWidth - 0.5) * 2;
      my = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="doodle-layer" ref={layer} aria-hidden="true">
      {DOODLES.map((d, i) => (
        <span
          key={i}
          className="doodle"
          style={{ left: `${d.x}%`, top: `${d.y}%`, "--d": d.depth, color: d.color, fontSize: d.size }}
        >
          <i style={{ animationDelay: `${(i % 6) * -1.1}s`, animationDuration: `${6 + (i % 5)}s` }}>
            {d.char}
          </i>
        </span>
      ))}
    </div>
  );
}

export default Doodles;
