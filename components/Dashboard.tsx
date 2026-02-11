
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
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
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
      {/* Summary Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Visão Geral</h1>
          <p className="text-slate-500 flex items-center gap-2 mt-2 font-medium">
            <MapPin size={18} className="text-[#FF6B00]" /> {project.location}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="bg-emerald-50 text-emerald-700 px-5 py-3 rounded-2xl border border-emerald-100 flex items-center justify-center gap-2 font-bold shadow-sm">
            <CheckCircle2 size={20} /> Obra No Prazo
          </div>
          <button className="bg-[#003B5C] text-white px-8 py-3 rounded-2xl shadow-xl shadow-blue-900/20 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all font-bold flex items-center justify-center gap-2">
            Nova Medição <ArrowUpRight size={20} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 group hover:border-[#003B5C]/30 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3.5 bg-blue-50 text-[#003B5C] rounded-2xl group-hover:bg-[#003B5C] group-hover:text-white transition-colors shadow-inner">
              <TrendingUp size={24} />
            </div>
            <span className="text-emerald-500 text-xs font-black bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">+2.4%</span>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Progresso Físico</p>
          <p className="text-4xl font-black text-slate-800 mt-1">{project.completion}%</p>
          <div className="mt-6 w-full bg-slate-100 h-2.5 rounded-full overflow-hidden shadow-inner">
            <div className="bg-[#003B5C] h-full transition-all duration-1000" style={{ width: `${project.completion}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 group hover:border-orange-500/30 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3.5 bg-orange-50 text-orange-600 rounded-2xl group-hover:bg-[#FF6B00] group-hover:text-white transition-colors shadow-inner">
              <Calendar size={24} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Dias Restantes</p>
          <p className="text-4xl font-black text-slate-800 mt-1">184</p>
          <p className="text-[10px] text-slate-400 font-bold mt-4 flex items-center gap-1.5 uppercase tracking-wider">
            <Clock size={12} /> Entrega em Jun/2025
          </p>
        </div>

        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 group hover:border-red-500/30 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3.5 bg-red-50 text-red-600 rounded-2xl group-hover:bg-red-600 group-hover:text-white transition-colors shadow-inner">
              <AlertCircle size={24} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Pendências</p>
          <p className="text-4xl font-black text-slate-800 mt-1">03</p>
          <p className="text-[10px] text-red-500 font-black mt-4 uppercase tracking-widest animate-pulse">Ação imediata recomendada</p>
        </div>

        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 group hover:border-blue-500/30 transition-all">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3.5 bg-slate-50 text-slate-600 rounded-2xl group-hover:bg-slate-800 group-hover:text-white transition-colors shadow-inner">
              <Clock size={24} />
            </div>
          </div>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Última Visita</p>
          <p className="text-4xl font-black text-slate-800 mt-1">Hoje</p>
          <p className="text-[10px] text-slate-400 font-bold mt-4 uppercase tracking-widest">14:30 por Eng. Marcos</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-[40px] shadow-sm border border-slate-100">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <h3 className="font-black text-xl text-slate-800 uppercase tracking-tighter">Curva S de Desempenho</h3>
            <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#003B5C] rounded-full shadow-sm"></span> Previsto</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#FF6B00] rounded-full shadow-sm"></span> Realizado</div>
            </div>
          </div>
          <div className="h-[250px] md:h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#003B5C" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#003B5C" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="pv" stroke="#003B5C" strokeWidth={4} fillOpacity={1} fill="url(#colorPv)" />
                <Area type="monotone" dataKey="uv" stroke="#FF6B00" strokeWidth={4} fillOpacity={1} fill="url(#colorUv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#003B5C] p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
             <Calendar size={120} className="text-white" />
          </div>
          
          <h3 className="font-black text-xl text-white uppercase tracking-widest mb-8 relative z-10">Próximos Marcos</h3>
          <div className="space-y-8 relative z-10">
            {project.tasks.filter(t => t.status === 'IN_PROGRESS' || t.status === 'PENDING').slice(0, 3).map((task) => (
              <div key={task.id} className="relative pl-8 border-l-2 border-white/10 pb-1 group/task">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#003B5C] border-4 border-[#FF6B00] group-hover/task:scale-125 transition-transform"></div>
                <p className="text-sm font-bold text-white">{task.name}</p>
                <p className="text-[10px] font-black text-blue-200 mt-1 uppercase tracking-widest">Entrega: {new Date(task.endDate).toLocaleDateString('pt-BR')}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#FF6B00] h-full rounded-full shadow-[0_0_10px_rgba(255,107,0,0.5)]" style={{ width: `${task.progress}%` }}></div>
                  </div>
                  <span className="text-[10px] font-black text-white">{task.progress}%</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all relative z-10 active:scale-95">
            Cronograma Completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
