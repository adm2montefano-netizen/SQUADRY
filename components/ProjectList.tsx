
import React, { useState, useMemo } from 'react';
import { Plus, Building2, MapPin, Search, Filter, ChevronRight, X, LayoutGrid } from 'lucide-react';
import { Project, ProjectStatus } from '../types';

interface ProjectListProps {
  projects: Project[];
  onSelectProject: (id: string) => void;
  onNewProject: () => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onSelectProject, onNewProject }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'TODOS'>('TODOS');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = 
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.client.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'TODOS' || project.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchTerm, statusFilter]);

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('TODOS');
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-[#003B5C] tracking-tighter">Meus Projetos</h1>
          <p className="text-slate-500 mt-2 font-medium">Gestão centralizada do seu portfólio de obras</p>
        </div>
        <button 
          onClick={onNewProject}
          className="w-full md:w-auto flex items-center justify-center gap-3 bg-[#FF6B00] text-white px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/30 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all font-black text-xs uppercase tracking-widest group shrink-0"
        >
          <Plus size={22} className="group-hover:rotate-90 transition-transform" />
          Novo Projeto
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 md:p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por obra ou cliente..." 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Status Filter - Mobile Scrollable */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100 shrink-0">
            {(['TODOS', 'NO_PRAZO', 'EM_ATRASO', 'ADIANTADA'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  statusFilter === status 
                    ? 'bg-[#003B5C] text-white shadow-md' 
                    : 'text-slate-400 hover:text-[#003B5C] hover:bg-white'
                }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
          
          {(searchTerm || statusFilter !== 'TODOS') && (
            <button 
              onClick={clearFilters}
              className="p-3 text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold flex items-center gap-2 shrink-0"
              title="Limpar filtros"
            >
              <X size={18} />
              <span className="text-[10px] uppercase font-black tracking-widest md:hidden">Limpar</span>
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full py-24 text-center bg-white rounded-[40px] border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Nenhum resultado</h3>
            <p className="text-slate-500 mt-2 font-medium px-6">Não encontramos obras para os critérios selecionados.</p>
            <button 
              onClick={clearFilters}
              className="mt-8 bg-[#003B5C]/10 text-[#003B5C] px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#003B5C] hover:text-white transition-all"
            >
              Limpar Todos Filtros
            </button>
          </div>
        ) : (
          filteredProjects.map((project) => (
            <div 
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="group bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:border-[#003B5C]/20 transition-all duration-500 cursor-pointer relative overflow-hidden flex flex-col active:scale-[0.98]"
            >
              {/* Status Ribbon */}
              <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-[20px] text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-md z-10 ${
                project.status === 'NO_PRAZO' ? 'bg-emerald-500 shadow-emerald-500/20' : 
                project.status === 'EM_ATRASO' ? 'bg-red-500 shadow-red-500/20' : 'bg-[#003B5C]'
              }`}>
                {project.status.replace('_', ' ')}
              </div>

              <div className="flex items-start gap-5 mb-8">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-[#003B5C] group-hover:bg-[#003B5C] group-hover:text-white transition-all duration-500 shadow-inner group-hover:scale-110 shrink-0">
                  <Building2 size={32} />
                </div>
                <div className="flex-1 min-w-0 pr-12 md:pr-0">
                  <h3 className="text-2xl font-black text-slate-800 group-hover:text-[#003B5C] transition-colors tracking-tight truncate">{project.name}</h3>
                  <p className="text-slate-400 text-sm font-medium flex items-center gap-2 mt-1 truncate">
                    <MapPin size={16} className="text-[#FF6B00] shrink-0" /> {project.location}
                  </p>
                </div>
              </div>

              <div className="space-y-6 flex-1">
                <div>
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avanço Físico</span>
                    <span className="text-2xl font-black text-[#003B5C] tabular-nums">{project.completion}%</span>
                  </div>
                  <div className="w-full bg-slate-50 h-3 rounded-full overflow-hidden shadow-inner border border-slate-100/50">
                    <div 
                      className="bg-[#003B5C] h-full rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(0,59,92,0.3)]" 
                      style={{ width: `${project.completion}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 py-6 border-y border-slate-50">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Cliente</p>
                    <p className="text-sm font-bold text-slate-700 truncate">{project.client}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Evidências</p>
                    <p className="text-sm font-bold text-slate-700">{project.photos.length} fotos</p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                     <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Entrega Prevista</span>
                     <span className="text-xs font-bold text-slate-500 uppercase">{new Date(project.estimatedEndDate).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#003B5C] font-black text-xs uppercase tracking-widest bg-blue-50 px-5 py-3 rounded-2xl group-hover:bg-[#003B5C] group-hover:text-white transition-all active:scale-95 shadow-sm group-hover:shadow-blue-900/20">
                    Painel <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {/* Create Project Card - Only show when no search is active */}
        {!searchTerm && statusFilter === 'TODOS' && (
          <button 
            onClick={onNewProject}
            className="bg-slate-50 rounded-[40px] p-10 border-4 border-dashed border-slate-200 flex flex-col items-center justify-center gap-6 hover:bg-slate-100 hover:border-[#003B5C]/30 transition-all text-slate-400 hover:text-[#003B5C] min-h-[400px] active:scale-[0.98] group"
          >
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform group-hover:text-[#FF6B00]">
              <Plus size={40} strokeWidth={3} />
            </div>
            <div className="text-center space-y-2">
              <p className="text-xl font-black uppercase tracking-tighter">Novo Projeto</p>
              <p className="text-sm font-medium text-slate-400 max-w-[200px]">Expanda seu portfólio e inicie uma nova gestão agora.</p>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectList;
