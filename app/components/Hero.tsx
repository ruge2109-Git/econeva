'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[90dvh] md:min-h-screen flex items-center justify-center overflow-hidden bg-primary-dark">
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Architectural detail"
          fill
          className="object-cover opacity-60 mix-blend-overlay scale-105 animate-pulse-slow"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-primary-dark" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 md:pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-5xl sm:text-7xl lg:text-[7rem] font-bold leading-[0.95] tracking-tighter text-white mb-6 md:mb-8 mix-blend-overlay">
                Future <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-soft to-gray-500">
                  Built Now.
                </span>
              </h1>
            </motion.div>

            <motion.p
              className="text-xl md:text-2xl text-neutral-soft/80 font-light max-w-2xl leading-relaxed mb-12 backdrop-blur-sm"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Transformamos la visión arquitectónica en realidad tangible. 
              Sin límites. Sin fricción. Solo progreso.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="#contacto"
                className="group relative px-8 py-4 bg-white text-primary-dark text-lg font-medium rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">Iniciar Proyecto</span>
                <div className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                <span className="absolute inset-0 z-10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Iniciar Proyecto
                </span>
              </Link>

              <Link
                href="#proyectos"
                className="px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white/5 hover:border-white/40 transition-all backdrop-blur-md"
              >
                Ver Portafolio
              </Link>
            </motion.div>
          </div>

          {/* Visual Element (Abstract/Modern) */}
          <div className="lg:col-span-4 hidden lg:block relative h-[600px]">
            <motion.div
              className="absolute inset-0 bg-accent rounded-[3rem] opacity-20 blur-3xl"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative h-full w-full rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group">
              <Image
                src="/images/hero/featured-project.jpg"
                alt="Econeva SAS Render"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8">
                <span className="px-3 py-1 bg-accent/20 border border-accent/30 text-accent text-xs uppercase tracking-wider font-bold rounded-full mb-4 inline-block backdrop-blur-md">
                  En Construcción
                </span>
                <h3 className="text-3xl font-bold text-white mb-1">Econeva SAS</h3>
                <p className="text-gray-300 font-light text-sm">El futuro de la arquitectura sostenible.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
