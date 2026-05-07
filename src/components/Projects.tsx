import { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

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

export default function Projects() {
  const { ref, isVisible } = useReveal();
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Gestion de Projet',
      category: 'management',
      description: 'Système de gestion de projet avec planification et suivi des tâches en équipe',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Project Management', 'Agile', 'Scrum'],
    },
    {
      id: 2,
      title: 'SoundSparks',
      category: 'fullstack',
      description: 'Application audio interactive explorant le rapport entre son et visualisations graphiques',
      image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Web Audio API', 'JavaScript', 'Canvas'],
    },
    {
      id: 3,
      title: 'Système de Graphes',
      category: 'algorithms',
      description: 'Implémentation complète de structures de graphes avec algorithmes de parcours',
      image: 'https://images.pexels.com/photos/3808517/pexels-photo-3808517.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Java', 'Algorithmes', 'Structures de données'],
    },
    {
      id: 4,
      title: 'Lecteur Diaporama',
      category: 'frontend',
      description: 'Application de présentation avec transitions et animations fluides',
      image: 'https://images.pexels.com/photos/3861970/pexels-photo-3861970.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['JavaScript', 'CSS Animations', 'DOM API'],
    },
    {
      id: 5,
      title: 'Interface Pantalia',
      category: 'fullstack',
      description: 'Interface utilisateur interactive pour système de gestion intégré',
      image: 'https://images.pexels.com/photos/3484060/pexels-photo-3484060.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['PHP', 'HTML/CSS', 'MySQL'],
    },
    {
      id: 6,
      title: 'La Bonne Pièce',
      category: 'ecommerce',
      description: 'Plateforme e-commerce complète pour pièces automobiles avec recherche avancée',
      image: 'https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Laravel', 'SQL', 'Bootstrap'],
    },
  ];

  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'management', label: 'Gestion' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'algorithms', label: 'Algorithmes' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'ecommerce', label: 'E-commerce' },
  ];

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-12 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Mes <span className="shimmer-text">Projets</span>
          </h2>
          <p className="text-gray-400 text-lg">Découvrez les projets sur lesquels j'ai travaillé</p>
        </div>

        {/* Filters with animated underline */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all relative overflow-hidden ${
                activeFilter === cat.id
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/30 scale-105'
                  : 'glass text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:scale-105'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              className={`group ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-full glass rounded-xl overflow-hidden transition-all duration-500 hover:border-cyan-500/40 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10 tilt-hover">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transition-opacity duration-500"
                    style={{ opacity: hoveredId === project.id ? 1 : 0 }}
                  />
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map(tech => (
                      <span
                        key={tech}
                        className="text-xs bg-cyan-500/10 text-cyan-300 px-2 py-1 rounded-md border border-cyan-500/20 group-hover:border-cyan-500/40 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-white/5">
                    <a
                      href="#"
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-2.5 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all text-sm hover:scale-105"
                    >
                      <ExternalLink size={16} />
                      Voir
                    </a>
                    <a
                      href="https://github.com/MahdiSenpai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 border border-cyan-500/30 text-cyan-400 py-2.5 rounded-lg font-semibold hover:border-cyan-500/60 hover:bg-cyan-500/10 transition-all text-sm hover:scale-105"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats with count-up */}
        <div className="grid grid-cols-3 gap-4 mt-16">
          {[
            { number: '6+', label: 'Projets complétés', icon: '🚀' },
            { number: '9+', label: 'Langages maîtrisés', icon: '💻' },
            { number: '4+', label: "Années d'études", icon: '📚' },
          ].map((stat, i) => (
            <div
              key={i}
              className={`text-center glass glass-hover rounded-xl p-6 transition-all hover:scale-105 magnetic-hover ${isVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${1 + i * 0.15}s` }}
            >
              <span className="text-2xl block mb-2">{stat.icon}</span>
              <p className="text-3xl font-bold shimmer-text">{stat.number}</p>
              <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
