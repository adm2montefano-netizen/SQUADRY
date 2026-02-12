
import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Plus,
  Trash2,
  X,
  CheckCircle,
  Circle,
  MoreVertical,
  ChevronRight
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
        const newItem: ChecklistItem = { id: 'ci-' + Date.now(), text: newItemText.trim(), completed: false };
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

  const activeTaskForChecklist = tasks.find(t => t.id === editingChecklistTaskId);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Etapas da Obra</h2>
        <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">Controle de avanço físico</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {tasks.map((task) => (
          <div key={task.id} className="p-4 md:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <button 
                  onClick={() => toggleTaskStatus(task.id)}
                  className={`mt-1 shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    task.status === 'COMPLETED' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                  }`}
                >
                  <CheckCircle2 size={16} />
                </button>
                <div>
                  <h4 className={`text-sm md:text-base font-bold leading-tight ${task.status === 'COMPLETED' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{task.name}</h4>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                      task.status === 'COMPLETED' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-blue-50 border-blue-100 text-blue-600'
                    }`}>{task.status.replace('_', ' ')}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{task.responsible}</span>
                  </div>
                </div>
              </div>
              <button className="text-slate-300 p-1"><MoreVertical size={18} /></button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 w-full space-y-1">
                <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                  <span>Avanço</span>
                  <span>{task.progress}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={task.progress}
                  onChange={(e) => updateProgress(task.id, parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#003B5C]"
                />
              </div>
              <button 
                onClick={() => setEditingChecklistTaskId(task.id)}
                className="w-full sm:w-auto px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-black text-[#003B5C] uppercase tracking-widest flex items-center justify-center gap-2"
              >
                Checklist <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Checklist Mobile Sheet */}
      {editingChecklistTaskId && activeTaskForChecklist && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center md:justify-center p-0 md:p-6 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-lg bg-white h-[85vh] md:h-auto md:max-h-[80vh] rounded-t-[32px] md:rounded-[32px] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-500">
            <div className="shrink-0 p-6 bg-[#003B5C] text-white flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black uppercase tracking-tight">{activeTaskForChecklist.name}</h3>
                <p className="text-[10px] font-bold text-blue-200/60 uppercase">Checklist Técnico</p>
              </div>
              <button onClick={() => setEditingChecklistTaskId(null)} className="p-2 bg-white/10 rounded-xl"><X size={24} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex gap-2">
                <input 
                  type="text" placeholder="Adicionar item..." value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddChecklistItem(activeTaskForChecklist.id)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#003B5C] outline-none"
                />
                <button onClick={() => handleAddChecklistItem(activeTaskForChecklist.id)} className="bg-[#FF6B00] text-white p-3 rounded-xl"><Plus size={20} /></button>
              </div>

              <div className="space-y-3 pb-10">
                {(activeTaskForChecklist.checklist || []).map((item) => (
                  <div key={item.id} className={`flex items-center gap-3 p-4 rounded-2xl border ${item.completed ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200'}`}>
                    <button onClick={() => handleToggleChecklistItem(activeTaskForChecklist.id, item.id)}>
                      {item.completed ? <CheckCircle size={22} className="text-emerald-500" /> : <Circle size={22} className="text-slate-300" />}
                    </button>
                    <span className={`flex-1 text-sm font-bold ${item.completed ? 'text-emerald-700 line-through' : 'text-slate-700'}`}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StagesControl;
