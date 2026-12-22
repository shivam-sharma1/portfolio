import React, { useEffect, useState } from "react";
import ThemeToggle from "./fx/ThemeToggle";
import { SECTION_IDS, scrollToSection, useScrollSpy } from "../utils/nav";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "moments", label: "Beyond work" },
  { id: "resume", label: "Résumé" },
  { id: "blogs", label: "Blog" },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => (event) => {
    event.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`nav${scrolled || open ? " is-solid" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#home" className="brand" onClick={go("home")} aria-label="Shivam Sharma, back to top">
          <span className="brand-mark">SS</span>
          <span className="brand-name">Shivam Sharma</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              className={`nav-link${active === id ? " is-active" : ""}`}
              aria-current={active === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#contact" onClick={go("contact")} className="btn btn-primary btn-sm nav-cta">
            Contact
          </a>
          <ThemeToggle />
          <button
            type="button"
            className={`nav-toggle${open ? " is-open" : ""}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={`nav-menu${open ? " is-open" : ""}`} aria-label="Mobile">
        <div className="wrap">
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              className={`nav-menu-link${active === id ? " is-active" : ""}`}
              tabIndex={open ? 0 : -1}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={go("contact")}
            className="btn btn-primary nav-menu-cta"
            tabIndex={open ? 0 : -1}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
