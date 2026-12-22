import { useEffect, useRef, useState } from 'react';
import { BarChart3, Database, Workflow, Users, CheckCircle2 } from 'lucide-react';

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

const indicators = [
  {
    value: '≈ 70',
    label: 'Rapports Power BI',
    description: 'Rapports de pilotage maintenus et suivis',
    icon: BarChart3,
  },
  {
    value: '2+ ans',
    label: 'Expérience Data & BI',
    description: 'Expérience professionnelle dans la data et la Business Intelligence',
    icon: Database,
  },
  {
    value: '5 étapes',
    label: 'Cycle de vie BI',
    description: 'Du recueil du besoin à la mise en production',
    icon: Workflow,
  },
  {
    value: '4 outils',
    label: 'Environnement technique',
    description: 'Power BI, SQL, Talend et Excel',
    icon: Users,
  },
];

const projectSteps = [
  'Recueil du besoin',
  'Conception',
  'Intégration des données',
  'Tests et validation',
  'Mise en production',
];

export default function DataHighlights() {
  const { ref, isVisible } = useReveal();

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-14 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
          <p className="text-cyan-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Data & Business Intelligence
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Mon activité <span className="shimmer-text">en chiffres</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Quelques repères sur mon expérience, mes réalisations et ma façon de conduire un projet BI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {indicators.map((indicator, index) => {
            const Icon = indicator.icon;
            return (
              <div
                key={indicator.label}
                className={`glass glass-hover rounded-xl p-6 relative overflow-hidden group ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
                style={{ animationDelay: `${0.12 + index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5">
                    <Icon size={22} className="text-cyan-400" />
                  </div>
                  <p className="text-3xl sm:text-4xl font-bold text-white mb-2">{indicator.value}</p>
                  <h3 className="text-white font-semibold mb-2">{indicator.label}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{indicator.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`glass rounded-xl p-6 sm:p-8 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.55s' }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
            <div>
              <h3 className="text-xl font-bold text-white">Cycle de vie d’un projet BI</h3>
              <p className="text-gray-400 text-sm mt-1">Une démarche structurée, de l’expression du besoin à la livraison.</p>
            </div>
            <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1.5 w-fit">
              APPROCHE PROJET
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {projectSteps.map((step, index) => (
              <div key={step} className="flex lg:flex-col items-center lg:items-start gap-3 rounded-lg bg-slate-900/50 border border-white/5 p-4">
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex items-center lg:items-start lg:flex-col gap-2">
                  <span className="text-gray-200 text-sm font-medium">{step}</span>
                  {index === projectSteps.length - 1 && <CheckCircle2 size={15} className="text-emerald-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-gray-500 text-xs text-center mt-5">
          Indicateurs présentés à titre de synthèse professionnelle. Les données internes de l’entreprise ne sont pas affichées.
        </p>
      </div>
    </section>
  );
}
