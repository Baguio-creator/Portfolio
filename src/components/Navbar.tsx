import { motion } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      //setIsDark(true); 
      // Actually let's default to light for Aero
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className={`glass-card rounded-2xl md:rounded-full px-6 py-2 flex items-center justify-between transition-all duration-500 ${
          isScrolled ? 'bg-white/60 dark:bg-slate-900/60 shadow-lg' : 'bg-white/30 dark:bg-slate-900/30'
        }`}>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-aero-blue rounded-lg glossy-gradient shadow-inner flex items-center justify-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1/2 bg-white/30" />
               <span className="text-white font-bold text-xs">RB</span>
            </div>
            <span className="font-display font-semibold text-lg tracking-tight text-slate-800 dark:text-white">
              Rance<span className="text-aero-blue">.</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-aero-blue dark:hover:text-blue-400 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-aero-blue transition-all group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded-full transition-colors text-slate-600 dark:text-slate-400 mr-2"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="https://github.com/Baguio-creator" target="_blank" rel="noreferrer" className="p-2 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded-full transition-colors text-slate-600 dark:text-slate-400">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/rance-andrei-baguio" target="_blank" rel="noreferrer" className="p-2 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 rounded-full transition-colors text-slate-600 dark:text-slate-400">
              <Linkedin size={18} />
            </a>
            <button className="aero-btn text-sm py-1.5 px-5 ml-2">
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass-card rounded-2xl p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-700 hover:text-aero-blue"
              >
                {link.name}
              </a>
            ))}
            <hr className="border-slate-200" />
            <div className="flex items-center gap-6">
               <a href="mailto:rance.baguio@gmail.com" className="text-slate-600"><Mail size={20} /></a>
               <a href="#" className="text-slate-600"><Github size={20} /></a>
               <a href="#" className="text-slate-600"><Linkedin size={20} /></a>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
