import React from "react";

const BLOCKS = [
  {
    tag: "Profile",
    tone: "yellow",
    text: (
      <>
        Hi, I'm <span className="purple">Shivam Sharma</span>, a modern software engineer based in
        India. I combine specialized expertise, AI-augmented development, and rigorous engineering
        to deliver high-quality software at speed.
      </>
    ),
  },
  {
    tag: "Approach",
    tone: "pink",
    text: "Direct collaboration, rapid iteration, measurable outcomes. Deep technical expertise in architecture, modern stacks, and production systems. No corporate layers or slow processes.",
  },
  {
    tag: "Why Different",
    tone: "blue",
    text: "I combine modern engineering practices, AI-augmented tooling, and hands-on expertise to deliver faster than traditional consulting firms. Better code quality, competitive pricing, no corporate markup.",
  },
  {
    tag: "Background",
    tone: "green",
    text: "B.Tech in Computer Science and Engineering from JUET, Guna. Experience with enterprises (BMW, Mercedes-Benz) and early-stage teams building production systems prioritizing architecture, reliability, and efficiency.",
  },
];

function AboutCard() {
  return (
    <div className="about-card">
      {BLOCKS.map((block) => (
        <div className={`about-block about-block-${block.tone}`} key={block.tag}>
          <span className="about-tag">{block.tag}</span>
          <p>{block.text}</p>
        </div>
      ))}
    </div>
  );
}

export default AboutCard;
