
import React, { useState } from 'react';
import { Zap, Sparkles, RefreshCw, CheckCircle, FileDown, Copy } from 'lucide-react';
import { generateDailySummary } from '../services/geminiService';
import { Project } from '../types';

const AIDailyLog: React.FC<{ project: Project }> = ({ project }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateDailySummary(project);
    setSummary(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-[#003B5C] to-[#00253A] rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkles size={120} />
        </div>
        
        <div className="relative z-10">
          <div className="bg-[#FF6B00] w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/30">
            <Zap size={24} fill="currentColor" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Diário Inteligente SQUAD</h2>
          <p className="text-slate-300 max-w-xl text-lg leading-relaxed">
            Utilizamos Inteligência Artificial para analisar todas as fotos, medições e registros técnicos do dia e gerar um resumo executivo automático.
          </p>
          
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="mt-8 bg-white text-[#003B5C] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all flex items-center gap-3 disabled:opacity-50"
          >
            {loading ? <RefreshCw className="animate-spin" size={24} /> : <Sparkles size={24} />}
            {loading ? 'Analisando dados da obra...' : 'Gerar Resumo do Dia'}
          </button>
        </div>
      </div>

      {summary && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <CheckCircle size={20} />
              </div>
              <h3 className="font-bold text-xl text-slate-800">Resumo Gerado por IA</h3>
            </div>
            <div className="flex gap-2">
              <button className="p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
                <Copy size={20} />
              </button>
              <button className="flex items-center gap-2 px-6 py-2 bg-slate-100 text-[#003B5C] rounded-xl font-bold hover:bg-slate-200 transition-colors">
                <FileDown size={20} /> PDF
              </button>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <div className="space-y-6 text-slate-700 leading-loose text-lg whitespace-pre-line">
              {summary}
            </div>
          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
            <div className="p-2 bg-blue-100 text-[#003B5C] rounded-lg mt-1">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Insights da IA</p>
              <p className="text-sm text-slate-600 mt-1">
                Com base nas atividades de Alvenaria e Elétrica de hoje, o impacto no cronograma da próxima semana foi reduzido em 12% devido ao adiantamento do fechamento da fachada.
              </p>
            </div>
          </div>
        </div>
      )}

      {!summary && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
           {[1,2,3].map(i => (
             <div key={i} className="h-32 bg-slate-100 border-2 border-dashed border-slate-200 rounded-2xl"></div>
           ))}
        </div>
      )}
    </div>
  );
};

export default AIDailyLog;
