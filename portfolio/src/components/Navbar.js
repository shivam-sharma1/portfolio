import React, { useEffect, useState } from "react";
import { ImBlog } from "react-icons/im";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { RiUserSettingsLine } from "react-icons/ri";
import { CgFileDocument } from "react-icons/cg";
import { FiCamera } from "react-icons/fi";
import ThemeToggle from "./fx/ThemeToggle";
import { SECTION_IDS, scrollToSection, useScrollSpy } from "../utils/nav";

const LINKS = [
  { id: "home", label: "Home", Icon: AiOutlineHome },
  { id: "about", label: "About", Icon: AiOutlineUser },
  { id: "moments", label: "Moments", Icon: FiCamera, desktopOnly: true },
  { id: "expertise", label: "Expertise", Icon: RiUserSettingsLine },
  { id: "resume", label: "Resume", Icon: CgFileDocument },
  { id: "blogs", label: "Blogs", Icon: ImBlog },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  // The mobile bar has no Moments tab, so that section highlights About.
  const mobileActive = active === "moments" ? "about" : active;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => (event) => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <>
      <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
        <a href="#home" className="brand" aria-label="Shivam Sharma, back to top" onClick={go("home")}>
          <span className="brand-mark">SS</span>
          <span className="brand-text">Shivam Sharma</span>
        </a>

        <nav className="topbar-links" aria-label="Primary">
          {LINKS.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              className={`topbar-link${active === id ? " is-active" : ""}`}
              aria-current={active === id ? "true" : undefined}
            >
              <Icon /> {label}
            </a>
          ))}
        </nav>

        <ThemeToggle />
      </header>

      <nav className="bottom-nav" aria-label="Primary mobile">
        {LINKS.filter((link) => !link.desktopOnly).map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={go(id)}
            className={`bottom-link${mobileActive === id ? " is-active" : ""}`}
            aria-current={mobileActive === id ? "true" : undefined}
          >
            <Icon />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

export default NavBar;
