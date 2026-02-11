
import React from 'react';
import { Project } from '../types';
import { Calendar, ChevronRight, User, MoreVertical } from 'lucide-react';

const GanttChart: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Cronograma da Obra</h2>
          <p className="text-slate-500">Gestão de prazos e dependências</p>
        </div>
        <div className="flex bg-white rounded-xl border border-slate-200 p-1">
          <button className="px-4 py-1.5 rounded-lg text-sm font-bold bg-[#003B5C] text-white">Mensal</button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-50">Semanal</button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 font-bold text-slate-600 text-sm uppercase tracking-wider w-64">Etapa / Tarefa</th>
              <th className="px-6 py-4 font-bold text-slate-600 text-sm uppercase tracking-wider w-40">Responsável</th>
              <th className="px-6 py-4 font-bold text-slate-600 text-sm uppercase tracking-wider">Cronograma (Meses)</th>
              <th className="px-6 py-4 font-bold text-slate-600 text-sm uppercase tracking-wider w-24 text-right">Ação</th>
            </tr>
          </thead>
          <tbody>
            {project.tasks.map((task) => (
              <tr key={task.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      task.status === 'COMPLETED' ? 'bg-emerald-500' : 
                      task.status === 'IN_PROGRESS' ? 'bg-[#FF6B00]' : 'bg-slate-300'
                    }`}></div>
                    <span className="font-bold text-slate-800 text-base">{task.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-slate-500 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-[#003B5C]">{task.responsible.split(' ')[1][0]}</div>
                    {task.responsible}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="relative w-full h-8 bg-slate-100 rounded-full overflow-hidden">
                    {/* Simplified visual bar based on fake positions */}
                    <div 
                      className={`absolute top-0 bottom-0 rounded-full flex items-center px-4 text-[10px] font-bold text-white transition-all ${
                        task.status === 'COMPLETED' ? 'bg-emerald-500' : 
                        task.status === 'IN_PROGRESS' ? 'bg-[#003B5C]' : 'bg-slate-300'
                      }`}
                      style={{ 
                        left: `${(new Date(task.startDate).getMonth() * 8)}%`, 
                        width: `${Math.max(20, (task.progress))}%` 
                      }}
                    >
                      {task.progress}%
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-4 mt-4">
        <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
          <div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Concluída
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
          <div className="w-3 h-3 bg-[#003B5C] rounded-full"></div> Em Andamento
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
          <div className="w-3 h-3 bg-slate-300 rounded-full"></div> Pendente
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
