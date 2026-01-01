
import React, { useState, useEffect } from 'react';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  ui: any;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, ui }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages: { code: Language; label: string }[] = [
    { code: 'ru', label: 'RU' },
    { code: 'ky', label: 'KY' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tighter text-indigo-400">
          MURMANBEK<span className="text-slate-100">.DEV</span>
        </a>
        
        <div className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-400">
          <a href="#about" className="hover:text-indigo-400 transition-colors">{ui.about}</a>
          <a href="#projects" className="hover:text-indigo-400 transition-colors">{ui.projects}</a>
          <a href="#skills" className="hover:text-indigo-400 transition-colors">{ui.skills}</a>
          <a href="#experience" className="hover:text-indigo-400 transition-colors">{ui.experience}</a>
          <a href="#education" className="hover:text-indigo-400 transition-colors">{ui.education}</a>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex glass rounded-full p-1 border-slate-700">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-3 py-1 rounded-full text-[10px] font-black transition-all ${
                  lang === l.code ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <a 
            href="#contact" 
            className="hidden sm:block px-6 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/20"
          >
            {ui.hireMe}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
