'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white border-t border-neutral-soft/10">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-tight mb-6 block">
              ECONEVA
            </Link>
            <p className="text-neutral-soft/60 font-light max-w-sm leading-relaxed">
              Construimos progreso a través de arquitectura responsable, 
              innovación técnica y compromiso humano.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase text-accent mb-6">
              Compañía
            </h4>
            <ul className="space-y-4">
              {['Nosotros', 'Servicios', 'Proyectos', 'Manifiesto'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase()}`}
                    className="text-neutral-soft/80 hover:text-white transition-colors duration-300 font-light"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase text-accent mb-6">
              Contacto
            </h4>
            <ul className="space-y-4 text-neutral-soft/80 font-light">
              <li>Carrera 45 # 123 - 45</li>
              <li>Bogotá, Colombia</li>
              <li className="pt-2">contacto@econeva.com</li>
              <li>+57 300 123 4567</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-soft/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-soft/40 text-sm font-light">
            © {currentYear} ECONEVA. Todos los derechos reservados.
          </p>
          
          <div className="flex gap-6">
            <Link href="#" className="text-neutral-soft/40 hover:text-white transition-colors duration-300 text-sm">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-neutral-soft/40 hover:text-white transition-colors duration-300 text-sm">
              Términos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
