import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export default function Education() {
  const { t } = useLanguage();
  const { ref, isVisible } = useReveal();

  const education = [
    {
      degree: 'Baccalauréat Sciences Physiques',
      school: 'Lycée Azhar',
      location: 'Casablanca, Maroc',
      color: 'from-blue-500 to-cyan-500',
      year: '2013',
    },
    {
      degree: 'Diplôme de Technicien Supérieur',
      school: 'Complexe De Formation Agroalimentaire',
      specialty: 'Science et Technologie des Aliments',
      location: 'Casablanca, Maroc',
      color: 'from-cyan-500 to-teal-500',
      year: '2015',
    },
    {
      degree: 'Licence Professionnelle',
      school: 'Faculté des Sciences et Techniques',
      specialty: "Techniques d'Analyses et Management de la Qualité Totale",
      location: 'Mohammadia, Maroc',
      color: 'from-teal-500 to-emerald-500',
      year: '2018',
    },
    {
      degree: 'BUT Informatique',
      school: 'IUT de Bayonne et du Pays Basque',
      location: 'Anglet, France',
      color: 'from-emerald-500 to-green-500',
      year: '2022 – 2025',
    },
    {
      degree: 'Masters spécialisés',
      school: 'École universitaire de management Montpellier',
      specialty: "Consulting et Management des Systèmes d'Information",
      location: 'Montpellier, France',
      color: 'from-green-500 to-blue-500',
      current: true,
      year: '2025 – 2027',
    },
    {
      degree: 'Master de recherche',
      school: 'Université de Montpellier',
      specialty: 'Recherche et Études en Management',
      location: 'Montpellier, France',
      color: 'from-blue-500 to-cyan-500',
      current: true,
      year: '2026 – 2027',
    },
  ];

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {t('Ma')} <span className="shimmer-text">{t('Formation')}</span>
          </h2>
          <p className="text-gray-400 text-lg">{t('Mon parcours académique')}</p>
        </div>

        <div className="relative">
          {/* Timeline line with animated gradient */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full hidden md:block overflow-hidden rounded-full">
            <div
              className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-500 to-emerald-500"
              style={{
                transform: isVisible ? 'scaleY(1)' : 'scaleY(0)',
                transformOrigin: 'top',
                transition: 'transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`${
                  isVisible ? (index % 2 === 0 ? 'animate-slide-in-right' : 'animate-slide-in-left') : 'opacity-0'
                }`}
                style={{ animationDelay: `${0.2 + index * 0.15}s` }}
              >
                <div
                  className={`flex ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
                  } items-center gap-8`}
                >
                  {/* Timeline dot with pulse */}
                  <div className="hidden md:flex items-center justify-center relative flex-shrink-0">
                    <div
                      className={`w-14 h-14 rounded-full bg-gradient-to-r ${edu.color} flex items-center justify-center shadow-lg shadow-cyan-500/20 z-10`}
                      style={{
                        transform: isVisible ? 'scale(1)' : 'scale(0)',
                        transition: `transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + index * 0.15}s`,
                      }}
                    >
                      <div className="w-7 h-7 bg-slate-900 rounded-full" />
                    </div>
                    {edu.current && (
                      <div className={`absolute w-14 h-14 rounded-full bg-gradient-to-r ${edu.color} animate-ping opacity-30`} />
                    )}
                  </div>

                  {/* Content card */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="glass glass-hover rounded-xl p-6 transition-all group hover:scale-[1.02] tilt-hover relative overflow-hidden">
                      {/* Animated border glow on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-xl`} />

                      <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                        <div className={`h-1 w-8 bg-gradient-to-r ${edu.color} rounded-full`} />
                        <span className="text-gray-500 text-xs font-mono">{edu.year}</span>
                        {edu.current && (
                          <span className="text-xs font-bold text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-500/30 pulse-glow">
                            {t('EN COURS')}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors" >{t(edu.degree)}</h3>
                      <p className="text-cyan-400 font-semibold text-lg">{t(edu.school)}</p>
                      {edu.specialty && <p className="text-gray-400 text-sm mt-1">{t(edu.specialty)}</p>}
                      <p className="text-gray-500 text-sm mt-2">{t(edu.location)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary card */}
        <div className={`mt-16 glass rounded-xl p-8 glow-border ${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
          <h3 className="text-xl font-bold text-white mb-4">{t('Résumé du Parcours')}</h3>
          <p className="text-gray-300 leading-relaxed">
            {t('Mon parcours diversifié m\'a permis de développer une vision holistique combinant expertise technique en informatique, compétences en management et compréhension métier. De mes débuts en sciences physiques à ma spécialisation en informatique et management des systèmes d\'information, j\'ai acquis une polyvalence rare et une capacité d\'adaptation exceptionnelle aux environnements dynamiques.')}
          </p>
        </div>
      </div>
    </section>
  );
}
