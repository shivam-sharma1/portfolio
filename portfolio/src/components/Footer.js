import React from "react";
import { FiArrowUp, FiGithub, FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import { scrollToSection } from "../utils/nav";

const SOCIALS = [
  { href: "https://github.com/shivam-sharma1", label: "GitHub", Icon: FiGithub },
  { href: "https://www.linkedin.com/in/shivam0sharma85/", label: "LinkedIn", Icon: FiLinkedin },
  { href: "https://twitter.com/ShivamS41798084", label: "Twitter", Icon: FiTwitter },
  { href: "https://www.instagram.com/wings._of_change", label: "Instagram", Icon: FiInstagram },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} Shivam Sharma · Software design and engineering
        </p>

        <ul className="footer-social">
          {SOCIALS.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon />
              </a>
            </li>
          ))}
        </ul>

        <button type="button" className="to-top" onClick={() => scrollToSection("home")}>
          Back to top <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
