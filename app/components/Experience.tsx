'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const concerns = [
  {
    problem: 'Incertidumbre',
    solution: 'Certeza',
    bg: 'bg-red-500/10 text-red-500',
    accent: 'bg-emerald-500/10 text-emerald-500'
  },
  {
    problem: 'Opacidad',
    solution: 'Transparencia',
    bg: 'bg-gray-500/10 text-gray-500',
    accent: 'bg-blue-500/10 text-blue-500'
  }
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experiencia" ref={ref} className="py-40 px-6 bg-pure-white relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2 animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-primary-dark mb-12">
              We Speak <br />
              <span className="text-accent italic">Trust.</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-primary-dark/60 font-light leading-relaxed mb-8">
              La construcción tradicional está rota. Nosotros reconstruimos la confianza.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-neutral-light/50 backdrop-blur-sm group hover:bg-neutral-light transition-colors">
                <div className="h-16 w-16 rounded-2xl bg-primary-dark text-white flex items-center justify-center text-2xl font-bold shadow-lg group-hover:bg-accent transition-colors">
                  1
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary-dark">Procesos Claros</h4>
                  <p className="text-primary-dark/60 font-light">Sin letras pequeñas ni sobrecostos ocultos.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-neutral-light/50 backdrop-blur-sm group hover:bg-neutral-light transition-colors">
                <div className="h-16 w-16 rounded-2xl bg-primary-dark text-white flex items-center justify-center text-2xl font-bold shadow-lg group-hover:bg-accent transition-colors">
                  2
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary-dark">Comunicación Constante</h4>
                  <p className="text-primary-dark/60 font-light">Reportes semanales y acceso directo al equipo.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual abstract representation */}
          <motion.div
            className="relative h-[600px] hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
             <div className="absolute inset-0 bg-gradient-to-br from-neutral-light to-white rounded-[3rem] shadow-2xl border border-white p-8 flex flex-col justify-between overflow-hidden">
                <div className="absolute -right-20 -top-20 w-96 h-96 bg-accent/20 rounded-full blur-[80px]" />
                
                <div className="relative z-10">
                  <span className="text-xs font-bold tracking-widest uppercase text-primary-dark/40 mb-2 block">Status Update</span>
                  <div className="h-2 w-24 bg-accent rounded-full mb-8" />
                  <h3 className="text-4xl font-bold text-primary-dark">
                    Proyecto <br/>En Tiempo.
                  </h3>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4 mt-auto">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-soft">
                      <span className="text-3xl font-bold text-primary-dark">100%</span>
                      <p className="text-sm text-primary-dark/60 mt-1">Transparencia</p>
                   </div>
                   <div className="bg-primary-dark p-6 rounded-2xl shadow-lg">
                      <span className="text-3xl font-bold text-white">0%</span>
                      <p className="text-sm text-white/60 mt-1">Sorpresas</p>
                   </div>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
