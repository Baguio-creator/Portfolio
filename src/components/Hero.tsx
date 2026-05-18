import { motion } from 'motion/react';
import { MousePointer2, Sparkles, Download } from 'lucide-react';
import { useEffect, useState } from 'react';

const titles = [
  "Frontend Developer",
  "Content Creator",
  "Creative Technologist",
  "Problem Solver"
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"
        />
      </div>

      {/* Bubbles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110%", x: Math.random() * 100 + "%" }}
          animate={{ y: "-10%" }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute w-8 h-8 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm z-0 pointer-events-none"
          style={{ width: Math.random() * 40 + 20, height: Math.random() * 40 + 20 }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-aero-blue/20 text-aero-blue text-sm font-medium mb-8"
        >
          <Sparkles size={14} />
          Available for Internships & Projects
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-5xl md:text-8xl text-slate-800 mb-6 tracking-tight leading-none"
        >
          Hi, I am <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-aero-blue to-green-500">
            Rance Andrei
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xl md:text-3xl font-display font-light text-slate-600 mb-12 h-8"
        >
          {displayText}
          <span className="animate-pulse ml-1 text-aero-blue">|</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="aero-btn flex items-center gap-2 group text-lg px-8 py-4">
            View Projects
            <MousePointer2 size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          <button className="flex items-center gap-2 px-8 py-4 rounded-full border border-slate-200 glass-card hover:bg-white/60 transition-all font-medium text-slate-700">
            Download Resume
            <Download size={20} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 rounded-full bg-slate-300"
          />
        </motion.div>
      </div>
    </section>
  );
}
