
import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, HardHat, Building2, Zap, LayoutDashboard, Lock, User, ChevronRight } from 'lucide-react';

interface WelcomeScreenProps {
  onLogin: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#003B5C] flex items-center justify-center overflow-hidden font-sans">
      {/* Background Decorations - Subtle & Optimized */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-[-5%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] border-[1px] border-white/30 rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-15%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] border-[1px] border-white/20 rounded-full"></div>
        <div className="absolute inset-0 opacity-5">
           <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
      </div>

      <div className="relative w-full max-w-6xl px-4 md:px-8 flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-12 lg:gap-16 animate-in fade-in zoom-in-95 duration-700 overflow-y-auto max-h-screen py-6 no-scrollbar">
        
        {/* Left Side: Branding - Squeezed for Mobile */}
        <div className="w-full lg:flex-1 text-center lg:text-left space-y-4 md:space-y-6">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 shadow-xl mx-auto lg:mx-0">
            <div className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
               <svg viewBox="0 0 100 100" className="w-full h-full text-[#FF6B00]" fill="currentColor">
                 <path d="M10 10 L10 90 L90 90 L90 75 L25 75 L25 10 Z" />
               </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tighter">SQUAD</h1>
          </div>
          
          <div className="space-y-2 md:space-y-4">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Precisão em cada <span className="text-[#FF6B00]">m².</span>
            </h2>
            <p className="text-sm md:text-lg text-blue-100/80 font-medium max-w-md mx-auto lg:mx-0 leading-relaxed hidden sm:block">
              O ecossistema digital que transforma o canteiro de obras em inteligência estratégica.
            </p>
          </div>

          {/* Compact Feature Grid for Mobile */}
          <div className="grid grid-cols-2 gap-2 md:gap-4 max-w-xs md:max-w-md mx-auto lg:mx-0">
             {[
               { icon: ShieldCheck, text: 'Transparência' },
               { icon: HardHat, text: 'Segurança' },
               { icon: Zap, text: 'Agilidade' },
               { icon: Building2, text: 'Gestão' }
             ].map((feat, i) => (
               <div key={i} className="flex items-center gap-2 text-white/60 text-[10px] md:text-xs font-black uppercase tracking-widest bg-white/5 py-2 px-3 rounded-lg border border-white/5">
                <feat.icon className="text-[#FF6B00] shrink-0" size={14} /> 
                <span className="truncate">{feat.text}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Right Side: Login Form - Compact & Focused */}
        <div className="w-full max-w-[400px] shrink-0">
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-6 md:p-10 shadow-2xl relative overflow-hidden ring-1 ring-white/10">
            <div className="mb-6 text-center lg:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-slate-800">Login Profissional</h3>
              <p className="text-slate-500 text-xs md:text-sm mt-1">Gerencie seu portfólio de obras.</p>
            </div>

            <form onSubmit={handleEnter} className="space-y-4 md:space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Usuário / CREA</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    defaultValue="eng_roberto_silva"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl md:rounded-2xl pl-11 pr-4 py-3 md:py-4 text-sm text-slate-800 focus:ring-2 focus:ring-[#003B5C] outline-none transition-all font-bold"
                    placeholder="Login"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between px-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Senha</label>
                   <a href="#" className="text-[9px] font-black text-[#FF6B00] uppercase tracking-widest hover:underline">Recuperar</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="password" 
                    defaultValue="********"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl md:rounded-2xl pl-11 pr-4 py-3 md:py-4 text-sm text-slate-800 focus:ring-2 focus:ring-[#003B5C] outline-none transition-all font-bold"
                    placeholder="Senha"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#003B5C] hover:bg-[#002D47] text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-base shadow-xl shadow-blue-900/10 hover:shadow-2xl hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group/btn"
              >
                {loading ? (
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Entrar no Painel <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Access Grid - Optimized for Mobile Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-50">
               <p className="text-[9px] text-slate-400 font-black text-center uppercase tracking-[0.2em] mb-4">Acesso Rápido</p>
               <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[9px] font-black text-slate-600 hover:bg-slate-100 transition-colors uppercase active:scale-95">
                    <LayoutDashboard size={14} className="text-[#003B5C]" /> Cliente
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[9px] font-black text-slate-600 hover:bg-slate-100 transition-colors uppercase active:scale-95">
                    <Building2 size={14} className="text-[#FF6B00]" /> Obra
                  </button>
               </div>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-center gap-4 text-blue-200/40">
             <span className="text-[8px] font-bold uppercase tracking-widest">SQUAD v1.0.4</span>
             <span className="w-1 h-1 bg-white/20 rounded-full"></span>
             <span className="text-[8px] font-bold uppercase tracking-widest">SSL SECURE</span>
          </div>
        </div>
      </div>

      {/* Footer slogan text at bottom - Squeezed away on small screens */}
      <div className="absolute bottom-4 left-0 right-0 text-center px-6 hidden sm:block">
        <p className="text-white/20 text-[9px] font-black uppercase tracking-[0.3em] leading-tight">
          Gestão Inteligente para o Futuro da Engenharia Civil.
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
