import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import DataHighlights from './components/DataHighlights';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / scrollHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />

      {/* Animated gradient orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="orb-1 absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="orb-2 absolute top-2/3 -right-32 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="orb-3 absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-sky-500/8 rounded-full blur-[100px]" />
        <div className="orb-1 absolute top-[80%] left-[60%] w-[350px] h-[350px] bg-teal-500/6 rounded-full blur-[100px]" style={{ animationDelay: '-5s' }} />
        <div className="orb-2 absolute top-[10%] right-[40%] w-[300px] h-[300px] bg-blue-400/6 rounded-full blur-[80px]" style={{ animationDelay: '-10s' }} />
      </div>

      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 z-50 gradient-shift"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Header />
        <main>
          <section id="home"><Hero /></section>
          <section id="about"><About /></section>
          <section id="experience"><Experience /></section>
          <section id="education"><Education /></section>
          <section id="data-highlights"><DataHighlights /></section>
          <section id="projects"><Projects /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
