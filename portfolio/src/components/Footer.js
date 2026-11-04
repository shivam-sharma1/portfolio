import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub, AiOutlineTwitter, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { fireConfetti } from "../utils/fx";

const SOCIALS = [
  { href: "https://github.com/shivam-sharma1", label: "GitHub", Icon: AiFillGithub },
  { href: "https://twitter.com/ShivamS41798084", label: "Twitter", Icon: AiOutlineTwitter },
  { href: "https://www.linkedin.com/in/shivam0sharma85/", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://www.instagram.com/wings._of_change", label: "Instagram", Icon: AiFillInstagram },
];

function Footer() {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    fireConfetti(40);
  };

  return (
    <footer className="footer">
      <svg className="footer-wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 L0 18 Q 25 0 50 18 T 100 18 T 150 18 T 200 18 T 250 18 T 300 18 T 350 18 T 400 18 T 450 18 T 500 18 T 550 18 T 600 18 T 650 18 T 700 18 T 750 18 T 800 18 T 850 18 T 900 18 T 950 18 T 1000 18 T 1050 18 T 1100 18 T 1150 18 T 1200 18 L1200 40 Z" />
      </svg>

      <Container>
        <div className="footer-end">
          <p className="footer-end-title">Thanks for scrolling!</p>
          <p className="handwritten">The sequel starts with a hello 👋</p>
        </div>

        <Row className="align-items-center">
          <Col md="4" className="footer-copywright">
            <h3>Shivam Sharma</h3>
          </Col>
          <Col md="4" className="footer-copywright">
            <h3>Software Design and Engineering</h3>
          </Col>
          <Col md="4" className="footer-body">
            <ul className="footer-icons">
              {SOCIALS.map(({ href, label, Icon }) => (
                <li className="social-icons" key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </Row>

        <div className="footer-bottom">
          <span>Made with ☕ + 🤖 + a questionable amount of CSS</span>
          <button type="button" className="to-top" onClick={backToTop}>
            Back to top <span aria-hidden="true">🚀</span>
          </button>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
