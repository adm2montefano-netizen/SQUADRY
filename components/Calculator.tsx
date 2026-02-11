
import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  ArrowRightLeft, 
  Ruler, 
  Square, 
  Box, 
  Weight, 
  Settings2, 
  Layers, 
  ChevronRight,
  Info,
  Droplet,
  Grid
} from 'lucide-react';

type CalcMode = 'CONVERSION' | 'TECHNICAL';

const CalculatorComponent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalcMode>('TECHNICAL');
  
  // Technical States
  const [concreteParams, setConcreteParams] = useState({ length: 0, width: 0, thickness: 0 });
  const [brickParams, setBrickParams] = useState({ wallArea: 0, brickLength: 20, brickHeight: 10 });
  const [paintParams, setPaintParams] = useState({ area: 0, yield: 10 });

  // Conversion States
  const [convValue, setConvValue] = useState<number>(1);
  const [convType, setConvType] = useState<'LENGTH' | 'AREA' | 'VOLUME' | 'WEIGHT'>('LENGTH');

  // Technical Calculations
  const concreteVolume = useMemo(() => 
    (concreteParams.length * concreteParams.width * concreteParams.thickness).toFixed(2), 
    [concreteParams]);

  const bricksNeeded = useMemo(() => {
    const brickArea = (brickParams.brickLength / 100) * (brickParams.brickHeight / 100);
    return brickArea > 0 ? Math.ceil(brickParams.wallArea / brickArea) : 0;
  }, [brickParams]);

  const paintNeeded = useMemo(() => 
    (paintParams.area / paintParams.yield).toFixed(2),
    [paintParams]);

  const renderTechnical = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Concrete Calc */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-slate-50 text-[#003B5C] rounded-2xl group-hover:bg-[#003B5C] group-hover:text-white transition-colors">
            <Box size={24} />
          </div>
          <h3 className="font-black text-slate-800 uppercase tracking-tighter">Volume de Concreto</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Comprimento (m)</label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
              placeholder="0.00"
              onChange={e => setConcreteParams({...concreteParams, length: parseFloat(e.target.value) || 0})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Largura (m)</label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
              placeholder="0.00"
              onChange={e => setConcreteParams({...concreteParams, width: parseFloat(e.target.value) || 0})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Espessura (m)</label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
              placeholder="0.10"
              onChange={e => setConcreteParams({...concreteParams, thickness: parseFloat(e.target.value) || 0})}
            />
          </div>
          <div className="pt-4 mt-2 border-t border-slate-50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Resultado:</span>
            <span className="text-xl font-black text-[#FF6B00]">{concreteVolume} m³</span>
          </div>
        </div>
      </div>

      {/* Brick Calc */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-slate-50 text-[#003B5C] rounded-2xl group-hover:bg-[#003B5C] group-hover:text-white transition-colors">
            <Grid size={24} />
          </div>
          <h3 className="font-black text-slate-800 uppercase tracking-tighter">Quant. de Tijolos</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Área da Parede (m²)</label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
              placeholder="0.00"
              onChange={e => setBrickParams({...brickParams, wallArea: parseFloat(e.target.value) || 0})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Comp. Tijolo (cm)</label>
              <input 
                type="number" 
                defaultValue={20}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
                onChange={e => setBrickParams({...brickParams, brickLength: parseFloat(e.target.value) || 0})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alt. Tijolo (cm)</label>
              <input 
                type="number" 
                defaultValue={10}
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
                onChange={e => setBrickParams({...brickParams, brickHeight: parseFloat(e.target.value) || 0})}
              />
            </div>
          </div>
          <div className="pt-4 mt-2 border-t border-slate-50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Resultado:</span>
            <span className="text-xl font-black text-[#FF6B00]">{bricksNeeded} un.</span>
          </div>
          <p className="text-[9px] text-slate-400 font-medium italic">* Cálculo básico sem considerar argamassa e perdas.</p>
        </div>
      </div>

      {/* Paint Calc */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-slate-50 text-[#003B5C] rounded-2xl group-hover:bg-[#003B5C] group-hover:text-white transition-colors">
            <Droplet size={24} />
          </div>
          <h3 className="font-black text-slate-800 uppercase tracking-tighter">Estimativa de Pintura</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Área Total (m²)</label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
              placeholder="0.00"
              onChange={e => setPaintParams({...paintParams, area: parseFloat(e.target.value) || 0})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rendimento (m²/L)</label>
            <input 
              type="number" 
              defaultValue={10}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-[#003B5C] outline-none"
              onChange={e => setPaintParams({...paintParams, yield: parseFloat(e.target.value) || 0})}
            />
          </div>
          <div className="pt-4 mt-2 border-t border-slate-50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Necessário:</span>
            <span className="text-xl font-black text-[#FF6B00]">{paintNeeded} L</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderConversion = () => {
    const conversions: Record<string, { label: string, factor: number }> = {
      LENGTH: { label: 'Metros para Pés', factor: 3.28084 },
      AREA: { label: 'm² para ft²', factor: 10.7639 },
      VOLUME: { label: 'm³ para Litros', factor: 1000 },
      WEIGHT: { label: 'kg para Libras', factor: 2.20462 }
    };

    const current = conversions[convType];

    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl animate-in zoom-in-95 duration-500">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-4 bg-orange-50 text-[#FF6B00] rounded-[24px]">
            <ArrowRightLeft size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">Conversor de Unidades</h3>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Padrão internacional</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
           {(['LENGTH', 'AREA', 'VOLUME', 'WEIGHT'] as const).map(type => (
             <button 
              key={type}
              onClick={() => setConvType(type)}
              className={`p-4 rounded-3xl border flex flex-col items-center gap-2 transition-all font-black text-[10px] uppercase tracking-widest ${
                convType === type ? 'bg-[#003B5C] text-white border-[#003B5C] shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100'
              }`}
             >
               {type === 'LENGTH' && <Ruler size={20} />}
               {type === 'AREA' && <Square size={20} />}
               {type === 'VOLUME' && <Box size={20} />}
               {type === 'WEIGHT' && <Weight size={20} />}
               {type === 'LENGTH' ? 'Compr.' : type === 'AREA' ? 'Área' : type === 'VOLUME' ? 'Vol.' : 'Peso'}
             </button>
           ))}
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Valor de Entrada</label>
            <input 
              type="number" 
              className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-8 py-5 text-2xl font-black text-[#003B5C] focus:ring-4 focus:ring-[#003B5C]/5 outline-none"
              value={convValue}
              onChange={e => setConvValue(parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="flex justify-center">
            <div className="p-3 bg-slate-50 rounded-full text-slate-300">
              <ChevronRight size={24} className="rotate-90" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{current.label}</label>
            <div className="w-full bg-[#003B5C] rounded-3xl px-8 py-6 text-3xl font-black text-white shadow-2xl">
              {(convValue * current.factor).toLocaleString('pt-BR', { maximumFractionDigits: 4 })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-[#003B5C] tracking-tighter">Cálculos & Medidas</h2>
          <p className="text-slate-500 mt-2 font-medium">Ferramentas de precisão para o canteiro de obras</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
          <button 
            onClick={() => setActiveTab('TECHNICAL')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'TECHNICAL' ? 'bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Calculadoras Técnicas
          </button>
          <button 
            onClick={() => setActiveTab('CONVERSION')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'CONVERSION' ? 'bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Conversor
          </button>
        </div>
      </div>

      <div className="relative">
        {activeTab === 'TECHNICAL' ? renderTechnical() : renderConversion()}
      </div>

      <div className="bg-blue-50 p-6 rounded-[32px] border border-blue-100 flex items-start gap-4">
        <Info className="text-[#003B5C] shrink-0" size={24} />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-[#003B5C]">Observação Técnica</h4>
          <p className="text-[10px] text-slate-600 leading-relaxed font-medium uppercase tracking-wider">
            Estes cálculos são estimativas baseadas em fórmulas padrão de engenharia civil. 
            Sempre considere uma margem de erro/perda de 5% a 10% para compras de material.
            Para estruturas críticas, siga rigorosamente as especificações do projeto executivo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CalculatorComponent;
