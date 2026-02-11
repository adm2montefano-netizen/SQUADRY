
import React, { useState } from 'react';
import { ArrowLeft, Building2, MapPin, Calendar, Users, Save, Sparkles, DollarSign, AlertCircle, Mail } from 'lucide-react';
import { Project } from '../types';

interface ProjectFormProps {
  onSave: (project: Partial<Project>) => void;
  onCancel: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    clientEmail: '',
    location: '',
    startDate: new Date().toISOString().split('T')[0],
    estimatedEndDate: '',
    estimatedCost: '',
  });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const costValue = formData.estimatedCost ? parseFloat(formData.estimatedCost) : undefined;

    // Validação de número positivo conforme solicitado
    if (costValue !== undefined && costValue <= 0) {
      setError("O custo estimado deve ser um valor positivo (maior que zero).");
      return;
    }

    onSave({
      ...formData,
      estimatedCost: costValue,
      completion: 0,
      status: 'NO_PRAZO',
      tasks: [],
      photos: []
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-6 duration-500">
      <button 
        onClick={onCancel}
        className="flex items-center gap-2 text-slate-500 hover:text-[#003B5C] transition-colors mb-6 font-medium"
      >
        <ArrowLeft size={18} /> Voltar para lista
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        <div className="p-8 bg-[#003B5C] text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Nova Obra</h2>
            <p className="text-slate-300 text-sm mt-1">Preencha os dados básicos para iniciar o monitoramento.</p>
          </div>
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
            <Building2 size={32} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm animate-in fade-in zoom-in-95">
              <AlertCircle size={18} />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Building2 size={14} className="text-[#003B5C]" /> Nome da Obra
              </label>
              <input 
                type="text" 
                required
                placeholder="Ex: Edifício Green Park"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Users size={14} className="text-[#003B5C]" /> Cliente / Incorporadora
              </label>
              <input 
                type="text" 
                required
                placeholder="Nome do proprietário ou empresa"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={formData.client}
                onChange={e => setFormData({...formData, client: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Mail size={14} className="text-[#003B5C]" /> E-mail do Cliente (Opcional)
              </label>
              <input 
                type="email" 
                placeholder="contato@cliente.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={formData.clientEmail}
                onChange={e => setFormData({...formData, clientEmail: e.target.value})}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <MapPin size={14} className="text-[#003B5C]" /> Localização
              </label>
              <input 
                type="text" 
                required
                placeholder="Endereço completo, Cidade - UF"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar size={14} className="text-[#003B5C]" /> Início da Obra
              </label>
              <input 
                type="date" 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={formData.startDate}
                onChange={e => setFormData({...formData, startDate: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Calendar size={14} className="text-[#FF6B00]" /> Previsão de Entrega
              </label>
              <input 
                type="date" 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all"
                value={formData.estimatedEndDate}
                onChange={e => setFormData({...formData, estimatedEndDate: e.target.value})}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <DollarSign size={14} className="text-[#003B5C]" /> Custo Estimado
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-slate-400 text-sm font-bold">R$</span>
                </div>
                <input 
                  type="number" 
                  step="0.01"
                  min="0.01"
                  placeholder="0,00"
                  className={`w-full bg-slate-50 border rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none transition-all ${error && error.includes('custo') ? 'border-red-300 bg-red-50/30' : 'border-slate-200'}`}
                  value={formData.estimatedCost}
                  onChange={e => setFormData({...formData, estimatedCost: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
            <div className="p-2 bg-[#003B5C]/10 text-[#003B5C] rounded-lg">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">IA Inteligente</p>
              <p className="text-sm text-slate-500">Ao criar o projeto, a SQUAD irá gerar automaticamente sugestões de etapas baseadas no tipo de obra para facilitar seu cronograma inicial.</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
            <button 
              type="button"
              onClick={onCancel}
              className="px-8 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="px-10 py-3 bg-[#FF6B00] text-white rounded-2xl font-bold hover:shadow-lg transition-all shadow-orange-500/20 flex items-center gap-2"
            >
              <Save size={20} /> Salvar Projeto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
