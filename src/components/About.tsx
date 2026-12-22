import { useEffect, useState, useRef } from 'react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export default function About() {
  const { ref, isVisible } = useReveal();

  const skills = [
    { category: 'Data & Analytics', items: ['Python', 'SQL/PLSQL', 'Data Analysis'], percent: 90 },
    { category: 'Backend', items: ['Java', 'PHP', 'Laravel'], percent: 85 },
    { category: 'Frontend', items: ['HTML/CSS', 'JavaScript', 'React'], percent: 80 },
    { category: 'Systèmes', items: ['Unix/Linux', 'C/C++', 'Gestion de Projet'], percent: 88 },
  ];

  const interests = [
    { name: 'Camping', emoji: '⛺' },
    { name: 'Voyages', emoji: '🌍' },
    { name: 'Gaming', emoji: '🎮' },
    { name: 'Innovation', emoji: '💡' },
  ];

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            À propos de <span className="shimmer-text">moi</span>
          </h2>
          <p className="text-gray-400 text-lg">Découvrez qui je suis et ce qui me passionne</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className={`relative group ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition-opacity duration-500" />
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-700 animate-pulse" />
            <img
              src={`${import.meta.env.BASE_URL}portfolio-photo.jpg`}
              alt="Profile"
              className="relative rounded-2xl shadow-2xl w-full group-hover:scale-[1.02] transition-transform duration-500"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-2 glow-border animate-float">
              <p className="text-cyan-400 font-bold text-sm">Data & SI</p>
            </div>
          </div>

          {/* Text */}
          <div className={`space-y-6 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">El Mahdi DIRCHAOUI</h3>
              <p className="text-cyan-400 font-semibold mb-4">Professionnel en informatique, spécialisé en data et systèmes d'information</p>
            </div>

            <p className="text-gray-300 leading-relaxed">
              Mon parcours a commencé au <span className="text-cyan-400 font-semibold">Maroc</span>, où j'ai suivi trois années d'études supérieures : un <span className="text-cyan-400 font-semibold">BTS en deux ans</span>, puis une <span className="text-cyan-400 font-semibold">licence professionnelle</span>. À l'issue de cette formation, j'ai travaillé pendant <span className="text-cyan-400 font-semibold">2 ans et demi dans l'industrie agroalimentaire</span>. Cette première expérience m'a apporté une connaissance concrète des environnements industriels, de leurs contraintes et de leurs enjeux opérationnels.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Je suis ensuite venu en <span className="text-cyan-400 font-semibold">France</span> pour reprendre mes études et me spécialiser en informatique. J'ai intégré un <span className="text-cyan-400 font-semibold">BUT Informatique à l'IUT de Bayonne et du Pays Basque</span>. Dès ma deuxième année, j'ai rejoint <span className="text-cyan-400 font-semibold">LAUAK</span> en alternance, où j'ai progressivement orienté mon activité vers la gestion des données et la Business Intelligence.
            </p>

            <p className="text-gray-300 leading-relaxed">
              J'ai poursuivi mon parcours en <span className="text-cyan-400 font-semibold">Master Consulting et Management des Systèmes d'Information (CMSI)</span>, toujours en alternance chez LAUAK. Ces expériences m'ont permis de développer mes compétences en <span className="text-cyan-400 font-semibold">Data Management, Business Intelligence, reporting, SQL et Power BI</span>, ainsi qu'en analyse des besoins métiers et en pilotage de la performance.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Aujourd'hui, je cumule <span className="text-cyan-400 font-semibold">3 ans d'expérience en informatique</span>, notamment dans des missions de Data Manager et de BI. Mon parcours associe ainsi une expérience de terrain dans l'industrie agroalimentaire à une expertise développée en informatique et en systèmes d'information.
            </p>

            <div className="pt-4">
              <h4 className="text-white font-semibold mb-3">Mon objectif professionnel</h4>
              <p className="text-gray-400">
                Je souhaite aujourd'hui mettre cette double compétence métier et informatique au service d'une entreprise dans le cadre d'un <span className="text-cyan-400 font-semibold">CDI</span>, sur des fonctions de Chef de projet SI, Data Analyst & BI ou Data Manager. Mon objectif est de contribuer à des projets concrets, de valoriser les données et d'accompagner l'amélioration des systèmes d'information et de la performance.
              </p>
            </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold text-white mb-6">Compétences Techniques</h3>
            <div className="space-y-5">
              {skills.map((skillGroup, i) => (
                <div
                  key={skillGroup.category}
                  className="glass glass-hover rounded-xl p-5 transition-all magnetic-hover"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-cyan-400 font-semibold">{skillGroup.category}</p>
                    <span className="text-cyan-400/70 text-sm font-mono">{skillGroup.percent}%</span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden mb-3">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full skill-bar"
                      style={{ width: `${skillGroup.percent}%`, animationDelay: `${0.5 + i * 0.2}s` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-sm bg-cyan-500/10 text-cyan-300 px-3 py-1.5 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/20 transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-bold text-white mb-6">Centres d'Intérêt</h3>
            <div className="grid grid-cols-2 gap-4">
              {interests.map((interest, i) => (
                <div
                  key={interest.name}
                  className="glass glass-hover rounded-xl p-6 text-center transition-all transform hover:scale-110 hover:-translate-y-2 cursor-default group"
                  style={{ animationDelay: `${0.6 + i * 0.1}s` }}
                >
                  <span className="text-3xl block mb-2 group-hover:animate-bounce">{interest.emoji}</span>
                  <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">{interest.name}</p>
                </div>
              ))}
            </div>

            {/* Extra animated card */}
            <div className="mt-6 glass rounded-xl p-6 glow-border rotating-border relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-white font-bold mb-2">Disponibilité</h4>
                <p className="text-gray-400 text-sm">Ouvert aux opportunités en Data & Management SI</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-emerald-400 text-sm font-semibold">Disponible maintenant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
