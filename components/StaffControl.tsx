
import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Phone, 
  Briefcase, 
  Building2, 
  Calendar, 
  X, 
  UserPlus,
  CheckCircle2,
  ArrowRightLeft,
  UserCheck
} from 'lucide-react';
import { Project, Worker, WorkerType } from '../types';

interface StaffControlProps {
  project: Project;
  onAddWorker: (worker: Worker) => void;
  onUpdateWorkerStatus: (workerId: string, status: 'ATIVO' | 'IN_ATIVO') => void;
}

const StaffControl: React.FC<StaffControlProps> = ({ project, onAddWorker, onUpdateWorkerStatus }) => {
  const [activeTab, setActiveTab] = useState<WorkerType | 'TODOS'>('TODOS');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newWorker, setNewWorker] = useState<Partial<Worker>>({
    type: 'EMPREITEIRA',
    status: 'ATIVO',
    entryDate: new Date().toISOString().split('T')[0]
  });

  const staff = project.staff || [];

  const filteredStaff = staff.filter(worker => {
    const matchesTab = activeTab === 'TODOS' || worker.type === activeTab;
    const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         worker.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (worker.company && worker.company.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorker.name || !newWorker.role) return;

    const worker: Worker = {
      id: 'w-' + Date.now(),
      name: newWorker.name,
      role: newWorker.role,
      type: newWorker.type as WorkerType,
      company: newWorker.company,
      phone: newWorker.phone,
      document: newWorker.document,
      status: 'ATIVO',
      entryDate: newWorker.entryDate || new Date().toISOString().split('T')[0]
    };

    onAddWorker(worker);
    setIsModalOpen(false);
    setNewWorker({ type: 'EMPREITEIRA', status: 'ATIVO', entryDate: new Date().toISOString().split('T')[0] });
  };

  const stats = {
    total: staff.length,
    empreiteira: staff.filter(w => w.type === 'EMPREITEIRA').length,
    avulso: staff.filter(w => w.type === 'AVULSO').length,
    presentes: staff.filter(w => w.status === 'ATIVO').length
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gestão de Pessoal</h2>
          <p className="text-slate-500 mt-1">Controle de efetivo, equipes e prestadores de serviço</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#FF6B00] text-white px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all font-bold"
        >
          <UserPlus size={20} /> Cadastrar Trabalhador
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-[#003B5C] rounded-lg"><Users size={18} /></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Geral</p>
          </div>
          <p className="text-2xl font-black text-slate-800">{stats.total}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><UserCheck size={18} /></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Presentes Hoje</p>
          </div>
          <p className="text-2xl font-black text-slate-800">{stats.presentes}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Building2 size={18} /></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Empreiteiras</p>
          </div>
          <p className="text-2xl font-black text-slate-800">{stats.empreiteira}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><ArrowRightLeft size={18} /></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avulsos</p>
          </div>
          <p className="text-2xl font-black text-slate-800">{stats.avulso}</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveTab('TODOS')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'TODOS' ? 'bg-[#003B5C] text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Todos
          </button>
          <button 
            onClick={() => setActiveTab('EMPREITEIRA')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'EMPREITEIRA' ? 'bg-[#003B5C] text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Empreiteira
          </button>
          <button 
            onClick={() => setActiveTab('AVULSO')}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'AVULSO' ? 'bg-[#003B5C] text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Avulso
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome, cargo ou empresa..."
            className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Users size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-700">Nenhum trabalhador encontrado</h3>
            <p className="text-slate-500 mt-1">Inicie o cadastro do pessoal da obra.</p>
          </div>
        ) : (
          filteredStaff.map((worker) => (
            <div key={worker.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl ${
                    worker.type === 'EMPREITEIRA' ? 'bg-orange-50 text-orange-600' : 'bg-purple-50 text-purple-600'
                  }`}>
                    {worker.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 leading-tight">{worker.name}</h4>
                    <p className="text-xs font-medium text-slate-400">{worker.role}</p>
                  </div>
                </div>
                <button className="text-slate-300 hover:text-slate-500"><MoreVertical size={18} /></button>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-50">
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <Briefcase size={14} className="text-slate-400" />
                  <span className="font-bold">{worker.type}</span>
                  {worker.company && <span className="text-slate-400">• {worker.company}</span>}
                </div>
                
                {worker.phone && (
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <Phone size={14} className="text-slate-400" />
                    <span className="font-medium">{worker.phone}</span>
                  </div>
                )}

                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Calendar size={12} /> Entrada: {new Date(worker.entryDate).toLocaleDateString('pt-BR')}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                   <div className={`w-2 h-2 rounded-full ${worker.status === 'ATIVO' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                   <span className="text-[10px] font-black text-slate-500 uppercase">{worker.status}</span>
                </div>
                <button className="text-[10px] font-black text-[#003B5C] uppercase tracking-widest hover:text-[#FF6B00] transition-colors">
                  Ver Ficha Completa
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Worker Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <UserPlus className="text-[#003B5C]" /> Novo Cadastro de Pessoal
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo de Vínculo</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      type="button"
                      onClick={() => setNewWorker({...newWorker, type: 'EMPREITEIRA'})}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-bold transition-all ${
                        newWorker.type === 'EMPREITEIRA' 
                          ? 'bg-orange-50 border-orange-200 text-orange-600 ring-1 ring-orange-100' 
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <Building2 size={16} /> Empreiteira
                    </button>
                    <button 
                      type="button"
                      onClick={() => setNewWorker({...newWorker, type: 'AVULSO'})}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-bold transition-all ${
                        newWorker.type === 'AVULSO' 
                          ? 'bg-purple-50 border-purple-200 text-purple-600 ring-1 ring-purple-100' 
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <ArrowRightLeft size={16} /> Avulso
                    </button>
                  </div>
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nome Completo</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newWorker.name || ''}
                    onChange={e => setNewWorker({...newWorker, name: e.target.value})}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cargo / Função</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Pedreiro, Mestre..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newWorker.role || ''}
                    onChange={e => setNewWorker({...newWorker, role: e.target.value})}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Empresa (Se Empreiteira)</label>
                  <input 
                    type="text" 
                    disabled={newWorker.type === 'AVULSO'}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none disabled:opacity-50"
                    value={newWorker.company || ''}
                    onChange={e => setNewWorker({...newWorker, company: e.target.value})}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Telefone</label>
                  <input 
                    type="text" 
                    placeholder="(00) 00000-0000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newWorker.phone || ''}
                    onChange={e => setNewWorker({...newWorker, phone: e.target.value})}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Data de Entrada</label>
                  <input 
                    type="date" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newWorker.entryDate || ''}
                    onChange={e => setNewWorker({...newWorker, entryDate: e.target.value})}
                  />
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
                  Salvar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffControl;
