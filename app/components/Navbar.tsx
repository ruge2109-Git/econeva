'use client';

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // New state for mobile menu
  const { scrollY } = useScroll();
  const [bgColor, setBgColor] = useState('transparent');

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 50) {
      setBgColor('rgba(10, 10, 10, 0.95)'); // primary-dark with opacity
    } else {
      setBgColor('transparent');
    }
  });

  const menuOverlayVariants = {
    closed: {
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        when: "afterChildren"
      }
    },
    open: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const menuItemVariants = {
    closed: { y: 40, opacity: 0 },
    open: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      }
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm transition-colors duration-300"
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: -100, opacity: 0 }
      }}
      animate={hidden && !menuOpen ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{
        backgroundColor: menuOpen ? 'transparent' : bgColor
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group z-[60]" onClick={() => setMenuOpen(false)}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white font-bold text-2xl tracking-tighter relative"
          >
            ECONEVA
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {['Manifiesto', 'Servicios', 'Proyectos', 'Experiencia'].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Link 
                href={`#${item.toLowerCase()}`}
                className="text-white/80 hover:text-accent transition-colors duration-300 text-sm tracking-wide font-medium relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              href="#contacto"
              className="px-6 py-2 border border-white/20 text-white rounded-full hover:bg-white hover:text-primary-dark transition-all duration-300 text-sm uppercase tracking-wide font-medium"
            >
              Contacto
            </Link>
          </motion.div>
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden z-[60] text-white p-2 focus:outline-none mix-blend-difference"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="relative w-8 h-8 flex flex-col items-center justify-center gap-1.5">
            <motion.span 
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="w-8 h-0.5 bg-white origin-center"
              transition={{ duration: 0.3 }}
            />
            <motion.span 
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-8 h-0.5 bg-white"
              transition={{ duration: 0.3 }}
            />
            <motion.span 
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-8 h-0.5 bg-white origin-center"
              transition={{ duration: 0.3 }}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center md:hidden h-[100dvh]"
            variants={menuOverlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Background Texture (Optional, reduced opacity) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50 contrast-150" />
            
            <div className="flex flex-col items-center gap-8 relative z-10 w-full px-6 text-center">
              {['Manifiesto', 'Servicios', 'Proyectos', 'Experiencia', 'Contacto'].map((item, i) => (
                <motion.div
                  key={item}
                  variants={menuItemVariants}
                  className="w-full"
                >
                  <Link 
                    href={`#${item.toLowerCase()}`}
                    className="block text-5xl font-light text-white hover:text-accent transition-colors duration-300 tracking-tighter py-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              variants={menuItemVariants}
              className="absolute bottom-12 text-white/30 text-xs tracking-[0.3em] uppercase"
            >
              Est. 2024 — Colombia
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
