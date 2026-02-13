'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    title: 'Obra Civil',
    description: 'Infraestructura sólida. Ejecución impecable desde los cimientos.',
    icon: '🏗️',
    color: 'from-orange-500/20 to-red-500/5'
  },
  {
    title: 'Arquitectura',
    description: 'Diseño visiónario que integra funcionalidad y estética pura.',
    icon: '📐',
    color: 'from-blue-500/20 to-cyan-500/5'
  },
  {
    title: 'Remodelaciones',
    description: 'Reinvención de espacios existentes con acabados premium.',
    icon: '✨',
    color: 'from-purple-500/20 to-pink-500/5'
  },
  {
    title: 'Domótica',
    description: 'Tecnología invisible para espacios inteligentes y conectados.',
    icon: '🤖',
    color: 'from-emerald-500/20 to-green-500/5'
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicios" ref={ref} className="py-20 md:py-32 px-4 md:px-6 relative bg-charcoal-deep overflow-hidden">
      {/* Background Soft Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="mb-12 md:mb-24 flex flex-col md:flex-row items-end justify-between gap-8"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="text-accent tracking-widest uppercase text-sm font-semibold mb-4 block">Capacidades</span>
            <h2 className="text-white text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight">
              Soluciones <br className="hidden md:block"/> Integrales.
            </h2>
          </div>
          <p className="text-neutral-soft/60 text-xl font-light max-w-md pb-2">
            Desde la concepción hasta la entrega final, orquestamos cada detalle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`relative group p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-gradient-to-br ${service.color} border border-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl hover:shadow-accent/5`}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">
                {service.title}
              </h3>
              
              <p className="text-neutral-soft/70 font-light leading-relaxed mb-8">
                {service.description}
              </p>

              <div className="absolute bottom-8 right-8 text-white/20 group-hover:text-accent transition-colors">
                <svg className="w-8 h-8 rotate-45 group-hover:rotate-0 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
