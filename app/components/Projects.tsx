'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    title: 'Edificio Parque Central',
    location: 'Bogotá, 2023',
    theme: 'Residencial',
    imageColor: 'from-gray-900 to-gray-800',
    colSpan: 'md:col-span-2 row-span-2',
    height: 'h-[600px]',
    image: '/images/projects/project-1.jpg'
  },
  {
    title: 'Centro Metropolitano',
    location: 'Medellín, 2022',
    theme: 'Comercial',
    imageColor: 'from-blue-900 to-indigo-900',
    colSpan: 'md:col-span-1 row-span-1',
    height: 'h-[280px]',
    image: '/images/projects/project-2.jpg'
  },
  {
    title: 'Campus Innovación',
    location: 'Cali, 2023',
    theme: 'Institucional',
    imageColor: 'from-emerald-900 to-teal-900',
    colSpan: 'md:col-span-1 row-span-1',
    height: 'h-[280px]',
    image: '/images/projects/project-3.jpg'
  },
  {
    title: 'Valle Verde',
    location: 'Cartagena, 2024',
    theme: 'Urbanismo',
    imageColor: 'from-orange-900 to-amber-900',
    colSpan: 'md:col-span-2 row-span-1',
    height: 'h-[350px]',
    image: '/images/projects/project-4.jpg' 
  }
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="proyectos" ref={ref} className="py-20 md:py-40 px-4 md:px-6 bg-neutral-light">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12 md:mb-24 text-center md:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent uppercase font-bold tracking-[0.2em] text-sm mb-4 block">Portafolio</span>
          <h2 className="text-primary-dark text-4xl md:text-6xl lg:text-8xl font-black tracking-tight leading-none mb-6">
            Obras que <br className="hidden md:block" /> trascienden.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 auto-rows-[minmax(0,_auto)]">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`relative group rounded-3xl md:rounded-[2.5rem] overflow-hidden ${project.colSpan} active:scale-95 transition-transform duration-300 ${project.height}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Photorealistic Render / Image */}
              {/* @ts-ignore */}
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={(project as any).image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${project.imageColor} transform transition-transform duration-1000 group-hover:scale-110`}
                />
              )}
              
              {/* Overlay Gradient (Darkening for text readability) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-xs uppercase font-bold tracking-wider mb-4 inline-block opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                  {project.theme}
                </span>
                
                <h3 className="text-white text-3xl md:text-4xl font-bold mb-2 leading-tight">
                  {project.title}
                </h3>
                
                <div className="flex items-center gap-2 text-white/70 font-light text-lg">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {project.location}
                </div>
              </div>

              {/* View Button (Appears on Hover) */}
              <div className="absolute top-8 right-8 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform rotate-45 group-hover:rotate-0 scale-50 group-hover:scale-100 transition-all duration-500 delay-100 shadow-xl">
                <svg className="w-5 h-5 text-primary-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
