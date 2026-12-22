import React from "react";
import Reveal from "./fx/Reveal";

function Section({ id, index, label, title, lede, alt = false, children }) {
  return (
    <section id={id} className={`section${alt ? " section-alt" : ""}`}>
      <div className="wrap">
        <Reveal className="section-header">
          <p className="eyebrow">
            <span>{index}</span>
            {label}
          </p>
          <h2>{title}</h2>
          {lede && <p className="lede">{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export default Section;
