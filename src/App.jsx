import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import About from "./components/About";
import Skills from "./components/Skills";
import ApiPlayground from "./components/ApiPlayground";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SpotlightCursor from "./components/SpotlightCursor";
import DevTerminal from "./components/DevTerminal";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-amber-400 selection:text-black">
      <SpotlightCursor />

      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 origin-left z-50 shadow-[0_0_15px_rgba(245,158,11,0.8)]"
      />

      <Navbar />
      <main>
        <Profile />
        <About />
        <Skills />
        <ApiPlayground />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />

      <DevTerminal />
    </div>
  );
}
