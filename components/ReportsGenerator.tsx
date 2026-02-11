
import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  Mail, 
  Calendar, 
  ImageIcon,
  Clock,
  TrendingUp,
  Loader2,
  CheckCircle,
  FileDown
} from 'lucide-react';
import { Project } from '../types';
// @ts-ignore
import html2pdf from 'html2pdf.js';

interface ReportsGeneratorProps {
  project: Project;
}

const ReportsGenerator: React.FC<ReportsGeneratorProps> = ({ project }) => {
  const [reportType, setReportType] = useState<'weekly' | 'monthly' | 'custom'>('weekly');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    setProgress(0);
    
    // Feedback visual de progresso
    const interval = setInterval(() => {
      setProgress(prev => (prev < 90 ? prev + 15 : prev));
    }, 150);

    const element = document.getElementById('report-content');
    const opt = {
      margin: 0,
      filename: `Relatorio_SQUAD_${project.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true,
        scrollY: 0
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // Gerar e baixar o arquivo
      await html2pdf().from(element).set(opt).save();
      
      clearInterval(interval);
      setProgress(100);
      
      setTimeout(() => {
        setIsGenerating(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 4000);
      }, 500);
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      setIsGenerating(false);
      clearInterval(interval);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      
      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-24 right-8 z-50 animate-in slide-in-from-right-8 fade-in">
          <div className="bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
            <CheckCircle size={24} />
            <div>
              <p className="font-bold">Download Concluído!</p>
              <p className="text-xs opacity-90">O arquivo PDF foi salvo no seu dispositivo.</p>
            </div>
          </div>
        </div>
      )}

      {/* Configuration Header - Hidden on Print */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Centro de Relatórios</h2>
          <p className="text-slate-500 mt-1">Gere e baixe documentos técnicos profissionais em segundos</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
          >
            <Printer size={18} /> Imprimir
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="flex items-center gap-2 bg-[#FF6B00] text-white px-6 py-2 rounded-xl shadow-lg hover:shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all font-bold disabled:opacity-50 disabled:scale-100 min-w-[180px] justify-center"
          >
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span>Processando... {progress}%</span>
              </>
            ) : (
              <>
                <FileDown size={20} />
                <span>Baixar Relatório</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Report Controls - Hidden on Print */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-6 print:hidden">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo de Relatório</label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['weekly', 'monthly', 'custom'] as const).map((type) => (
              <button 
                key={type}
                onClick={() => setReportType(type)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${reportType === type ? 'bg-white text-[#003B5C] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {type === 'weekly' ? 'Semanal' : type === 'monthly' ? 'Mensal' : 'Personalizado'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Período de Referência</label>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
            <Calendar size={16} className="text-[#003B5C]" />
            Outubro 2024
          </div>
        </div>
      </div>

      {/* Loading Overlay - Print Only */}
      {isGenerating && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-sm z-[60] flex flex-col items-center justify-center print:hidden">
          <div className="w-64 space-y-4 text-center">
             <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 flex flex-col items-center gap-4">
                <Loader2 className="animate-spin text-[#FF6B00]" size={40} />
                <div>
                  <p className="text-[#003B5C] font-black uppercase tracking-widest text-sm">Gerando Arquivo</p>
                  <p className="text-slate-400 text-xs mt-1">Convertendo dados para PDF...</p>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FF6B00] transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* REPORT PREVIEW CONTAINER - THIS IS WHAT GETS CONVERTED TO PDF */}
      <div 
        id="report-content"
        className="report-container bg-white rounded-none md:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden mx-auto max-w-[210mm] print:shadow-none print:border-none print:m-0 print:rounded-none"
      >
        
        {/* Report Header */}
        <div className="p-10 bg-[#003B5C] text-white flex justify-between items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#FF6B00] rounded-xl flex items-center justify-center font-bold text-2xl shadow-lg">S</div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight uppercase">Relatório Técnico de Obra</h1>
                <p className="text-blue-200 text-sm font-medium">Plataforma SQUAD • Gestão Inteligente</p>
              </div>
            </div>
            <div className="pt-4 space-y-1">
              <h2 className="text-2xl font-extrabold">{project.name}</h2>
              <p className="text-blue-100 text-sm flex items-center gap-2">
                <Calendar size={14} className="opacity-60" /> 
                Ref: {reportType === 'weekly' ? 'Semanal' : 'Mensal'} • Gerado em {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>
          <div className="text-right space-y-2">
            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl inline-block border border-white/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mb-1">Status de Entrega</p>
              <p className="font-black text-xl text-emerald-400">{project.status.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        <div className="p-10 space-y-12">
          
          {/* Executive Summary Section */}
          <section className="break-inside-avoid">
            <div className="flex items-center gap-3 mb-6 border-b-2 border-slate-100 pb-3">
              <div className="p-2 bg-blue-50 text-[#003B5C] rounded-lg">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Resumo de Execução</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Avanço Físico</p>
                <p className="text-3xl font-black text-[#003B5C] leading-none">{project.completion}%</p>
                <div className="w-full bg-slate-200 h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-[#003B5C] h-full" style={{ width: `${project.completion}%` }}></div>
                </div>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Data Prevista</p>
                <p className="text-xl font-bold text-slate-800">{new Date(project.estimatedEndDate).toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Localização</p>
                <p className="text-sm font-bold text-slate-800 line-clamp-2">{project.location}</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Qualidade</p>
                <p className="text-xl font-bold text-emerald-600">Conforme</p>
              </div>
            </div>
          </section>

          {/* Photo Log Section */}
          <section className="break-inside-avoid">
            <div className="flex items-center gap-3 mb-6 border-b-2 border-slate-100 pb-3">
              <div className="p-2 bg-orange-50 text-[#FF6B00] rounded-lg">
                <ImageIcon size={20} />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Diário Fotográfico</h3>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {(project.photos.length > 0 ? project.photos.slice(0, 4) : []).map((photo) => (
                <div key={photo.id} className="break-inside-avoid">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 border border-slate-200 shadow-sm">
                    <img src={photo.url} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                      <span>{photo.stage}</span>
                      <span>{new Date(photo.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-800 leading-tight">{photo.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Schedule Table */}
          <section className="break-before-page pt-10">
            <div className="flex items-center gap-3 mb-6 border-b-2 border-slate-100 pb-3">
              <div className="p-2 bg-slate-100 text-[#003B5C] rounded-lg">
                <Clock size={20} />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">Cronograma de Etapas</h3>
            </div>
            <div className="rounded-2xl border border-slate-100 overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase border-b border-slate-100">
                    <th className="px-6 py-4">Fase</th>
                    <th className="px-6 py-4">Início</th>
                    <th className="px-6 py-4">Avanço %</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {project.tasks.slice(0, 6).map(task => (
                    <tr key={task.id} className="text-sm">
                      <td className="px-6 py-4 font-bold text-slate-800">{task.name}</td>
                      <td className="px-6 py-4 text-slate-500 font-mono text-xs">{new Date(task.startDate).toLocaleDateString('pt-BR')}</td>
                      <td className="px-6 py-4 font-black text-[#003B5C]">{task.progress}%</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full font-black text-[9px] uppercase ${
                          task.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {task.status === 'COMPLETED' ? 'Concluída' : 'Em Execução'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Footer / Signatures */}
          <section className="pt-20 break-inside-avoid">
            <div className="grid grid-cols-2 gap-24">
              <div className="text-center border-t-2 border-slate-100 pt-4">
                <p className="text-sm font-black text-slate-800">Eng. Responsável</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">CREA-SP Ativo</p>
              </div>
              <div className="text-center border-t-2 border-slate-100 pt-4">
                <p className="text-sm font-black text-slate-800">Representante Cliente</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{project.client}</p>
              </div>
            </div>
          </section>
        </div>

        {/* System Footer */}
        <div className="bg-[#F8FAFC] px-10 py-6 border-t border-slate-100 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <p>© 2024 SQUAD CONSTRUCTION MANAGEMENT</p>
          <p>Documento Autenticado via SQUAD SaaS</p>
        </div>
      </div>

      {/* Manual Actions - Hidden on Print */}
      <div className="flex justify-center gap-4 py-8 print:hidden">
        <button 
          onClick={handleDownloadPDF}
          className="flex items-center gap-3 bg-slate-900 text-white px-10 py-4 rounded-2xl font-black shadow-2xl hover:scale-[1.05] active:scale-[0.95] transition-all uppercase tracking-widest text-xs"
        >
          <Download size={20} /> 
          Download Direto do Arquivo
        </button>
      </div>
    </div>
  );
};

export default ReportsGenerator;
