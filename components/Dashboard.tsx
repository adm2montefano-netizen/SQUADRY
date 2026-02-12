
import React from 'react';
import { 
  TrendingUp, 
  Calendar, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  MapPin
} from 'lucide-react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Project } from '../types';

const data = [
  { name: 'Set', pv: 0, uv: 0 },
  { name: 'Out', pv: 15, uv: 12 },
  { name: 'Nov', pv: 25, uv: 28 },
  { name: 'Dez', pv: 40, uv: 38 },
  { name: 'Jan', pv: 55, uv: 50 },
  { name: 'Fev', pv: 70, uv: 65 },
];

const Dashboard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Title Section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Visão Geral</h1>
        <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
          <MapPin size={14} className="text-[#FF6B00]" /> 
          <span className="truncate">{project.location}</span>
        </div>
      </div>

      {/* KPI Cards - Stack on mobile, grid on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Progresso', value: `${project.completion}%`, icon: TrendingUp, color: 'blue', sub: '+2.4% este mês' },
          { label: 'Entrega', value: 'Jun/25', icon: Calendar, color: 'orange', sub: '184 dias restantes' },
          { label: 'Pendências', value: '03', icon: AlertCircle, color: 'red', sub: 'Ação requerida' },
          { label: 'Efetivo', value: '24', icon: Clock, color: 'slate', sub: 'Check-in: 07:15' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group hover:border-[#003B5C]/20 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl bg-${kpi.color}-50 text-${kpi.color}-600 group-hover:bg-[#003B5C] group-hover:text-white transition-colors`}>
                <kpi.icon size={20} />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{kpi.label}</span>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">{kpi.value}</p>
              <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-tight">{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts - Responsive stack */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 md:p-8 rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <h3 className="font-black text-lg text-slate-800 uppercase tracking-tight">Evolução Física</h3>
            <div className="flex gap-4 text-[9px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#003B5C] rounded-full"></span> Previsto</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#FF6B00] rounded-full"></span> Real</div>
            </div>
          </div>
          <div className="h-[220px] md:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis hide={window.innerWidth < 640} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="pv" stroke="#003B5C" strokeWidth={3} fillOpacity={0.1} fill="#003B5C" />
                <Area type="monotone" dataKey="uv" stroke="#FF6B00" strokeWidth={3} fillOpacity={0.1} fill="#FF6B00" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#003B5C] p-6 rounded-3xl text-white shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-black text-lg uppercase tracking-widest mb-6">Próximos Passos</h3>
            <div className="space-y-6">
              {project.tasks.filter(t => t.status !== 'COMPLETED').slice(0, 3).map((task) => (
                <div key={task.id} className="relative pl-6 border-l border-white/20 pb-1">
                  <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-[#FF6B00] shadow-[0_0_8px_#FF6B00]"></div>
                  <p className="text-xs font-bold leading-none">{task.name}</p>
                  <p className="text-[10px] font-medium text-blue-200/60 mt-1 uppercase tracking-widest">Entrega: {new Date(task.endDate).toLocaleDateString('pt-BR')}</p>
                  <div className="mt-2 w-full bg-white/10 h-1 rounded-full">
                    <div className="bg-[#FF6B00] h-full rounded-full" style={{ width: `${task.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full mt-8 py-3.5 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
            Ver Cronograma Completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
