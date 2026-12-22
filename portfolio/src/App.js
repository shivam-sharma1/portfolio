import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Journey from "./components/About/Journey";
import Expertise from "./components/Services/Services";
import Moments from "./components/Moments/Moments";
import Resume from "./components/Resume/ResumeNew";
import Blogs from "./components/Blogs/Blogs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/fx/ScrollProgress";
import LazySection from "./components/fx/LazySection";
import { scrollToSection } from "./utils/nav";
import "./style.css";

// Old tab URLs (#/about etc.) still land on the matching section.
const LEGACY_HASHES = {
  "/about": "about",
  "/expertise": "expertise",
  "/services": "expertise",
  "/project": "expertise",
  "/resume": "resume",
  "/blogs": "blogs",
};

function App() {
  useEffect(() => {
    const target = LEGACY_HASHES[window.location.hash.slice(1)];
    if (target) window.setTimeout(() => scrollToSection(target), 150);
  }, []);

  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>

        <Section
          id="about"
          index="01"
          label="About"
          title="Specialist engineering, without the agency overhead"
          lede="A senior engineer working directly with you: fast delivery, production-grade quality, fair pricing."
        >
          <About />
        </Section>

        <Section
          id="experience"
          index="02"
          label="Experience"
          title="Where I've worked"
          lede="From university to production systems at BMW Techworks, in the order it happened."
          alt
        >
          <Journey />
        </Section>

        <Section
          id="expertise"
          index="03"
          label="Expertise"
          title="What I can build for you"
          lede="Direct engagement with a specialist: rapid delivery, a modern stack, and competitive cost."
        >
          <Expertise />
        </Section>

        <Section
          id="moments"
          index="04"
          label="Beyond work"
          title="Away from the keyboard"
          lede="A few moments from outside the editor."
          alt
        >
          <Moments />
        </Section>

        <Section
          id="resume"
          index="05"
          label="Résumé"
          title="Professional background"
          lede="A consolidated view of experience, technical background and delivery-focused work."
        >
          <LazySection minHeight={640}>
            <Resume />
          </LazySection>
        </Section>

        <Section
          id="blogs"
          index="06"
          label="Writing"
          title="Notes and articles"
          lede="Thoughts on science, technology and more."
          alt
        >
          <LazySection minHeight={480}>
            <Blogs />
          </LazySection>
        </Section>

        <Section
          id="contact"
          index="07"
          label="Contact"
          title="Let's discuss your project"
        >
          <Contact />
        </Section>
      </main>

      <Footer />
    </>
  );
}

export default App;
