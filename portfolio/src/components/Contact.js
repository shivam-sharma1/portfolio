import React from "react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import QueryForm from "./QueryForm";

const CHANNELS = [
  {
    Icon: FiMail,
    label: "Email",
    value: "shivam0sharma85@gmail.com",
    href: "mailto:shivam0sharma85@gmail.com",
  },
  {
    Icon: FiLinkedin,
    label: "LinkedIn",
    value: "shivam0sharma85",
    href: "https://www.linkedin.com/in/shivam0sharma85/",
  },
  {
    Icon: FiGithub,
    label: "GitHub",
    value: "shivam-sharma1",
    href: "https://github.com/shivam-sharma1",
  },
];

function Contact() {
  return (
    <div className="contact-grid">
      <div className="contact-info">
        <p>
          Share your scope, timeline and technical context. I'll review it and get back to you
          directly.
        </p>
        <ul className="channels">
          {CHANNELS.map(({ Icon, label, value, href }) => (
            <li key={label}>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                <span>
                  <small>{label}</small>
                  {value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="contact-form panel">
        <QueryForm />
      </div>
    </div>
  );
}

export default Contact;
