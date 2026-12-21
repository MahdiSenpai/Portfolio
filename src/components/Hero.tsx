import { ArrowRight, Download } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

function useTypingEffect(texts: string[], typingSpeed = 80, deletingSpeed = 40, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.slice(0, displayText.length + 1));
        if (displayText.length === currentText.length) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setDisplayText(currentText.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
}

function useCountUp(end: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration, start]);

  return count;
}

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  const typedText = useTypingEffect(
    ['Data Analyst', 'Chef de Projet', 'Data Owner', 'Consultant SI'],
    70, 35, 1800
  );

  const projectCount = useCountUp(15, 2000, statsVisible);
  const langCount = useCountUp(10, 2000, statsVisible);
  const itYearsCount = useCountUp(5, 2000, statsVisible);
  const agroStudyCount = useCountUp(3, 2000, statsVisible);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setStatsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative grid overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-[10%] w-20 h-20 border border-cyan-500/10 rotate-45 animate-[spin_20s_linear_infinite]" />
        <div className="absolute top-[40%] right-[8%] w-16 h-16 border border-blue-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
        <div className="absolute bottom-[30%] left-[15%] w-12 h-12 border border-cyan-500/10 rotate-12 animate-[spin_25s_linear_infinite]" />
        <div className="absolute top-[60%] right-[20%] w-24 h-24 border border-blue-500/5 rotate-45 animate-[spin_30s_linear_infinite_reverse]" />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-block mb-6">
            <span className="text-cyan-400 text-sm font-semibold tracking-[0.3em] uppercase px-4 py-2 border border-cyan-500/30 rounded-full bg-cyan-500/5 animate-pulse">
              Bienvenue sur mon portfolio
            </span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight">
            El Mahdi
            <span className="block shimmer-text mt-2">DIRCHAOUI</span>
          </h1>
        </div>

        <div
          className={`transform transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="h-10 flex items-center justify-center mb-4">
            <h3 className="text-xl sm:text-2xl text-gray-300 font-light">
              <span className="text-gray-400">Je suis </span>
              <span className="text-cyan-400 font-semibold">
                {typedText}
                <span className="animate-pulse text-cyan-300">|</span>
              </span>
            </h3>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Passionné par la <span className="text-cyan-400 font-semibold">donnée</span> et les
            <span className="text-cyan-400 font-semibold"> systèmes d'information</span> -- je transforme les données en leviers de décision stratégiques.
          </p>
        </div>

        {/* Animated stats */}
        <div
          className={`grid grid-cols-3 gap-4 max-w-md mx-auto transform transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="glass rounded-xl p-4 text-center hover:border-cyan-500/40 transition-all hover:scale-105">
            <p className="text-2xl font-bold shimmer-text">{projectCount}+</p>
            <p className="text-gray-500 text-xs mt-1">Projets</p>
          </div>
          <div className="glass rounded-xl p-4 text-center hover:border-cyan-500/40 transition-all hover:scale-105">
            <p className="text-2xl font-bold shimmer-text">{langCount}+</p>
            <p className="text-gray-500 text-xs mt-1">Langages informatiques</p>
          </div>
          <div className="glass rounded-xl p-4 text-center hover:border-cyan-500/40 transition-all hover:scale-105">
            <p className="text-2xl font-bold shimmer-text">{itYearsCount}+</p>
            <p className="text-gray-500 text-xs mt-1">Ans en informatique</p>
          </div>
          <div className="glass rounded-xl p-4 text-center hover:border-cyan-500/40 transition-all hover:scale-105">
            <p className="text-2xl font-bold shimmer-text">{agroStudyCount}+</p>
            <p className="text-gray-500 text-xs mt-1">Ans d'études en agroalimentaire</p>
          </div>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transform transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:scale-105 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative flex items-center gap-2">
              Voir mes projets
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <a
            href="CV_mahdi_alt.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-2 border-cyan-400/50 text-cyan-400 px-8 py-3.5 rounded-xl font-semibold hover:bg-cyan-400/10 hover:border-cyan-400 transition-all hover:scale-105"
          >
            <Download size={20} className="group-hover:animate-bounce" />
            Télécharger le CV
          </a>
        </div>

        {/* Social links */}
        <div
          className={`pt-12 transform transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex justify-center gap-4">
            {[
              {
                href: 'https://github.com/MahdiSenpai',
                path: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
              },
              {
                href: 'https://www.linkedin.com/in/el-mahdi-dirchaoui-b3082a157/',
                path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
              },
              {
                href: 'mailto:dirmehdi@gmail.com',
                path: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
              },
              {
                href: 'https://www.instagram.com/el_mahdi_nb/',
                path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z',
              },
            ].map((social, i) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 rounded-xl border border-cyan-500/20 bg-slate-900/50 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20"
                style={{ animationDelay: `${i * 100}ms` }}
                aria-label={social.href}
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-6 h-10 border-2 border-gray-600/50 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-cyan-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
