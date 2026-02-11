
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Camera, 
  GanttChartSquare, 
  CheckSquare, 
  FileText, 
  Zap, 
  Menu, 
  Bell, 
  Search, 
  ChevronDown,
  Building2,
  Settings,
  Grid,
  StickyNote,
  Compass,
  Users,
  AlertTriangle,
  Map as MapIcon,
  FolderOpen,
  Calculator,
  X
} from 'lucide-react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  projectName?: string;
  onGoToProjects: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, projectName, onGoToProjects }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isListView = activeView === 'PROJECTS' || activeView === 'NEW_PROJECT';

  // Close mobile menu when view changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [activeView]);

  const menuItems = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'PHOTOS', label: 'Diário de Fotos', icon: Camera },
    { id: 'GANTT', label: 'Cronograma Gantt', icon: GanttChartSquare },
    { id: 'STAGES', label: 'Controle de Etapas', icon: CheckSquare },
    { id: 'FILES', label: 'Arquivos do Projeto', icon: FolderOpen },
    { id: 'CALC', label: 'Cálculos & Medidas', icon: Calculator },
    { id: 'RISKS', label: 'Gestão de Riscos', icon: AlertTriangle },
    { id: 'STAFF', label: 'Pessoal', icon: Users },
    { id: 'MAP', label: 'Mapa da Obra', icon: MapIcon },
    { id: 'AI_LOG', label: 'Diário IA', icon: Zap },
    { id: 'NOTES', label: 'Anotações', icon: StickyNote },
    { id: 'COMPASS', label: 'Bússola Técnica', icon: Compass },
    { id: 'REPORTS', label: 'Relatórios', icon: FileText },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div 
        onClick={() => { onGoToProjects(); setIsMobileMenuOpen(false); }}
        className="p-6 flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-10 h-10 bg-[#FF6B00] rounded-lg flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform shadow-lg">
           <svg viewBox="0 0 100 100" className="w-6 h-6 text-white" fill="currentColor">
             <path d="M10 10 L10 90 L90 90 L90 75 L25 75 L25 10 Z" />
           </svg>
        </div>
        <span className="text-2xl font-black tracking-tighter text-white">SQUAD</span>
      </div>

      <nav className="flex-1 mt-2 px-4 overflow-y-auto custom-scrollbar">
        <button
          onClick={() => { onGoToProjects(); setIsMobileMenuOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-200 mb-6 font-bold ${
            activeView === 'PROJECTS' ? 'bg-white/20 text-white shadow-inner' : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <Grid size={22} />
          <span>Meus Projetos</span>
        </button>

        {!isListView && (
          <>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 px-4 border-t border-white/10 pt-6">Navegação Obra</div>
            <div className="space-y-1 pb-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as ViewType)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 ${
                    activeView === item.id 
                      ? 'bg-[#FF6B00] text-white shadow-lg scale-[1.02]' 
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <item.icon size={22} />
                  <span className="font-semibold text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </nav>

      <div className="p-4 border-t border-white/10 bg-[#002D47]/50 backdrop-blur-sm">
        <button className="w-full flex items-center gap-3 px-4 py-4 text-slate-300 hover:text-white transition-colors font-bold text-sm">
          <Settings size={22} />
          <span>Configurações</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden select-none">
      {/* Desktop Sidebar */}
      <aside className="w-72 bg-[#003B5C] text-white hidden lg:flex flex-col shadow-2xl z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Sidebar Drawer */}
      <aside className={`fixed top-0 bottom-0 left-0 w-80 bg-[#003B5C] text-white z-[70] transition-transform duration-500 ease-out lg:hidden shadow-2xl ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-6 right-6 p-2 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-colors"
        >
          <X size={24} />
        </button>
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 z-40 shadow-sm shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-3 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors active:scale-90"
            >
              <Menu size={26} />
            </button>
            
            <div className="flex items-center gap-2">
               {projectName && !isListView && (
                <button 
                  onClick={onGoToProjects}
                  className="flex items-center gap-2 bg-slate-100 px-3 md:px-4 py-2 rounded-xl hover:bg-slate-200 transition-colors max-w-[180px] md:max-w-none"
                >
                  <Building2 size={18} className="text-[#003B5C] shrink-0" />
                  <span className="font-bold text-slate-700 text-sm truncate">{projectName}</span>
                  <ChevronDown size={16} className="text-slate-400 shrink-0" />
                </button>
              )}
              {isListView && (
                <h2 className="font-black text-slate-800 text-lg md:text-xl tracking-tight">SQUAD Platform</h2>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-[#003B5C] w-32 md:w-64 outline-none transition-all"
              />
            </div>
            
            <button className="relative p-3 text-slate-500 hover:bg-slate-100 rounded-2xl transition-all active:scale-90">
              <Bell size={24} />
              <span className="absolute top-2.5 right-2.5 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="flex items-center gap-3 pl-2 md:pl-4 border-l border-slate-100">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-800 leading-none">Eng. Roberto Silva</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Gestor</p>
              </div>
              <img 
                src="https://picsum.photos/seed/user1/100/100" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-2xl object-cover border-2 border-white shadow-md" 
                alt="Profile" 
              />
            </div>
          </div>
        </header>

        {/* View Port Container */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth bg-slate-50/50 safe-area-inset-bottom">
          <div className="max-w-[1600px] mx-auto pb-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
