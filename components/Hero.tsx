
import React from 'react';
import { LanguageContent } from '../types';

interface HeroProps {
  name: string;
  content: LanguageContent;
}

const Hero: React.FC<HeroProps> = ({ name, content }) => {
  const nameParts = name.split(' ');
  const firstName = nameParts.length > 1 ? nameParts[1] : nameParts[0];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Природные градиенты на фоне */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-emerald-500/10 rounded-full blur-[160px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-teal-500/10 rounded-full blur-[160px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        
        {/* Фотография - Главный элемент */}
        <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2">
          <div className="relative group">
            {/* Декоративные круги за фото */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 rounded-[4rem] blur-2xl group-hover:blur-3xl transition-all duration-700"></div>
            
            <div className="relative w-72 h-96 md:w-80 md:h-[480px] glass frost-border rounded-[4rem] overflow-hidden p-3 transform hover:scale-[1.02] transition-transform duration-700 animate-[float_6s_ease-in-out_infinite]">
              <div className="w-full h-full rounded-[3.2rem] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&q=80&w=1000" 
                  alt={name} 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Вспомогательный элемент - Rafael Viandi Badge */}
            <div className="absolute -bottom-6 -left-6 glass frost-border px-6 py-4 rounded-3xl shadow-2xl bg-emerald-950/80 backdrop-blur-xl animate-[bounce_4s_ease-in-out_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-emerald-900/40">RV</div>
                <div>
                  <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Quality Meat</p>
                  <p className="text-sm font-bold text-white leading-none">Rafael Viandi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Текстовый контент */}
        <div className="w-full md:w-1/2 text-center md:text-left order-2 md:order-1">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 mb-8 text-xs font-bold tracking-widest uppercase glass frost-border rounded-full text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Murmanbek Karasartov • Full Stack & CEO</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] tracking-tight text-white">
            {content.ui.aiGreeting.includes('Привет') ? 'Привет, я' : content.ui.aiGreeting.includes('Салам') ? 'Салам, мен' : "Hi, I'm"} <br/>
            <span className="bg-gradient-to-r from-emerald-300 via-white to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              {firstName}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 font-light leading-relaxed max-w-xl">
            {content.role}. <span className="text-emerald-50/60">{content.about.split('.')[0]}.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-5">
            <a href="#projects" className="w-full sm:w-auto px-10 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-500 transition-all transform hover:-translate-y-1 shadow-[0_10px_30px_rgba(16,185,129,0.3)] text-center">
              {content.ui.viewProjects}
            </a>
            <a href="#contact" className="w-full sm:w-auto px-10 py-4 glass frost-border text-emerald-50 font-bold rounded-2xl hover:bg-white/5 transition-all transform hover:-translate-y-1 text-center">
              {content.ui.letsTalk}
            </a>
          </div>
        </div>
      </div>
      
      {/* Декоративные частицы */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
