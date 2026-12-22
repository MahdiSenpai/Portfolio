import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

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
  const { t } = useLanguage();

  const skills = [
    { category: 'Data & Business Intelligence', items: ['Power BI', 'Tableaux de bord', 'Reporting', 'Analyse de données', 'KPI'] },
    { category: 'Bases de données', items: ['SQL', 'SQL Server', 'Requêtes SQL', 'Extraction et exploitation des données'] },
    { category: 'Outils Data', items: ['Talend', 'Excel', 'Intégration et transformation des données'] },
    { category: 'Systèmes d’information', items: ['Data Management', 'ERP', 'Gestion de la performance du SI', 'Qualité des données'] },
    { category: 'Gestion de projet', items: ['Méthodes Agile', 'Cycle en V', 'Scrum', 'Kanban', 'Planification et suivi de projet', 'Analyse des besoins', 'Coordination', 'Relation avec les métiers'] },
    { category: 'Développement', items: ['Python', 'Java', 'PHP', 'JavaScript', 'C/C++', 'HTML', 'CSS', 'Laravel', 'React', 'Unity', 'C#'] },
  ];

  const interests = [
    { name: 'Veille technologique', description: 'Suivi des tendances en informatique, cloud, cybersécurité et technologies émergentes.', emoji: '💻' },
    { name: 'Intelligence artificielle', description: "Intérêt pour les applications concrètes de l’IA et son intégration dans les systèmes d’information.", emoji: '🤖' },
    { name: 'Développement de jeux vidéo & Gaming', description: 'Création de jeux vidéo avec Unity, exploration du game design, de la programmation et des mécaniques interactives.', emoji: '🎮' },
    { name: 'Sport & développement personnel', description: 'Goût pour les défis, la discipline et le dépassement de soi.', emoji: '🏃' },
    { name: 'Voyages & découverte culturelle', description: 'Ouverture d’esprit, découverte de nouveaux environnements et adaptation à différentes cultures.', emoji: '🌍' },
  ];

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {t('À propos de')} <span className="shimmer-text">{t('moi')}</span>
          </h2>
          <p className="text-gray-400 text-lg">{t('Découvrez qui je suis et ce qui me passionne')}</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className={`relative group ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition-opacity duration-500" />
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-700 animate-pulse" />
            <img
              src="https://images.pexels.com/photos/9158773/pexels-photo-9158773.jpeg?cs=srgb&dl=pexels-mikhail-nilov-9158773.jpg&fm=jpg"
              alt="Personne assise à son bureau, photographiée de dos — photo provisoire de Mikhail Nilov sur Pexels"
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
              <p className="text-cyan-400 font-semibold mb-4">{t('Professionnel en informatique, spécialisé en data et systèmes d’information')}</p>
            </div>

            <p className="text-gray-300 leading-relaxed">{t('ABOUT_P1')}</p>

            <p className="text-gray-300 leading-relaxed">{t('ABOUT_P2')}</p>

            <p className="text-gray-300 leading-relaxed">{t('ABOUT_P3')}</p>

            <p className="text-gray-300 leading-relaxed">{t('ABOUT_P4')}</p>

            <div className="pt-4">
              <h4 className="text-white font-semibold mb-3">{t('Mon objectif professionnel')}</h4>
              <p className="text-gray-400">{t('ABOUT_GOAL')}</p>
            </div>
            </div>
          </div>

        {/* Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold text-white mb-6">{t('Compétences Techniques')}</h3>
            <div className="space-y-5">
              {skills.map((skillGroup, i) => (
                <div
                  key={t(skillGroup.category)}
                  className="glass glass-hover rounded-xl p-5 transition-all magnetic-hover"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <p className="text-cyan-400 font-semibold mb-3">{t(skillGroup.category)}</p>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={t(skill)}
                        className="text-sm bg-cyan-500/10 text-cyan-300 px-3 py-1.5 rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-cyan-500/20 transition-all cursor-default"
                      >
                        {t(skill)}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-bold text-white mb-6">{t("Centres d'Intérêt")}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interests.map((interest, i) => (
                <div
                  key={interest.name}
                  className="glass glass-hover rounded-xl p-5 text-center transition-all transform hover:scale-[1.03] hover:-translate-y-1 cursor-default group"
                  style={{ animationDelay: `${0.6 + i * 0.1}s` }}
                >
                  <span className="text-3xl block mb-2 group-hover:animate-bounce">{interest.emoji}</span>
                  <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">{t(interest.name)}</p>
                  <p className="text-gray-400 text-sm mt-2 leading-relaxed">{t(interest.description)}</p>
                </div>
              ))}
            </div>

            {/* Extra animated card */}
            <div className="mt-6 glass rounded-xl p-6 glow-border rotating-border relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-white font-bold mb-2">{t('Disponibilité')}</h4>
                <p className="text-gray-400 text-sm">{t('Ouvert aux opportunités en Data & Management SI')}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-emerald-400 text-sm font-semibold">{t('Disponible maintenant')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
