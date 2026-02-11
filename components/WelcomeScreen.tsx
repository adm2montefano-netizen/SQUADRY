
import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, HardHat, Building2, Zap, LayoutDashboard, Lock, User } from 'lucide-react';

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
    <div className="fixed inset-0 z-[100] bg-[#003B5C] flex items-center justify-center overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] border-[1px] border-white/30 rounded-full"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] border-[1px] border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5">
           {/* Blueprint pattern imitation */}
           <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
      </div>

      <div className="relative w-full max-w-5xl px-6 flex flex-col md:flex-row items-center gap-16 animate-in fade-in zoom-in-95 duration-1000">
        
        {/* Left Side: Branding */}
        <div className="flex-1 text-center md:text-left space-y-8">
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-2xl border border-white/10 shadow-xl mb-4">
            {/* Logo Esquadro Estilizado */}
            <div className="relative w-12 h-12 flex items-center justify-center">
               <svg viewBox="0 0 100 100" className="w-full h-full text-[#FF6B00]" fill="currentColor">
                 <path d="M10 10 L10 90 L90 90 L90 75 L25 75 L25 10 Z" />
                 <path d="M40 40 L40 60 L60 60 L60 55 L45 55 L45 40 Z" opacity="0.5" />
               </svg>
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter">SQUAD</h1>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-white leading-[1.1]">
              Precisão em cada <span className="text-[#FF6B00]">m².</span>
            </h2>
            <p className="text-xl text-blue-100 font-medium max-w-lg leading-relaxed">
              O ecossistema digital que transforma o canteiro de obras em inteligência estratégica.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-md">
             <div className="flex items-center gap-3 text-white/70 text-sm font-bold uppercase tracking-widest">
                <ShieldCheck className="text-[#FF6B00]" size={18} /> Transparência
             </div>
             <div className="flex items-center gap-3 text-white/70 text-sm font-bold uppercase tracking-widest">
                <HardHat className="text-[#FF6B00]" size={18} /> Segurança
             </div>
             <div className="flex items-center gap-3 text-white/70 text-sm font-bold uppercase tracking-widest">
                <Zap className="text-[#FF6B00]" size={18} /> Agilidade
             </div>
             <div className="flex items-center gap-3 text-white/70 text-sm font-bold uppercase tracking-widest">
                <Building2 className="text-[#FF6B00]" size={18} /> Gestão Real
             </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full max-w-md">
          <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
            {/* Form Header */}
            <div className="mb-8 text-center md:text-left">
              <h3 className="text-2xl font-bold text-slate-800">Bem-vindo de volta</h3>
              <p className="text-slate-500 mt-1">Acesse sua conta para gerenciar suas obras.</p>
            </div>

            <form onSubmit={handleEnter} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Usuário / CREA</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    defaultValue="eng_roberto_silva"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-slate-800 focus:ring-2 focus:ring-[#003B5C] outline-none transition-all font-medium"
                    placeholder="Seu login profissional"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between px-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Senha de Acesso</label>
                   <a href="#" className="text-[10px] font-black text-[#FF6B00] uppercase tracking-widest hover:underline">Esqueceu?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    defaultValue="********"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-slate-800 focus:ring-2 focus:ring-[#003B5C] outline-none transition-all font-medium"
                    placeholder="Sua senha segura"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#003B5C] hover:bg-[#002D47] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-900/10 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group/btn"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Acessar Painel <ArrowRight size={22} className="group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-50 flex flex-col gap-4 text-center">
               <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Ou entre como</p>
               <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 border border-slate-100 text-[10px] font-black text-slate-600 hover:bg-slate-100 transition-colors uppercase">
                    <LayoutDashboard size={14} /> Modo Cliente
                  </button>
                  <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 border border-slate-100 text-[10px] font-black text-slate-600 hover:bg-slate-100 transition-colors uppercase">
                    <Building2 size={14} /> Incorporadora
                  </button>
               </div>
            </div>
          </div>
          
          <p className="mt-8 text-center text-blue-200/50 text-xs font-medium">
            SQUAD Construction Management Platform © 2024
          </p>
        </div>
      </div>

      {/* Slogan floating text at bottom */}
      <div className="absolute bottom-8 left-0 right-0 text-center animate-pulse">
        <p className="text-white/30 text-xs font-black uppercase tracking-[0.3em]">
          Construindo o futuro com precisão e transparência.
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
