import React, { useState } from "react";

const MESSAGES = [
  "Brewing coffee...",
  "Teaching pixels to dance...",
  "Compiling good vibes...",
  "Asking the AI nicely...",
  "Untangling spaghetti code...",
];

function Pre({ load }) {
  const [message] = useState(() => MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);

  return (
    <div className={`preloader${load ? "" : " is-done"}`} aria-hidden={!load}>
      <div className="preloader-card">
        <div className="preloader-logo">SS</div>
        <h2 className="preloader-title" aria-label="Loading">
          {"LOADING".split("").map((char, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              {char}
            </span>
          ))}
        </h2>
        <div className="preloader-bar">
          <span />
        </div>
        <p className="preloader-note">{message}</p>
      </div>
    </div>
  );
}

export default Pre;
