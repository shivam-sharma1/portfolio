import React, { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "../fx/Reveal";
import myImg from "../../Assets/myImg.jpeg";
import { scrollToSection } from "../../utils/nav";

const STACK = [
  "NestJS",
  "Node.js",
  "TypeScript",
  "Python",
  "Java",
  "AWS",
  "Kubernetes",
  "MongoDB",
  "PostgreSQL",
];

const FACTS = [
  { label: "Currently", value: "Cloud Developer at BMW Techworks" },
  { label: "Focus", value: "Backend, cloud and distributed systems" },
  { label: "Certified", value: "AWS Cloud Practitioner" },
];

function Home() {
  const hero = useRef(null);

  // Soft light that follows the pointer; skipped on touch devices.
  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse" || !hero.current) return;
    const rect = hero.current.getBoundingClientRect();
    hero.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    hero.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div className="hero" ref={hero} onPointerMove={onPointerMove}>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Reveal>
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              Available for new projects
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1>
              <span className="nowrap">Production-grade</span> software,{" "}
              <span className="text-accent">delivered fast.</span>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="hero-lead">
              I'm Shivam Sharma, a software engineer building cloud-native backends and platforms.
              I pair specialist engineering with AI-assisted workflows, so projects ship quickly,
              hold up in production, and cost less than a traditional agency.
            </p>
          </Reveal>

          <Reveal delay={180} className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => scrollToSection("contact")}>
              Start a conversation <FiArrowRight aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollToSection("experience")}
            >
              View experience
            </button>
          </Reveal>

          <Reveal delay={240}>
            <dl className="facts">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={120} className="hero-portrait">
          <figure>
            <img src={myImg} alt="Portrait of Shivam Sharma" />
            <figcaption>
              <span>Pune, India</span>
              <span>Open to remote engagements</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="wrap">
        <ul className="hero-stack" aria-label="Core stack">
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Home;
