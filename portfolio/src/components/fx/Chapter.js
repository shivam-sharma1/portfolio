import React from "react";
import Reveal from "./Reveal";

function Chapter({ num, label, emoji }) {
  return (
    <Reveal className="chapter">
      <span className="chapter-num" aria-hidden="true">
        {num}
      </span>
      <span className="chapter-label">
        <small>Chapter {num}</small>
        {label}
      </span>
      <span className="chapter-emoji" aria-hidden="true">
        {emoji}
      </span>
      <span className="chapter-line" aria-hidden="true" />
    </Reveal>
  );
}

export default Chapter;
