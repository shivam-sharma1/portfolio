import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { openInquiryModal } from "../FloatingInquiry";
import Reveal from "../fx/Reveal";
import ExpertiseSlider from "./ExpertiseSlider";

const expertiseList = [
  {
    icon: "🛠️",
    color: "var(--yellow)",
    title: "Custom Software Development",
    description:
      "Modern, maintainable platforms and APIs delivered in rapid iteration cycles. Direct collaboration, clear milestones, and outcome-focused delivery without corporate overhead.",
  },
  {
    icon: "🏗️",
    color: "var(--pink)",
    title: "System Architecture & Design",
    description:
      "Efficient, scalable system decomposition. API-first design, resilience patterns, and cloud-native architecture that supports growth without rework.",
  },
  {
    icon: "🤖",
    color: "var(--blue)",
    title: "AI-Augmented Development",
    description:
      "Leverage modern AI tools for faster iteration and higher code quality. Specialized engineering expertise ensures AI outputs remain production-grade and maintainable.",
  },
  {
    icon: "🏎️",
    color: "var(--green)",
    title: "Performance & Reliability",
    description:
      "Identify and eliminate bottlenecks. Optimize latency, throughput, and system resilience. Reduce incidents through proactive observability and automation.",
  },
  {
    icon: "🔭",
    color: "var(--orange)",
    title: "Production Operations & Monitoring",
    description:
      "Implement observability-first practices. Structured logging, metrics, tracing, and alerting that enable fast incident response and continuous improvement.",
  },
  {
    icon: "🧭",
    color: "var(--purple)",
    title: "Technical Strategy & Guidance",
    description:
      "Architecture reviews, roadmap planning, and engineering leadership support. Help product and engineering teams make high-impact technical decisions quickly.",
  },
  {
    icon: "🧪",
    color: "var(--yellow)",
    title: "Quality & Automation",
    description:
      "End-to-end test strategy, CI/CD optimization, and release hardening. High code quality with fast feedback loops and confident deployments.",
  },
  {
    icon: "☁️",
    color: "var(--pink)",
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

const whyItWorks = [
  "Direct collaboration: No layers, no delays, no corporate processes",
  "Modern stack with AI-augmented tools for faster iteration",
  "Production-grade quality through rigorous engineering practices",
  "Specialized expertise: No generalists, only deep technical knowledge",
];

const outcomes = [
  "Faster time-to-market with clear technical milestones",
  "Reduced technical debt and production incidents",
  "Systems optimized for scale, reliability, and maintainability",
  "Competitive cost structure with enterprise-grade quality",
];

const directEngagement = [
  "No account managers or middlemen—you work directly with the engineer",
  "Faster decisions and rapid problem-solving",
  "Transparent pricing without corporate markup",
  "Custom solutions tailored to your specific needs",
];

function Checklist({ items }) {
  return (
    <ul className="service-checklist">
      {items.map((item) => (
        <li key={item}>
          <FiCheckCircle />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Panel({ title, tone, delay, children }) {
  return (
    <Col md={6} className="service-panel-wrap">
      <Reveal delay={delay} className="service-panel-reveal">
        <div className={`service-panel service-panel-${tone}`}>
          <h3>{title}</h3>
          {children}
        </div>
      </Reveal>
    </Col>
  );
}

function Expertise() {
  return (
    <Container fluid className="services-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="services-hero">
              <Reveal>
                <p className="services-eyebrow">Specialized Engineering</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="project-heading">Modern Software Engineering at Speed</h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="services-intro">
                  Direct engagement with a specialized engineer. Rapid delivery, production-grade
                  quality, modern stack, and competitive costs—without traditional consulting
                  overhead.
                </p>
              </Reveal>
            </div>
          </Col>
        </Row>

        <Reveal variant="pop" className="xs-reveal">
          <ExpertiseSlider items={expertiseList} />
        </Reveal>

        <Row className="service-panel-row">
          <Panel title="Why This Approach Works" tone="yellow">
            <Checklist items={whyItWorks} />
          </Panel>
          <Panel title="Expected Outcomes" tone="blue" delay={100}>
            <Checklist items={outcomes} />
          </Panel>
        </Row>

        <Row className="service-extra-row">
          <Panel title="How I Work" tone="pink">
            <ol className="service-steps">
              {process.map((item, i) => (
                <li key={item}>
                  <span className="service-step-num">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </Panel>
          <Panel title="Why Choose Direct Engagement" tone="green" delay={100}>
            <Checklist items={directEngagement} />
          </Panel>
        </Row>

        <Reveal variant="pop">
          <div className="services-cta-strip">
            <p>
              <span className="services-cta-emoji" aria-hidden="true">
                🚀
              </span>{" "}
              Ready to build something great with direct collaboration and modern engineering?
            </p>
            <button
              type="button"
              className="comic-btn comic-btn-pink"
              onClick={openInquiryModal}
            >
              Start a Conversation <FiArrowRight />
            </button>
          </div>
        </Reveal>
      </Container>
    </Container>
  );
}

export default Expertise;
