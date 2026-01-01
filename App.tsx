
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import SkillRadar from './components/SkillRadar';
import AIChat from './components/AIChat';
import { DEFAULT_PORTFOLIO, SKILLS_DATA } from './constants';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ru');
  const content = DEFAULT_PORTFOLIO.languages[lang];
  const ui = content.ui;

  const galleryImages = [
    "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800", // Premium Meat (Rafael Viandi)
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800", // Fitness/Gym
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800", // IT/Code
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"  // Mountains/Nature
  ];

  return (
    <div className="min-h-screen relative bg-[#040d0a]">
      <Navbar lang={lang} setLang={setLang} ui={ui} />
      
      <main className="relative z-10">
        <Hero name={DEFAULT_PORTFOLIO.name} content={content} />

        {/* About Section */}
        <section id="about" className="py-32 px-6 max-w-7xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-emerald-100 to-emerald-500 bg-clip-text text-transparent">{ui.about}</h2>
              <p className="text-slate-400 leading-relaxed text-lg mb-10">{content.about}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div className="p-6 glass frost-border rounded-2xl">
                  <h4 className="text-3xl font-black text-emerald-400 mb-1">4+</h4>
                  <p className="text-[10px] text-emerald-700 uppercase tracking-[0.2em] font-black">{ui.yearsExp}</p>
                </div>
                <div className="p-6 glass frost-border rounded-2xl">
                  <h4 className="text-3xl font-black text-emerald-400 mb-1">13+</h4>
                  <p className="text-[10px] text-emerald-700 uppercase tracking-[0.2em] font-black">{lang === 'ru' ? 'Лет Спорта' : lang === 'ky' ? 'Жыл Спорт' : 'Years Fitness'}</p>
                </div>
                <div className="p-6 glass frost-border rounded-2xl col-span-2 sm:col-span-1">
                  <h4 className="text-3xl font-black text-emerald-400 mb-1">50+</h4>
                  <p className="text-[10px] text-emerald-700 uppercase tracking-[0.2em] font-black">{ui.projectsDelivered}</p>
                </div>
              </div>
            </div>
            <div className="relative order-1 md:order-2">
              <div className="aspect-[4/5] glass frost-border rounded-[3rem] overflow-hidden p-3 relative group">
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&q=80&w=1000" alt="Profile" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-emerald-900/10 mix-blend-overlay"></div>
                  <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-emerald-500/30"></div>
                  <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-emerald-500/30"></div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 p-8 glass frost-border rounded-3xl max-w-[220px] shadow-2xl bg-emerald-950/40">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">{ui.basedIn}</p>
                <p className="text-xl font-bold text-white">Bishkek, KG 🇰🇬</p>
                <div className="mt-3 flex items-center text-xs text-emerald-500">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
                  Active
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 relative">
          <div className="absolute inset-0 bg-emerald-950/10 backdrop-blur-3xl"></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <span className="text-emerald-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">{ui.workShowcase}</span>
              <h2 className="text-6xl font-black text-white">{ui.selectedProjects}</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {content.projects.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="text-emerald-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Visual Moments</span>
              <h2 className="text-5xl font-black text-white">Nature & Strength</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {galleryImages.map((img, i) => (
                <div key={i} className={`glass frost-border rounded-3xl overflow-hidden relative group ${i === 1 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                  <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">
                      {i === 0 ? 'Rafael Viandi' : i === 1 ? '13 Years of Strength' : i === 2 ? 'IT Programming' : 'Freedom'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-black mb-4 text-white">{ui.skillMatrix}</h2>
              <p className="text-slate-400 max-w-xl mx-auto">{ui.skillDesc}</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-16 items-center glass frost-border p-12 rounded-[3rem] bg-emerald-950/5">
              <SkillRadar skills={SKILLS_DATA} />
              <div className="space-y-8">
                {SKILLS_DATA.map(skill => (
                  <div key={skill.subject}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-slate-200 tracking-wide">{skill.subject}</span>
                      <span className="text-xs text-emerald-400 font-black">{Math.round((skill.A / skill.fullMark) * 100)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-emerald-900/20 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ width: `${(skill.A / skill.fullMark) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <div className="py-32 bg-emerald-950/5 relative" id="experience">
          <div className="max-w-5xl mx-auto px-6">
             <div className="grid md:grid-cols-2 gap-20">
                <div>
                  <h2 className="text-4xl font-black mb-16 text-white flex items-center">
                    <span className="mr-4 text-emerald-500">#</span> {ui.careerJourney}
                  </h2>
                  <div className="space-y-10 relative before:absolute before:left-[17px] before:top-4 before:bottom-4 before:w-[2px] before:bg-emerald-900/30">
                    {content.experience.map((exp, i) => (
                      <div key={i} className="relative pl-12 group">
                        <div className="absolute left-0 top-1 w-9 h-9 bg-emerald-950 border-2 border-emerald-900 rounded-xl flex items-center justify-center group-hover:border-emerald-500 transition-all z-10 rotate-45 group-hover:rotate-0 shadow-lg">
                          <div className="w-2.5 h-2.5 bg-emerald-800 group-hover:bg-emerald-500 rounded-full"></div>
                        </div>
                        <div className="glass frost-border p-6 rounded-2xl group-hover:bg-white/[0.03] transition-all">
                          <span className="text-emerald-400 font-black text-[10px] mb-2 block tracking-widest uppercase">{exp.period}</span>
                          <h3 className="text-xl font-bold mb-1 text-white">{exp.role}</h3>
                          <h4 className="text-slate-500 text-sm font-medium mb-4">{exp.company}</h4>
                          <p className="text-slate-400 text-xs leading-relaxed">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-4xl font-black mb-16 text-white flex items-center">
                    <span className="mr-4 text-emerald-500">@</span> {ui.education}
                  </h2>
                  <div className="space-y-8">
                    {content.education.map((edu, i) => (
                      <div key={i} className="glass p-8 rounded-3xl border-emerald-500/10 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                          <svg className="w-16 h-16 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                          </svg>
                        </div>
                        <span className="text-emerald-400 font-black text-[10px] mb-2 block tracking-widest uppercase">{edu.period}</span>
                        <h3 className="text-2xl font-bold mb-2 text-white">{edu.school}</h3>
                        <h4 className="text-md text-slate-300 font-medium mb-4">{edu.degree}</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">{edu.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Contact Section */}
        <section id="contact" className="py-40 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-emerald-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Get In Touch</span>
              <h2 className="text-6xl font-black text-white">{ui.readyToStart}</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <a href={`mailto:${DEFAULT_PORTFOLIO.contact.email}`} className="glass frost-border p-10 rounded-[3rem] text-center hover:bg-emerald-500/5 hover:-translate-y-2 transition-all group">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Gmail</h3>
                <p className="text-slate-400 text-sm mb-4">Official communication</p>
                <span className="text-emerald-400 text-xs font-black uppercase tracking-widest">Email Murmanbek</span>
              </a>

              <a href={DEFAULT_PORTFOLIO.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="glass frost-border p-10 rounded-[3rem] text-center hover:bg-emerald-500/10 hover:-translate-y-2 transition-all group">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.669c1.524.905 3.126 1.382 4.771 1.383 5.313 0 9.635-4.323 9.637-9.637.001-2.574-1.003-4.994-2.827-6.819-1.825-1.824-4.247-2.828-6.822-2.829-5.314 0-9.637 4.323-9.638 9.637-.001 1.705.447 3.37 1.296 4.821l-1.082 3.946 4.053-1.063z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">WhatsApp</h3>
                <p className="text-slate-400 text-sm mb-4">Fast networking</p>
                <span className="text-emerald-400 text-xs font-black uppercase tracking-widest">Connect Directly</span>
              </a>

              <a href={DEFAULT_PORTFOLIO.contact.telegram} target="_blank" rel="noopener noreferrer" className="glass frost-border p-10 rounded-[3rem] text-center hover:bg-emerald-500/10 hover:-translate-y-2 transition-all group">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.891 8.146l-1.703 8.026c-.128.574-.47.714-.948.444l-2.593-1.911-1.251 1.202c-.138.138-.255.255-.522.255l.185-2.641 4.807-4.344c.209-.186-.045-.289-.323-.104l-5.94 3.739-2.558-.799c-.556-.174-.567-.556.116-.822l9.998-3.854c.463-.17.868.106.729.808z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Telegram</h3>
                <p className="text-slate-400 text-sm mb-4">Secure messaging</p>
                <span className="text-emerald-400 text-xs font-black uppercase tracking-widest">Say Hello</span>
              </a>
            </div>

            <div className="mt-20 flex justify-center items-center gap-8">
               <a href={`https://instagram.com/${DEFAULT_PORTFOLIO.contact.instagram}`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-2 font-black uppercase text-[10px] tracking-widest">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.412.56.216.96.474 1.38.894.42.42.678.82.894 1.38.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.013 3.584-.07 4.85c-.054 1.17-.249 1.805-.413 2.227-.216.56-.474.96-.894 1.38-.42.42-.82.678-1.38.894-.422.164-1.057.36-2.227.413-1.266.057-1.646.07-4.85.07s-3.584-.013-4.85-.07c-1.17-.054-1.805-.249-2.227-.413-.56-.216-.96-.474-1.38-.894-.42-.42-.678-.82-.894-1.38-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.054-1.17.249-1.805.412-2.227.216-.56.474-.96.894-1.38.42-.42.82-.678 1.38-.894.422-.164 1.057-.36 2.227-.413 1.266-.057 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.277.057-2.148.261-2.91.558-.788.306-1.457.715-2.123 1.382-.667.666-1.076 1.335-1.382 2.123-.297.762-.501 1.633-.558 2.91-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.057 1.277.261 2.148.558 2.91.306.788.715 1.457 1.382 2.123.666.667 1.335 1.076 2.123 1.382.762.297 1.633.501 2.91.558 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.057 2.148-.261 2.91-.558.788-.306 1.457-.715 2.123-1.382.666-.667 1.335-1.076 2.123-1.382.762-.297 1.633-.501 2.91-.558 1.28-.058 1.688-.072 4.947-.072s3.667.014 4.947.072c1.277-.057 2.148-.261 2.91-.558.788-.306 1.457-.715 2.123-1.382.666-.667 1.335-1.076 2.123-1.382.762-.297 1.633-.501 2.91-.558 1.28-.058 1.688-.072 4.947-.072z"/></svg>
                Instagram
              </a>
              <div className="w-[1px] h-4 bg-emerald-900/30"></div>
              <a href={`https://github.com/${DEFAULT_PORTFOLIO.contact.github}`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 font-black uppercase text-[10px] tracking-widest">
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-emerald-900/20 text-center text-slate-600 text-xs font-bold tracking-[0.2em] uppercase relative z-10">
        &copy; 2024-2025 Murmanbek Karasartov • Built with Roots & Logic
      </footer>

      <AIChat portfolio={DEFAULT_PORTFOLIO} lang={lang} />
    </div>
  );
};

export default App;
