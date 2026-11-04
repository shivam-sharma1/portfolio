import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Home2 from "./Home2";
import Type from "./Type";
import Mascot from "./Mascot";
import Marquee from "../fx/Marquee";
import Reveal from "../fx/Reveal";
import { openInquiryModal } from "../FloatingInquiry";
import { scrollToSection } from "../../utils/nav";

const SKILL_TAPE = [
  "JavaScript",
  "TypeScript",
  "Node.js",
  "React",
  "Java",
  "Python",
  "AWS",
  "Kubernetes",
  "AI-Augmented",
  "Distributed Systems",
];

const PROMISE_TAPE = [
  "Fast delivery",
  "Top-quality code",
  "Fair pricing",
  "No middlemen",
  "No corporate overhead",
  "Direct collaboration",
];

function WiggleText({ text }) {
  return (
    <span aria-hidden="true">
      {text.split("").map((char, i) =>
        char === " " ? (
          <span key={i} className="wiggle-gap" />
        ) : (
          <span key={i} className="wiggle-letter" style={{ "--i": i }}>
            {char}
          </span>
        )
      )}
    </span>
  );
}

function Home() {
  return (
    <section>
      <Container fluid className="home-section">
        <Container className="home-content">
          <Row className="align-items-center">
            <Col lg={7} className="home-header">
              <Reveal className="hero-badges">
                <span className="hero-badge hero-badge-live">
                  <i className="pulse-dot" /> Taking on new projects
                </span>
                <span className="home-eyebrow">Modern Software Engineer</span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="heading">
                  High-Quality <span className="hl hl-yellow">Software</span> Delivery at{" "}
                  <span className="hl hl-pink">Speed</span> ⚡
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <h2 className="heading-name" aria-label="I'm Shivam Sharma">
                  <span aria-hidden="true">I'm </span>
                  <strong className="main-name">
                    <WiggleText text="Shivam Sharma" />
                  </strong>
                  <span className="wave" aria-hidden="true">
                    {" "}
                    👋
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={240}>
                <p className="hero-subtext">
                  I design and build production-grade software platforms using modern
                  engineering practices and AI-augmented development. Rapid iterations,
                  architectural excellence, and measurable outcomes—without corporate overhead.
                </p>
              </Reveal>

              <Reveal delay={320} className="hero-type-wrap">
                <span className="hero-type-prompt" aria-hidden="true">
                  $
                </span>
                <Type />
              </Reveal>

              <Reveal delay={400} className="hero-cta-row">
                <button
                  type="button"
                  className="comic-btn comic-btn-yellow"
                  onClick={() => scrollToSection("expertise")}
                >
                  View Expertise →
                </button>
                <button
                  type="button"
                  className="comic-btn comic-btn-pink"
                  onClick={openInquiryModal}
                >
                  Raise Inquiry 💌
                </button>
              </Reveal>
            </Col>

            <Col lg={5} className="hero-art">
              <Mascot />
            </Col>
          </Row>

          <div className="scroll-cue" aria-hidden="true">
            <span>scroll for the plot</span>
            <i>↓</i>
          </div>
        </Container>
      </Container>

      <Marquee items={SKILL_TAPE} />
      <Home2 />
      <Marquee items={PROMISE_TAPE} reverse tone="pink" />
    </section>
  );
}

export default Home;
