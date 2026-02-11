
import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ChevronRight, 
  User, 
  Calendar,
  Filter,
  Search,
  MoreVertical,
  ArrowUpRight,
  Plus,
  Trash2,
  X,
  CheckCircle,
  Circle
} from 'lucide-react';
import { Project, Task, ChecklistItem } from '../types';

interface StagesControlProps {
  project: Project;
  onUpdateTasks: (tasks: Task[]) => void;
}

const StagesControl: React.FC<StagesControlProps> = ({ project, onUpdateTasks }) => {
  const [editingChecklistTaskId, setEditingChecklistTaskId] = useState<string | null>(null);
  const [newItemText, setNewItemText] = useState('');
  
  const tasks = project.tasks;

  const toggleTaskStatus = (taskId: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const isCompleted = task.status === 'COMPLETED';
        return {
          ...task,
          status: isCompleted ? 'IN_PROGRESS' : 'COMPLETED',
          progress: isCompleted ? 90 : 100
        } as Task;
      }
      return task;
    });
    onUpdateTasks(updatedTasks);
  };

  const updateProgress = (taskId: string, newProgress: number) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          progress: newProgress,
          status: newProgress === 100 ? 'COMPLETED' : newProgress > 0 ? 'IN_PROGRESS' : 'PENDING'
        } as Task;
      }
      return task;
    });
    onUpdateTasks(updatedTasks);
  };

  const handleToggleChecklistItem = (taskId: string, itemId: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const newChecklist = (task.checklist || []).map(item => 
          item.id === itemId ? { ...item, completed: !item.completed } : item
        );
        
        // Auto-calculate progress based on checklist if needed, 
        // but here we'll just update the checklist and status
        const allCompleted = newChecklist.length > 0 && newChecklist.every(i => i.completed);
        
        return { 
          ...task, 
          checklist: newChecklist,
          progress: allCompleted ? 100 : task.progress,
          status: allCompleted ? 'COMPLETED' : task.status
        };
      }
      return task;
    });
    onUpdateTasks(updatedTasks as Task[]);
  };

  const handleAddChecklistItem = (taskId: string) => {
    if (!newItemText.trim()) return;
    
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const newItem: ChecklistItem = {
          id: 'ci-' + Date.now(),
          text: newItemText.trim(),
          completed: false
        };
        return { 
          ...task, 
          checklist: [...(task.checklist || []), newItem],
          status: task.status === 'COMPLETED' ? 'IN_PROGRESS' : task.status,
          progress: task.progress === 100 ? 95 : task.progress
        };
      }
      return task;
    });
    onUpdateTasks(updatedTasks as Task[]);
    setNewItemText('');
  };

  const handleRemoveChecklistItem = (taskId: string, itemId: string) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        return { 
          ...task, 
          checklist: (task.checklist || []).filter(i => i.id !== itemId) 
        };
      }
      return task;
    });
    onUpdateTasks(updatedTasks as Task[]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'text-emerald-500 bg-emerald-50 border-emerald-100';
      case 'IN_PROGRESS': return 'text-blue-500 bg-blue-50 border-blue-100';
      case 'DELAYED': return 'text-red-500 bg-red-50 border-red-100';
      default: return 'text-slate-400 bg-slate-50 border-slate-100';
    }
  };

  const activeTaskForChecklist = tasks.find(t => t.id === editingChecklistTaskId);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Controle de Etapas</h2>
          <p className="text-slate-500 mt-1">Checklist técnico e acompanhamento de avanço físico</p>
        </div>
        <div className="flex gap-2">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Buscar etapa..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#003B5C] outline-none w-48"
            />
          </div>
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50">
            <Filter size={18} /> Filtrar
          </button>
        </div>
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Concluídas</p>
            <p className="text-xl font-bold text-slate-800">{tasks.filter(t => t.status === 'COMPLETED').length} de {tasks.length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Em Andamento</p>
            <p className="text-xl font-bold text-slate-800">{tasks.filter(t => t.status === 'IN_PROGRESS').length} etapas</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
            <ArrowUpRight size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avanço Médio</p>
            <p className="text-xl font-bold text-slate-800">
              {tasks.length > 0 ? Math.round(tasks.reduce((acc, t) => acc + t.progress, 0) / tasks.length) : 0}%
            </p>
          </div>
        </div>
      </div>

      {/* Stages List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="font-bold text-slate-700">Fluxo de Execução</h3>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{project.name}</span>
        </div>
        
        <div className="divide-y divide-slate-100">
          {tasks.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-400">Nenhuma etapa cadastrada para este projeto.</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="p-6 hover:bg-slate-50/30 transition-colors group">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Status & Title */}
                  <div className="flex items-start gap-4 flex-1">
                    <button 
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.status === 'COMPLETED' 
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200' 
                          : 'border-slate-300 text-transparent hover:border-emerald-500'
                      }`}
                    >
                      <CheckCircle2 size={16} />
                    </button>
                    <div>
                      <h4 className={`font-bold text-lg leading-tight transition-all ${
                        task.status === 'COMPLETED' ? 'text-slate-400 line-through' : 'text-slate-800'
                      }`}>
                        {task.name}
                      </h4>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getStatusColor(task.status)}`}>
                          {task.status.replace('_', ' ')}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                          <User size={14} /> {task.responsible}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium text-nowrap">
                          <Calendar size={14} /> {new Date(task.endDate).toLocaleDateString('pt-BR')}
                        </div>
                        {(task.checklist || []).length > 0 && (
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#FF6B00] uppercase">
                            <CheckCircle size={14} /> {(task.checklist || []).filter(i => i.completed).length}/{(task.checklist || []).length} Itens
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Progress Control */}
                  <div className="lg:w-64 space-y-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Progresso Físico</span>
                      <span className="text-sm font-bold text-[#003B5C]">{task.progress}%</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={task.progress}
                      onChange={(e) => updateProgress(task.id, parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#003B5C]"
                    />
                    <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-1">
                      <div 
                        className="bg-[#003B5C] h-full transition-all duration-500" 
                        style={{ width: `${task.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 lg:pl-6 lg:border-l lg:border-slate-100">
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical size={20} />
                    </button>
                    <button 
                      onClick={() => setEditingChecklistTaskId(task.id)}
                      className={`flex items-center gap-1 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
                        editingChecklistTaskId === task.id 
                          ? 'bg-[#FF6B00] text-white' 
                          : 'bg-[#003B5C]/5 text-[#003B5C] hover:bg-[#003B5C] hover:text-white'
                      }`}
                    >
                      Checklist <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Checklist Sidebar / Modal Overlay */}
      {editingChecklistTaskId && activeTaskForChecklist && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-white h-full shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col">
            <div className="p-6 bg-[#003B5C] text-white flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mb-1">Detalhamento da Etapa</p>
                <h3 className="text-xl font-bold">{activeTaskForChecklist.name}</h3>
              </div>
              <button 
                onClick={() => setEditingChecklistTaskId(null)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              {/* Add Item Form */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adicionar Item de Inspeção</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Ex: Nivelamento concluído"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                    value={newItemText}
                    onChange={(e) => setNewItemText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddChecklistItem(activeTaskForChecklist.id)}
                  />
                  <button 
                    onClick={() => handleAddChecklistItem(activeTaskForChecklist.id)}
                    className="bg-[#FF6B00] text-white p-2.5 rounded-xl hover:shadow-lg transition-all"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                   <h4 className="text-sm font-bold text-slate-800">Checklist Técnico</h4>
                   <span className="text-[10px] font-black text-[#003B5C] bg-blue-50 px-2 py-1 rounded-md">
                     {(activeTaskForChecklist.checklist || []).length} TAREFAS
                   </span>
                </div>
                
                {(activeTaskForChecklist.checklist || []).length === 0 ? (
                  <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-2xl">
                    <p className="text-slate-400 text-sm">Nenhum item definido para esta etapa.</p>
                  </div>
                ) : (
                  (activeTaskForChecklist.checklist || []).map((item) => (
                    <div 
                      key={item.id} 
                      className={`flex items-center gap-3 p-4 rounded-2xl border transition-all group ${
                        item.completed ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200'
                      }`}
                    >
                      <button 
                        onClick={() => handleToggleChecklistItem(activeTaskForChecklist.id, item.id)}
                        className={`transition-colors ${item.completed ? 'text-emerald-600' : 'text-slate-300 hover:text-[#003B5C]'}`}
                      >
                        {item.completed ? <CheckCircle size={22} fill="currentColor" className="text-white" /> : <Circle size={22} />}
                      </button>
                      <span className={`flex-1 text-sm font-medium ${item.completed ? 'text-emerald-700 line-through opacity-70' : 'text-slate-700'}`}>
                        {item.text}
                      </span>
                      <button 
                        onClick={() => handleRemoveChecklistItem(activeTaskForChecklist.id, item.id)}
                        className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100">
               <button 
                 onClick={() => setEditingChecklistTaskId(null)}
                 className="w-full bg-[#003B5C] text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
               >
                 Salvar e Fechar
               </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Legend */}
      <div className="flex items-center justify-between p-4 bg-slate-100/50 rounded-2xl border border-slate-200">
        <div className="flex gap-6">
           <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
             <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Finalizado
           </div>
           <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
             <div className="w-2 h-2 rounded-full bg-blue-500"></div> Em Execução
           </div>
           <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
             <div className="w-2 h-2 rounded-full bg-red-500"></div> Atrasado
           </div>
        </div>
        <p className="text-[10px] text-slate-400 font-bold uppercase">Fiscalização técnica por Roberto Silva</p>
      </div>
    </div>
  );
};

export default StagesControl;
