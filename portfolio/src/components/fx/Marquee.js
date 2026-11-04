import React from "react";

function Marquee({ items, reverse = false, tone = "yellow" }) {
  const group = items.map((item) => (
    <span className="marquee-item" key={item}>
      {item}
      <i className="marquee-dot">✦</i>
    </span>
  ));

  return (
    <div className={`marquee marquee-${tone}${reverse ? " is-reverse" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-group">{group}</div>
        <div className="marquee-group">{group}</div>
      </div>
    </div>
  );
}

export default Marquee;
