import React from "react";
import { FiLayers, FiShield, FiZap } from "react-icons/fi";
import Github from "./Github";
import Skills from "./Skills";
import Reveal from "../fx/Reveal";

const GLANCE = [
  { label: "Based in", value: "Pune, India" },
  { label: "Current role", value: "Cloud Developer (Senior Associate), BMW Techworks" },
  { label: "Education", value: "B.Tech, Computer Science and Engineering, JUET (2018–2022)" },
  { label: "Certification", value: "AWS Certified Cloud Practitioner" },
  { label: "Core languages", value: "Python, JavaScript and TypeScript, Java" },
];
//Test commit
const PRINCIPLES = [
  {
    Icon: FiZap,
    title: "Rapid, quality delivery",
    text: "Architecture-first, iterative execution from concept through production, with measurable outcomes.",
  },
  {
    Icon: FiLayers,
    title: "Modern systems design",
    text: "Distributed-first, API-native, cloud-optimized architectures built for scale and reliability.",
  },
  {
    Icon: FiShield,
    title: "Production excellence",
    text: "Observability, automated testing, deployment hardening and operational sustainability.",
  },
];

function About() {
  return (
    <>
      <div className="about-grid">
        <Reveal className="about-copy">
          <p>
            I'm a software engineer based in India, currently building cloud-native backend platforms
            at BMW Techworks. Before that I worked at Mercedes-Benz Research and Development India
            and at alphastream.ai, across full-stack, serverless and data-heavy systems.
          </p>
          <p>
            For independent projects I combine specialist engineering with AI-assisted development.
            The result is faster iteration, production-grade quality, and pricing without agency
            overhead. You work directly with the engineer who builds it.
          </p>
        </Reveal>

        <Reveal delay={80} as="aside" className="glance">
          <h3 className="block-title">At a glance</h3>
          <dl>
            {GLANCE.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <ul className="principles">
        {PRINCIPLES.map(({ Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 80} className="principle">
            <span className="principle-icon">
              <Icon aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal>
        <Skills />
      </Reveal>

      <Reveal>
        <Github />
      </Reveal>
    </>
  );
}

export default About;
