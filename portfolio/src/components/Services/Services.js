import React from "react";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import Reveal from "../fx/Reveal";
import ExpertiseSlider from "./ExpertiseSlider";
import { scrollToSection } from "../../utils/nav";

const expertiseList = [
  {
    title: "Custom Software Development",
    description:
      "Modern, maintainable platforms and APIs delivered in rapid iteration cycles. Direct collaboration, clear milestones, and outcome-focused delivery without corporate overhead.",
  },
  {
    title: "System Architecture & Design",
    description:
      "Efficient, scalable system decomposition. API-first design, resilience patterns, and cloud-native architecture that supports growth without rework.",
  },
  {
    title: "AI-Augmented Development",
    description:
      "Leverage modern AI tools for faster iteration and higher code quality. Specialized engineering expertise ensures AI outputs remain production-grade and maintainable.",
  },
  {
    title: "Performance & Reliability",
    description:
      "Identify and eliminate bottlenecks. Optimize latency, throughput, and system resilience. Reduce incidents through proactive observability and automation.",
  },
  {
    title: "Production Operations & Monitoring",
    description:
      "Implement observability-first practices. Structured logging, metrics, tracing, and alerting that enable fast incident response and continuous improvement.",
  },
  {
    title: "Technical Strategy & Guidance",
    description:
      "Architecture reviews, roadmap planning, and engineering leadership support. Help product and engineering teams make high-impact technical decisions quickly.",
  },
  {
    title: "Quality & Automation",
    description:
      "End-to-end test strategy, CI/CD optimization, and release hardening. High code quality with fast feedback loops and confident deployments.",
  },
  {
    title: "Cloud & Infrastructure",
    description:
      "AWS deployment, Kubernetes orchestration, IaC, and automated scaling. Modern infrastructure that supports rapid delivery and operational simplicity.",
  },
];

const process = [
  "Clear scope and architecture blueprint",
  "Iterative development with transparent milestones",
  "Continuous quality assurance and testing",
  "Production release, monitoring, and support",
];

const direct = [
  "No account managers or middlemen: you work directly with the engineer",
  "Faster decisions and rapid problem-solving",
  "Transparent pricing without corporate markup",
  "Specialized expertise rather than generalist staffing",
];

const outcomes = [
  "Faster time-to-market with clear technical milestones",
  "Reduced technical debt and production incidents",
  "Systems optimized for scale, reliability, and maintainability",
  "Competitive cost structure with enterprise-grade quality",
];

function Checklist({ items }) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item}>
          <FiCheck aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Expertise() {
  return (
    <>
      <Reveal>
        <ExpertiseSlider items={expertiseList} />
      </Reveal>

      <div className="triptych">
        <Reveal className="panel">
          <h3 className="block-title">How I work</h3>
          <ol className="steps">
            {process.map((item, i) => (
              <li key={item}>
                <span className="step-num">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={80} className="panel">
          <h3 className="block-title">Why work directly</h3>
          <Checklist items={direct} />
        </Reveal>

        <Reveal delay={160} className="panel">
          <h3 className="block-title">Expected outcomes</h3>
          <Checklist items={outcomes} />
        </Reveal>
      </div>

      <Reveal className="cta-band">
        <p>Ready to discuss your project? Share the scope and I'll get back to you directly.</p>
        <button type="button" className="btn btn-primary" onClick={() => scrollToSection("contact")}>
          Start a conversation <FiArrowRight aria-hidden="true" />
        </button>
      </Reveal>
    </>
  );
}

export default Expertise;
