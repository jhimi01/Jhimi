import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import CustomCursor from "./components/CustomCursor";
import MenuOverlay from "./components/MenuOverlay";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import ExperienceEducation from "./components/ExperienceEducation";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <CustomCursor />
      <div className="app-container app-glass">
        {!introFinished && <Intro onComplete={() => setIntroFinished(true)} />}
        <main>
          <Hero
            runAnimation={introFinished}
            onOpenMenu={() => setIsMenuOpen(true)}
          />
          <About />
          <Services />
          <ExperienceEducation />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

export default App;
