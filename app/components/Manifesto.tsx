'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Manifesto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="manifiesto" ref={ref} className="py-32 px-6 bg-neutral-light">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-primary-dark mb-12 leading-tight">
            No construimos obras.<br />
            Construimos progreso.
          </h2>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-2xl md:text-3xl text-primary-dark leading-relaxed font-light">
            Creemos que cada proyecto es una oportunidad para generar transformación.
            No solo en espacios, sino en las personas que los habitan y las comunidades
            que los experimentan.
          </p>

          <p className="text-xl md:text-2xl text-primary-dark/80 leading-relaxed font-light">
            Por eso, cada decisión técnica que tomamos, cada material que seleccionamos,
            cada proceso que diseñamos, lleva consigo un compromiso con el futuro.
          </p>

          <p className="text-xl md:text-2xl text-primary-dark/70 leading-relaxed font-light">
            Construimos con propósito. Con rigor. Con visión.
          </p>
        </motion.div>

        {/* Decorative Element */}
        <motion.div
          className="mt-20 h-px bg-accent w-32"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </section>
  );
}
