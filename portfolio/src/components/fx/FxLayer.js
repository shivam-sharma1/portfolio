import React, { useEffect, useState } from "react";

const COLORS = ["#FFD93D", "#FF6B9D", "#4D96FF", "#6BCB77", "#FF9F45", "#A66CFF"];
const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let uid = 0;

function FxLayer() {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const spawnConfetti = (count) => {
      if (reducedMotion()) return;
      const pieces = Array.from({ length: Math.min(count, 140) }, () => {
        uid += 1;
        return {
          id: uid,
          left: Math.random() * 100,
          color: pick(COLORS),
          delay: Math.random() * 0.8,
          duration: 2.2 + Math.random() * 1.6,
          size: 7 + Math.random() * 8,
          drift: Math.round((Math.random() - 0.5) * 220),
          round: Math.random() > 0.55,
        };
      });
      const ids = new Set(pieces.map((p) => p.id));
      setConfetti((prev) => [...prev, ...pieces]);
      window.setTimeout(() => setConfetti((prev) => prev.filter((p) => !ids.has(p.id))), 4800);
    };

    const onConfetti = (event) => spawnConfetti((event.detail && event.detail.count) || 60);

    let progress = 0;
    const onKey = (event) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        spawnConfetti(140);
      }
    };

    window.addEventListener("fx-confetti", onConfetti);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("fx-confetti", onConfetti);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="fx-layer" aria-hidden="true">
      {confetti.map((p) => (
        <i
          key={p.id}
          className={`fx-confetti${p.round ? " is-round" : ""}`}
          style={{
            left: `${p.left}%`,
            background: p.color,
            width: p.size,
            height: p.round ? p.size : p.size * 0.5,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            "--drift": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export default FxLayer;
