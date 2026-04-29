import { useEffect } from 'react';
import { useReveal } from './hooks/useReveal';
import { useCursorGlow } from './hooks/useCursorGlow';
import { useScrollProgress } from './hooks/useScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  useReveal();
  useCursorGlow();
  const progRef = useScrollProgress();

  useEffect(() => {
    document.title = 'Jordan · Software Engineer';
  }, []);

  return (
    <>
      <div ref={progRef} className="scroll-progress" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
