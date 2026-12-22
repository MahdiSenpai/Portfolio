import { useState, useEffect } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import { useLanguage, type Language } from '../context/LanguageContext';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section
      const sections = ['home', 'about', 'experience', 'education', 'projects', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveNav(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t('Accueil'), href: '#home', id: 'home' },
    { label: t('À propos'), href: '#about', id: 'about' },
    { label: t('Expériences'), href: '#experience', id: 'experience' },
    { label: t('Formation'), href: '#education', id: 'education' },
    { label: t('Projets'), href: '#projects', id: 'projects' },
    { label: t('Contact'), href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-xl shadow-lg shadow-cyan-500/5 border-b border-cyan-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a
            href="#home"
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hover:scale-105 transition-transform"
          >
            El mahdi
          </a>

          <nav className="hidden md:flex gap-1">
            {navItems.map(item => (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeNav === item.id
                    ? 'text-cyan-400'
                    : 'text-gray-400 hover:text-cyan-400'
                }`}
              >
                {activeNav === item.id && (
                  <span className="absolute inset-0 bg-cyan-500/10 rounded-lg animate-fade-in" />
                )}
                <span className="relative">{item.label}</span>
                {activeNav === item.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2 ml-3 shrink-0" aria-label="Sélection de la langue">
            <Languages size={17} className="text-cyan-400" />
            <span className="text-xs text-gray-400">Langue</span>
            <select aria-label="Choose language" value={language} onChange={e => setLanguage(e.target.value as Language)} className="bg-slate-900/80 border border-cyan-500/30 text-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:border-cyan-400">
              <option value="fr">🇫🇷 Français</option><option value="en">🇬🇧 English</option><option value="ja">🇯🇵 日本語</option><option value="it">🇮🇹 Italiano</option><option value="es">🇪🇸 Español</option>
            </select>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-cyan-400 transition-colors hover:scale-110"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="pb-4 space-y-1">
            <div className="px-4 py-2"><label className="block text-xs text-gray-400 mb-1">Choisir la langue</label><select aria-label="Choose language" value={language} onChange={e => setLanguage(e.target.value as Language)} className="w-full bg-slate-900 border border-cyan-500/30 text-gray-200 rounded-lg px-3 py-2"><option value="fr">🇫🇷 Français</option><option value="en">🇬🇧 English</option><option value="ja">🇯🇵 日本語</option><option value="it">🇮🇹 Italiano</option><option value="es">🇪🇸 Español</option></select></div>
            {navItems.map((item, i) => (
              <a
                key={item.id}
                href={item.href}
                className={`block px-4 py-3 rounded-lg transition-all ${
                  activeNav === item.id
                    ? 'text-cyan-400 bg-cyan-500/10'
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/5'
                }`}
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
