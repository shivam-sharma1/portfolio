import React, { useEffect, useState } from "react";
import { fireConfetti } from "../../utils/fx";

const LINES = [
  "Hi! I turn coffee into code. ☕",
  "Big agency prices? Plot twist: not here.",
  "Fast. Great. Affordable. Yes, all three.",
  "AI writes quick. I make it right. 🤝",
  "404: slow & expensive not found.",
  "Psst... poke me again.",
  "Ship it. Then ship it better.",
];

const SECRET_LINE = "You found the secret! 🎉 Now go hire me.";

function Mascot() {
  const [index, setIndex] = useState(0);
  const [pokes, setPokes] = useState(0);
  const [jumping, setJumping] = useState(false);
  const [secret, setSecret] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % LINES.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!secret) return undefined;
    const timer = window.setTimeout(() => setSecret(false), 4200);
    return () => window.clearTimeout(timer);
  }, [secret]);

  const poke = () => {
    const next = pokes + 1;
    setPokes(next);
    setJumping(true);
    if (next % 5 === 0) {
      setSecret(true);
      fireConfetti(90);
    } else {
      setIndex((i) => (i + 1) % LINES.length);
    }
  };

  return (
    <div className="mascot-wrap">
      <div className="mascot-bubble" key={secret ? "secret" : index}>
        {secret ? SECRET_LINE : LINES[index]}
      </div>

      <button
        type="button"
        className={`mascot-btn${jumping ? " is-jumping" : ""}`}
        onClick={poke}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setJumping(false);
        }}
        aria-label="Poke the cartoon Shivam"
      >
        <svg viewBox="0 0 400 400" className="mascot-svg" aria-hidden="true">
          <defs>
            <pattern id="m-dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="2.2" fill="#1B1B1B" opacity="0.16" />
            </pattern>
          </defs>

          <circle className="m-ring" cx="200" cy="200" r="190" fill="none" stroke="#1B1B1B" strokeWidth="3" strokeDasharray="3 14" strokeLinecap="round" />
          <circle cx="211" cy="212" r="165" fill="#1B1B1B" />
          <circle cx="200" cy="200" r="165" fill="#FFD93D" stroke="#1B1B1B" strokeWidth="6" />
          <circle cx="200" cy="200" r="165" fill="url(#m-dots)" />

          <text className="m-sym m-float" x="46" y="120" fontSize="44" fill="#4D96FF" style={{ animationDelay: "0s" }}>{"{ }"}</text>
          <text className="m-sym m-float" x="318" y="92" fontSize="40" fill="#FF6B9D" style={{ animationDelay: "-1.2s" }}>{"</>"}</text>
          <text className="m-sym m-float" x="40" y="300" fontSize="44" fill="#6BCB77" style={{ animationDelay: "-2.1s" }}>★</text>
          <g className="m-float" style={{ animationDelay: "-0.6s" }}>
            <rect x="322" y="286" width="58" height="40" rx="10" fill="#A66CFF" stroke="#1B1B1B" strokeWidth="5" />
            <text className="m-sym" x="351" y="316" fontSize="26" fill="#FFF" textAnchor="middle">AI</text>
          </g>

          <g className="m-char">
            <rect x="182" y="238" width="36" height="52" rx="12" fill="#E8A97E" stroke="#1B1B1B" strokeWidth="5" />
            <path d="M92 400 C92 316 140 280 200 280 C260 280 308 316 308 400 Z" fill="#E9D8B4" stroke="#1B1B1B" strokeWidth="6" strokeLinejoin="round" />
            <path d="M168 282 L200 340 L232 282 Z" fill="#7B2D3B" stroke="#1B1B1B" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="200" cy="318" r="3.5" fill="#1B1B1B" />
            <path d="M168 282 L148 306 M232 282 L252 306" stroke="#1B1B1B" strokeWidth="5" fill="none" strokeLinecap="round" />

            <circle cx="138" cy="196" r="13" fill="#F2B58A" stroke="#1B1B1B" strokeWidth="5" />
            <circle cx="262" cy="196" r="13" fill="#F2B58A" stroke="#1B1B1B" strokeWidth="5" />
            <ellipse cx="200" cy="190" rx="62" ry="70" fill="#F2B58A" stroke="#1B1B1B" strokeWidth="6" />

            <path d="M140 188 C132 126 168 98 206 102 C250 106 270 142 261 188 C254 164 238 150 220 148 C190 142 158 152 148 176 Z" fill="#2A2220" stroke="#1B1B1B" strokeWidth="5" strokeLinejoin="round" />
            <path d="M170 112 C176 94 206 88 228 104" fill="none" stroke="#2A2220" strokeWidth="14" strokeLinecap="round" />

            <path className="m-brow" d="M150 160 Q166 150 190 158" fill="none" stroke="#1B1B1B" strokeWidth="6" strokeLinecap="round" />
            <path className="m-brow" d="M210 158 Q234 150 250 160" fill="none" stroke="#1B1B1B" strokeWidth="6" strokeLinecap="round" />

            <g className="m-glasses">
              <rect x="148" y="170" width="44" height="32" rx="11" fill="#1B1B1B" />
              <rect x="208" y="170" width="44" height="32" rx="11" fill="#1B1B1B" />
              <path d="M192 182 L208 182" stroke="#1B1B1B" strokeWidth="6" strokeLinecap="round" />
              <path d="M148 180 L138 176 M252 180 L262 176" stroke="#1B1B1B" strokeWidth="5" strokeLinecap="round" />
              <path className="m-glint" d="M156 180 L168 180 M216 180 L228 180" stroke="#FFF" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
            </g>

            <path d="M200 196 L194 220 Q200 225 208 220" fill="none" stroke="#1B1B1B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M139 206 C141 260 170 274 200 274 C230 274 259 260 261 206 C250 228 232 238 200 238 C168 238 150 228 139 206 Z" fill="#3A2C28" stroke="#1B1B1B" strokeWidth="5" strokeLinejoin="round" />
            <path className="m-mouth" d="M180 247 Q200 268 220 247 Z" fill="#FFF" stroke="#1B1B1B" strokeWidth="4" strokeLinejoin="round" />

            <g className="m-laptop">
              <rect x="120" y="326" width="160" height="90" rx="12" fill="#CFD8E3" stroke="#1B1B1B" strokeWidth="6" />
              <circle cx="200" cy="352" r="22" fill="#FF6B9D" stroke="#1B1B1B" strokeWidth="5" />
              <text className="m-sym" x="200" y="361" fontSize="24" fill="#1B1B1B" textAnchor="middle">{"</>"}</text>
              <circle className="m-type" cx="138" cy="330" r="12" fill="#F2B58A" stroke="#1B1B1B" strokeWidth="5" />
            </g>

            <g className="m-wave">
              <path d="M286 318 C324 298 338 258 332 222" fill="none" stroke="#1B1B1B" strokeWidth="46" strokeLinecap="round" />
              <path d="M286 318 C324 298 338 258 332 222" fill="none" stroke="#E9D8B4" strokeWidth="35" strokeLinecap="round" />
              <circle cx="332" cy="208" r="24" fill="#F2B58A" stroke="#1B1B1B" strokeWidth="5" />
              <path d="M320 190 L318 176 M332 186 L332 170 M344 190 L348 176" stroke="#1B1B1B" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </button>

      <span className="mascot-hint">↑ poke me!</span>
    </div>
  );
}

export default Mascot;
