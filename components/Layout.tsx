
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

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [activeView]);

  const menuItems = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'PHOTOS', label: 'Diário de Fotos', icon: Camera },
    { id: 'GANTT', label: 'Cronograma', icon: GanttChartSquare },
    { id: 'STAGES', label: 'Etapas', icon: CheckSquare },
    { id: 'FILES', label: 'Arquivos', icon: FolderOpen },
    { id: 'CALC', label: 'Cálculos', icon: Calculator },
    { id: 'RISKS', label: 'Riscos', icon: AlertTriangle },
    { id: 'STAFF', label: 'Pessoal', icon: Users },
    { id: 'MAP', label: 'Mapa', icon: MapIcon },
    { id: 'AI_LOG', label: 'Diário IA', icon: Zap },
    { id: 'NOTES', label: 'Notas', icon: StickyNote },
    { id: 'COMPASS', label: 'Bússola', icon: Compass },
    { id: 'REPORTS', label: 'Relatórios', icon: FileText },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#003B5C]">
      <div 
        onClick={() => { onGoToProjects(); setIsMobileMenuOpen(false); }}
        className="p-6 flex items-center gap-3 cursor-pointer group shrink-0"
      >
        <div className="w-10 h-10 bg-[#FF6B00] rounded-xl flex items-center justify-center font-bold text-xl shadow-lg">
           <svg viewBox="0 0 100 100" className="w-6 h-6 text-white" fill="currentColor">
             <path d="M10 10 L10 90 L90 90 L90 75 L25 75 L25 10 Z" />
           </svg>
        </div>
        <span className="text-2xl font-black tracking-tighter text-white">SQUAD</span>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto pb-10">
        <button
          onClick={() => { onGoToProjects(); setIsMobileMenuOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all mb-6 font-bold text-sm ${
            activeView === 'PROJECTS' ? 'bg-white/20 text-white shadow-inner' : 'text-slate-300 hover:bg-white/10'
          }`}
        >
          <Grid size={20} />
          <span>Meus Projetos</span>
        </button>

        {!isListView && (
          <div className="space-y-1">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-4 pt-2">Menu da Obra</div>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as ViewType)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeView === item.id 
                    ? 'bg-[#FF6B00] text-white shadow-lg' 
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="font-semibold text-sm">{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="p-4 bg-[#002D47]/50 border-t border-white/5">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors font-bold text-sm">
          <Settings size={20} />
          <span>Configurações</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="w-72 bg-[#003B5C] hidden lg:flex flex-col shadow-2xl z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[60] lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <aside className={`fixed top-0 bottom-0 left-0 w-[85%] max-w-sm bg-[#003B5C] z-[70] transition-transform duration-300 ease-out lg:hidden ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <SidebarContent />
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 md:h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 z-40">
          <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 active:scale-95 transition-transform"
            >
              <Menu size={24} />
            </button>
            
            {projectName && !isListView && (
              <div 
                onClick={onGoToProjects}
                className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors max-w-[200px] sm:max-w-none"
              >
                <Building2 size={16} className="text-[#003B5C] shrink-0" />
                <span className="font-black text-slate-800 text-xs md:text-sm truncate uppercase tracking-tight">{projectName}</span>
                <ChevronDown size={14} className="text-slate-400 shrink-0" />
              </div>
            )}
            {isListView && (
              <h2 className="font-black text-slate-900 text-sm md:text-lg uppercase tracking-tighter">Plataforma SQUAD</h2>
            )}
          </div>

          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-100 hidden sm:block mx-1"></div>
            <img 
              src="https://picsum.photos/seed/user1/100/100" 
              className="w-8 h-8 md:w-10 md:h-10 rounded-xl object-cover border-2 border-slate-50 shadow-sm" 
              alt="User" 
            />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
