
import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle, 
  Clock, 
  X, 
  HardHat, 
  Activity, 
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Project, Risk, RiskLevel, RiskCategory } from '../types';

interface RiskManagementProps {
  project: Project;
  onAddRisk: (risk: Risk) => void;
  onUpdateRiskStatus: (riskId: string, status: 'ATIVO' | 'MITIGADO') => void;
}

const LEVEL_COLORS = {
  BAIXO: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  MEDIO: 'bg-yellow-50 text-yellow-600 border-yellow-100',
  ALTO: 'bg-orange-50 text-orange-600 border-orange-100',
  CRITICO: 'bg-red-50 text-red-600 border-red-100',
};

const CATEGORY_ICONS = {
  ESTRUTURAL: Activity,
  SEGURANCA: HardHat,
  AMBIENTAL: ShieldAlert,
  FINANCEIRO: AlertTriangle,
};

const RiskManagement: React.FC<RiskManagementProps> = ({ project, onAddRisk, onUpdateRiskStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<RiskCategory | 'TODOS'>('TODOS');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [newRisk, setNewRisk] = useState<Partial<Risk>>({
    category: 'SEGURANCA',
    level: 'MEDIO',
    status: 'ATIVO',
  });

  const risks = project.risks || [];

  const filteredRisks = risks.filter(risk => {
    const matchesCategory = filterCategory === 'TODOS' || risk.category === filterCategory;
    const matchesSearch = risk.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         risk.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRisk.title || !newRisk.description) return;

    const risk: Risk = {
      id: 'r-' + Date.now(),
      title: newRisk.title,
      description: newRisk.description,
      category: newRisk.category as RiskCategory,
      level: newRisk.level as RiskLevel,
      mitigationPlan: newRisk.mitigationPlan || '',
      status: 'ATIVO',
      identifiedAt: new Date().toISOString().split('T')[0],
      identifiedBy: 'Eng. Roberto Silva',
    };

    onAddRisk(risk);
    setIsModalOpen(false);
    setNewRisk({ category: 'SEGURANCA', level: 'MEDIO', status: 'ATIVO' });
  };

  const riskStats = {
    total: risks.length,
    ativos: risks.filter(r => r.status === 'ATIVO').length,
    criticos: risks.filter(r => r.level === 'CRITICO' && r.status === 'ATIVO').length,
    mitigados: risks.filter(r => r.status === 'MITIGADO').length,
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gerenciamento de Riscos</h2>
          <p className="text-slate-500 mt-1">Identificação e mitigação de riscos estruturais e de segurança</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#FF6B00] text-white px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-bold"
        >
          <Plus size={20} /> Identificar Novo Risco
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-[#003B5C] rounded-xl flex items-center justify-center">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Identificado</p>
            <p className="text-xl font-black text-slate-800">{riskStats.total}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ativos Críticos</p>
            <p className="text-xl font-black text-red-600">{riskStats.criticos}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mitigados</p>
            <p className="text-xl font-black text-emerald-600">{riskStats.mitigados}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ações Pendentes</p>
            <p className="text-xl font-black text-slate-800">{riskStats.ativos}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          {(['TODOS', 'ESTRUTURAL', 'SEGURANCA', 'AMBIENTAL'] as const).map(cat => (
            <button 
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${filterCategory === cat ? 'bg-[#003B5C] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              {cat === 'TODOS' ? 'Todos' : cat.charAt(0) + cat.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar risco por título ou descrição..."
            className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Risk Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRisks.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <ShieldCheck size={48} className="mx-auto text-emerald-500 mb-4 opacity-20" />
            <h3 className="text-lg font-bold text-slate-700">Nenhum risco crítico identificado</h3>
            <p className="text-slate-500 mt-1">Sua obra parece estar sob controle. Continue monitorando!</p>
          </div>
        ) : (
          filteredRisks.map((risk) => {
            const Icon = CATEGORY_ICONS[risk.category] || AlertTriangle;
            return (
              <div key={risk.id} className={`bg-white rounded-3xl border shadow-sm p-6 relative overflow-hidden transition-all group hover:shadow-md ${risk.status === 'MITIGADO' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                <div className={`absolute top-0 left-0 bottom-0 w-2 ${risk.status === 'MITIGADO' ? 'bg-emerald-500' : 
                  risk.level === 'CRITICO' ? 'bg-red-500' : 
                  risk.level === 'ALTO' ? 'bg-orange-500' : 
                  risk.level === 'MEDIO' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>

                <div className="flex items-start justify-between mb-4 pl-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#003B5C] transition-colors">{risk.title}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{risk.category}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${LEVEL_COLORS[risk.level]}`}>
                      {risk.level}
                    </span>
                    <button className="text-slate-300 hover:text-slate-500 transition-colors"><MoreVertical size={18} /></button>
                  </div>
                </div>

                <div className="pl-4 space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">{risk.description}</p>
                  
                  {risk.mitigationPlan && (
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-black text-[#003B5C] uppercase tracking-widest mb-1">Plano de Mitigação</p>
                      <p className="text-xs text-slate-700">{risk.mitigationPlan}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                        <Clock size={12} /> {new Date(risk.identifiedAt).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Por {risk.identifiedBy}</div>
                    </div>
                    
                    {risk.status === 'ATIVO' ? (
                      <button 
                        onClick={() => onUpdateRiskStatus(risk.id, 'MITIGADO')}
                        className="flex items-center gap-2 text-xs font-bold text-[#FF6B00] hover:text-[#003B5C] transition-colors"
                      >
                        Marcar como Mitigado <ChevronRight size={14} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 text-emerald-600 text-[10px] font-black uppercase">
                        <CheckCircle size={14} /> Resolvido
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Risk Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <AlertTriangle className="text-[#FF6B00]" /> Registrar Risco Técnico
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Categoria</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newRisk.category}
                    onChange={e => setNewRisk({...newRisk, category: e.target.value as RiskCategory})}
                  >
                    <option value="ESTRUTURAL">Estrutural</option>
                    <option value="SEGURANCA">Segurança do Trabalho</option>
                    <option value="AMBIENTAL">Ambiental</option>
                    <option value="FINANCEIRO">Financeiro</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gravidade / Nível</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newRisk.level}
                    onChange={e => setNewRisk({...newRisk, level: e.target.value as RiskLevel})}
                  >
                    <option value="BAIXO">Baixo</option>
                    <option value="MEDIO">Médio</option>
                    <option value="ALTO">Alto</option>
                    <option value="CRITICO">Crítico</option>
                  </select>
                </div>
                
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Título do Risco</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Escavação sem escoramento"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newRisk.title || ''}
                    onChange={e => setNewRisk({...newRisk, title: e.target.value})}
                  />
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Descrição Detalhada</label>
                  <textarea 
                    rows={3}
                    required
                    placeholder="Descreva o que foi identificado..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none resize-none"
                    value={newRisk.description || ''}
                    onChange={e => setNewRisk({...newRisk, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Plano de Ação / Mitigação</label>
                  <textarea 
                    rows={3}
                    placeholder="O que deve ser feito para anular este risco?"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none resize-none"
                    value={newRisk.mitigationPlan || ''}
                    onChange={e => setNewRisk({...newRisk, mitigationPlan: e.target.value})}
                  ></textarea>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-[2] px-4 py-3 bg-[#003B5C] text-white rounded-2xl font-bold hover:bg-[#002D47] transition-all shadow-lg"
                >
                  Salvar Registro de Risco
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskManagement;
