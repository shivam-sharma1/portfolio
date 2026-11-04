import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import Journey from "./Journey";
import Reveal from "../fx/Reveal";

function About() {
  return (
    <Container fluid className="about-section">
      <Container>
        <Row className="about-intro-row">
          <Col md={7} className="about-intro-col">
            <Reveal>
              <h2 className="project-heading about-title">
                Know Who <strong className="purple">I'M</strong>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <Aboutcard />
            </Reveal>
          </Col>
          <Col md={5} className="about-img">
            <Reveal variant="pop">
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.04}>
                <div className="about-art">
                  <span className="handwritten about-art-note">my natural habitat ↓</span>
                  <img
                    src={laptopImg}
                    alt="Illustration of a developer at a desk"
                    className="img-fluid"
                  />
                </div>
              </Tilt>
            </Reveal>
          </Col>
        </Row>

        <Journey />

        <Reveal>
          <h2 className="project-heading">
            Professional <strong className="purple">Skillset </strong>
          </h2>
        </Reveal>
        <Reveal variant="pop">
          <Techstack />
        </Reveal>

        <Reveal>
          <h2 className="project-heading">
            <strong className="purple">Tools</strong> I use
          </h2>
        </Reveal>
        <Reveal variant="pop">
          <Toolstack />
        </Reveal>

        <Reveal>
          <Github />
        </Reveal>
      </Container>
    </Container>
  );
}

export default About;
