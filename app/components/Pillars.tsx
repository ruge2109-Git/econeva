'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const pillars = [
  {
    title: 'CLARIDAD RADICAL',
    description: 'Eliminamos la jerga técnica innecesaria. Entregables transparentes y procesos cristalinos desde el día cero.',
  },
  {
    title: 'SOCIOS, NO PROVEEDORES',
    description: 'Nos involucramos en el éxito comercial y funcional de tu proyecto. Tu retorno de inversión es nuestra métrica.',
  },
  {
    title: 'PRECISIÓN QUIRÚRGICA',
    description: 'Estándares de ejecución milimétricos. La calidad no es un valor agregado, es el punto de partida no negociable.',
  }
];

export default function Pillars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" ref={ref} className="py-20 md:py-32 px-4 md:px-6 bg-pure-white overflow-hidden relative">
      {/* Decorative Blob */}
      <div className="absolute -left-[300px] top-1/2 w-[600px] h-[600px] bg-neutral-soft/40 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Header Typography */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-[10rem] leading-[0.85] font-black tracking-tighter text-neutral-soft mb-8 select-none break-words">
              HOW<br/>WE<br/>WORK
            </h2>
            <p className="text-2xl md:text-3xl text-primary-dark font-light leading-relaxed max-w-md ml-2 border-l-4 border-accent pl-6">
              Redefiniendo el estándar de la construcción en Colombia.
            </p>
          </motion.div>

          {/* Cards Stack */}
          <div className="space-y-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                className="group relative p-6 md:p-10 bg-white rounded-[2rem] border border-neutral-soft shadow-lg hover:shadow-2xl hover:border-accent/30 transition-all duration-500 hover:-translate-x-4"
                initial={{ opacity: 0, x: 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-6xl font-bold text-accent">0{index + 1}</span>
                </div>
                
                <h3 className="text-xl font-bold tracking-widest text-primary-dark mb-4 group-hover:text-accent transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-lg text-primary-dark/60 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
