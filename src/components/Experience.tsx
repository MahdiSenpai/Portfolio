import { useEffect, useRef, useState } from 'react';
import { Briefcase, MapPin, CalendarDays } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

const experiences = [
  {
    role: 'Data Manager & Business Intelligence',
    company: 'LAUAK WIPRO',
    location: 'Hasparren, France',
    period: 'Avril 2024 – Aujourd’hui',
    type: 'Alternance',
    current: true,
    summary: 'Au sein du pôle Data du groupe, contribution au pilotage de la donnée et au développement de solutions décisionnelles destinées aux équipes métiers.',
    achievements: [
      'Référent Data et BI au sein du pôle Data du groupe LAUAK.',
      'Maintenance et évolution d’un portefeuille de près de 70 rapports de pilotage publiés sur Power BI Service.',
      'Conception et développement de nouveaux rapports Power BI, de l’analyse du besoin jusqu’à la mise en production.',
      'Recueil des besoins métiers et rédaction des cahiers des charges.',
      'Rédaction des spécifications fonctionnelles et techniques.',
      'Collecte, transformation et intégration des données opérationnelles avec Talend (ETL), en vue de leur alimentation dans les Data Warehouses et Data Marts.',
      'Réalisation des tests, validation des livrables avec les équipes métiers et déploiement des rapports.',
    ],
    tags: ['Power BI', 'Talend', 'SQL', 'Data Warehouse', 'Data Mart', 'Reporting', 'KPI'],
  },
  {
    role: 'Agent de production / Qualité',
    company: 'Conserverie Gilbert Baradda',
    location: 'Itxassou, France',
    period: 'Août 2021 – Août 2022',
    type: 'Expérience professionnelle',
    current: false,
    summary: 'Participation aux activités de production et au contrôle qualité dans un environnement agroalimentaire.',
    achievements: [
      'Collaboration quotidienne avec les équipes de production et de qualité.',
      'Suivi et contrôle du bon déroulement des différentes étapes de fabrication.',
      'Contrôle de la conformité des produits : aspect, poids, conditionnement et étiquetage.',
      'Application des règles d’hygiène et des procédures HACCP.',
      'Contribution à l’amélioration continue des processus de production.',
      'Respect des objectifs de qualité, de quantité et de délais.',
    ],
    tags: ['Qualité', 'Production', 'HACCP', 'Amélioration continue'],
  },
  {
    role: 'Superviseur de cantine',
    company: 'Royal Air Maroc',
    location: 'Casablanca, Maroc',
    period: 'Septembre 2018 – Août 2020',
    type: 'Expérience professionnelle',
    current: false,
    summary: 'Supervision des opérations quotidiennes, encadrement d’équipe et suivi de la qualité de service et des indicateurs de performance.',
    achievements: [
      'Management et supervision d’une équipe de 16 personnes.',
      'Vérification du respect des procédures internes et des standards qualité.',
      'Contrôle et validation des factures fournisseurs.',
      'Identification et suivi des anomalies et des écarts de facturation.',
      'Mise en place d’actions correctives pour traiter les anomalies.',
      'Suivi des indicateurs de qualité et de performance.',
    ],
    tags: ['Management', 'Coordination', 'Qualité', 'Suivi budgétaire', 'Indicateurs'],
  },
];

export default function Experience() {
  const { t } = useLanguage();
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {t('Mes')} <span className="shimmer-text">{t('Expériences professionnelles')}</span>
          </h2>
          <p className="text-gray-400 text-lg">
            {t('Un parcours entre data, systèmes d’information, industrie et management.')}
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute left-3 sm:left-5 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/40 to-transparent" />

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <article
                key={t(experience.company)}
                className={`relative pl-10 sm:pl-14 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.15 + index * 0.18}s` }}
              >
                <div className="absolute left-0 top-6 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-slate-900 border border-cyan-400/60 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                  <Briefcase size={17} className="text-cyan-400" />
                </div>

                <div className="glass glass-hover rounded-2xl p-5 sm:p-7 transition-all duration-300 hover:border-cyan-500/40">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          {t(experience.type)}
                        </span>
                        {experience.current && (
                          <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
                            {t('EN POSTE')}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">{t(experience.role)}</h3>
                      <p className="text-cyan-400 font-semibold text-lg mt-1">{experience.company}</p>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-gray-400 lg:items-end shrink-0">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={15} className="text-cyan-400" />
                        {t(experience.period)}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={15} className="text-cyan-400" />
                        {t(experience.location)}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-5">{t(experience.summary)}</p>

                  <div className="mb-5">
                    <h4 className="text-white font-semibold mb-3">{t('Missions et réalisations')}</h4>
                    <ul className="space-y-2.5">
                      {experience.achievements.map((achievement) => (
                        <li key={achievement} className="flex gap-3 text-sm sm:text-base text-gray-300 leading-relaxed">
                          <span className="text-cyan-400 mt-1 shrink-0">▹</span>
                          <span>{t(achievement)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {experience.tags.map((tag) => (
                      <span key={t(tag)} className="text-xs sm:text-sm bg-cyan-500/10 text-cyan-300 px-3 py-1.5 rounded-lg border border-cyan-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
