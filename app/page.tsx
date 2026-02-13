import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Pillars from './components/Pillars';
import Services from './components/Services';
import Experience from './components/Experience';
import Projects from './components/Projects';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-dark">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Manifesto />
      <Pillars />
      <Services />
      <Experience />
      <Projects />
      <CTA />
      <Footer />
    </main>
  );
}
