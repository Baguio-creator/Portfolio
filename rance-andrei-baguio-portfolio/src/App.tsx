/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-aero-blue selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-aero-blue z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <div className="space-y-4"> {/* Slight spacing between sections */}
          <About />
          <Skills />
          <Projects />
          <Contact />
        </div>
      </main>

      {/* Background decoration elements that move with scroll */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-blue-100/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] bg-green-100/20 rounded-full blur-[100px]" />
      </div>
    </div>
  );
}
