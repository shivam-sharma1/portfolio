import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import myImg from "../../Assets/myImg.jpeg";
import Reveal from "../fx/Reveal";

const POWER_UPS = [
  {
    icon: "⚡",
    title: "Rapid Quality Delivery",
    text: "Architecture-first, iterative execution from concept through production with measurable outcomes.",
    color: "var(--yellow)",
  },
  {
    icon: "🧩",
    title: "Modern Systems Design",
    text: "Distributed-first, API-native, cloud-optimized architectures built for scale and reliability.",
    color: "var(--pink)",
  },
  {
    icon: "🛡️",
    title: "Production Excellence",
    text: "Observability, automated testing, deployment hardening, and operational sustainability.",
    color: "var(--blue)",
  },
];

function FlipCard({ icon, title, text, color }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`flip-card${flipped ? " is-flipped" : ""}`}
      onClick={() => setFlipped((value) => !value)}
      aria-pressed={flipped}
    >
      <span className="flip-inner">
        <span className="flip-face flip-front" style={{ "--c": color }}>
          <span className="flip-icon">{icon}</span>
          <h3>{title}</h3>
          <span className="flip-hint">tap to flip ↻</span>
        </span>
        <span className="flip-face flip-back">
          <h3>{title}</h3>
          <p>{text}</p>
        </span>
      </span>
    </button>
  );
}

function Home2() {
  return (
    <Container fluid className="home-about-section" id="approach">
      <Container>
        <Row className="align-items-center">
          <Col lg={8} className="home-about-description">
            <Reveal>
              <h2 className="section-title">
                Modern <span className="purple">Engineering Approach</span>
              </h2>
            </Reveal>

            <Reveal delay={60} className="caption-box caption-yellow">
              <span className="caption-tag">Meanwhile...</span>
              <p>
                I build production-grade software systems combining specialized expertise,
                rigorous engineering practices, and AI-augmented development for rapid,
                high-quality delivery.
              </p>
            </Reveal>

            <Reveal delay={120} className="caption-box caption-blue">
              <span className="caption-tag">Core strengths</span>
              <p>
                <b>
                  JavaScript, TypeScript, Node.js, React, Java, Python, SQL, and cloud-native
                  systems
                </b>{" "}
                with hands-on experience in high-impact product and platform teams.
              </p>
            </Reveal>

            <Reveal delay={180} className="caption-box caption-pink">
              <span className="caption-tag">Superpowers</span>
              <p>
                <b>
                  End-to-end delivery, API architecture, distributed systems, CI/CD automation,
                  production observability, and performance optimization.
                </b>
              </p>
            </Reveal>

            <Reveal delay={240} className="caption-box caption-green">
              <span className="caption-tag">Right now</span>
              <p>
                Current work emphasizes rapid iteration cycles, security-by-design, quality
                assurance automation, and engineering efficiency without compromising standards.
              </p>
            </Reveal>
          </Col>

          <Col lg={4} className="myAvtar">
            <Reveal variant="pop">
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.03}>
                <figure className="polaroid">
                  <span className="tape tape-left" />
                  <span className="tape tape-right" />
                  <img src={myImg} className="polaroid-img" alt="Shivam Sharma" />
                  <figcaption>that's me (on a good day) 😎</figcaption>
                </figure>
              </Tilt>
            </Reveal>
          </Col>
        </Row>

        <Reveal className="powerup-heading">
          <h3 className="section-subtitle">Pick a power-up</h3>
          <span className="handwritten">go on, flip them →</span>
        </Reveal>

        <div className="credibility-grid">
          {POWER_UPS.map((card, i) => (
            <Reveal key={card.title} delay={i * 90} variant="pop">
              <FlipCard {...card} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Container>
  );
}

export default Home2;
