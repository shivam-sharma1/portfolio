import React, { useState, useEffect } from "react";
import Preloader from "./components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Moments from "./components/Moments/Moments";
import Blogs from "./components/Blogs/Blogs";
import Footer from "./components/Footer";
import Resume from "./components/Resume/ResumeNew";
import Expertise from "./components/Services/Services";
import FloatingInquiry from "./components/FloatingInquiry";
import Doodles from "./components/fx/Doodles";
import FxLayer from "./components/fx/FxLayer";
import ScrollProgress from "./components/fx/ScrollProgress";
import Chapter from "./components/fx/Chapter";
import LazySection from "./components/fx/LazySection";
import { scrollToSection } from "./utils/nav";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import "./App.css";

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
  const [load, updateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateLoad(false);
      const target = LEGACY_HASHES[window.location.hash.slice(1)];
      if (target) window.setTimeout(() => scrollToSection(target), 100);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader load={load} />
      <div className="App" id={load ? "no-scroll" : "scroll"}>
        <Doodles />
        <ScrollProgress />
        <Navbar />

        <main>
          <section id="home">
            <Home />
          </section>

          <section id="about">
            <Chapter num="01" label="About me" emoji="🧑‍💻" />
            <About />
          </section>

          <section id="moments">
            <Chapter num="02" label="Moments" emoji="📸" />
            <Moments />
          </section>

          <section id="expertise">
            <Chapter num="03" label="Expertise" emoji="🛠️" />
            <Expertise />
          </section>

          <section id="resume">
            <Chapter num="04" label="Resume" emoji="📄" />
            <LazySection minHeight={700}>
              <Resume />
            </LazySection>
          </section>

          <section id="blogs">
            <Chapter num="05" label="Blogs" emoji="✍️" />
            <LazySection minHeight={600}>
              <Blogs />
            </LazySection>
          </section>
        </main>

        <FloatingInquiry />
        <Footer />
        <FxLayer />
      </div>
    </>
  );
}

export default App;
