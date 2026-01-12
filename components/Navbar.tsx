
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 ${
        scrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.a 
          href="#"
          className="text-2xl font-bold tracking-tighter hover:opacity-70 transition-opacity"
        >
          P<span className="text-white/30">.</span>
        </motion.a>

        <div className={`hidden md:flex items-center gap-1 p-1 rounded-full border transition-all duration-500 ${
          scrolled ? 'bg-black/40 border-white/10 backdrop-blur-xl' : 'bg-transparent border-transparent'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-6 py-2 text-sm font-medium text-white/60 hover:text-white transition-colors relative group"
            >
              {link.name}
              <motion.span className="absolute bottom-1 left-6 right-6 h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
            </a>
          ))}
        </div>

        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="#contact"
          className="px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-neutral-200 transition-colors"
        >
          Let's talk
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
