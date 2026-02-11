
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Camera, Filter, Plus, MapPin, Calendar, User, X, 
  Image as ImageIcon, MessageSquare, ClipboardCheck, 
  Navigation, Tag, CheckCircle2, AlertCircle, Play, Pause, 
  RotateCcw, ChevronLeft, ChevronRight, Zap
} from 'lucide-react';
import { Project, PhotoEntry } from '../types';

interface PhotoLogProps {
  project: Project;
  onAddPhoto: (photo: PhotoEntry) => void;
}

const QUICK_TAGS = [
  "Em conformidade",
  "Aguardando cura",
  "Atraso de material",
  "Erro de execução",
  "Material recebido",
  "Área liberada"
];

const PhotoLog: React.FC<PhotoLogProps> = ({ project, onAddPhoto }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTimeLapseOpen, setIsTimeLapseOpen] = useState(false);
  const [useGeo, setUseGeo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Time-lapse states
  const [timeLapseIndex, setTimeLapseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [newPhoto, setNewPhoto] = useState({
    stage: 'Alvenaria',
    description: '',
    technicalNotes: '',
    date: new Date().toISOString().split('T')[0],
    url: 'https://picsum.photos/seed/' + Math.random() + '/800/600'
  });

  // Sort photos for time-lapse
  const sortedPhotos = useMemo(() => {
    return [...project.photos].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [project.photos]);

  // Time-lapse Animation Logic
  useEffect(() => {
    let interval: number;
    if (isPlaying && isTimeLapseOpen) {
      interval = window.setInterval(() => {
        setTimeLapseIndex((prev) => {
          if (prev >= sortedPhotos.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 600); // 600ms per frame
    }
    return () => clearInterval(interval);
  }, [isPlaying, isTimeLapseOpen, sortedPhotos.length]);

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const today = new Date().toISOString().split('T')[0];
    if (newPhoto.date > today) {
      setError("A data da foto não pode ser superior à data de hoje.");
      return;
    }

    const entry: PhotoEntry = {
      id: 'ph-' + Date.now(),
      url: newPhoto.url,
      date: newPhoto.date,
      stage: newPhoto.stage,
      description: newPhoto.description,
      technicalNotes: newPhoto.technicalNotes,
      responsible: 'Eng. Roberto Silva',
      lat: useGeo ? -23.5505 : undefined,
      lng: useGeo ? -46.6333 : undefined
    };

    onAddPhoto(entry);
    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setNewPhoto({
      stage: 'Alvenaria',
      description: '',
      technicalNotes: '',
      date: new Date().toISOString().split('T')[0],
      url: 'https://picsum.photos/seed/' + Math.random() + '/800/600'
    });
    setUseGeo(false);
    setError(null);
  };

  const addTag = (tag: string) => {
    setNewPhoto(prev => ({
      ...prev,
      technicalNotes: prev.technicalNotes 
        ? `${prev.technicalNotes}. ${tag}`.trim()
        : tag
    }));
  };

  const openTimeLapse = () => {
    if (sortedPhotos.length > 0) {
      setTimeLapseIndex(0);
      setIsTimeLapseOpen(true);
      setIsPlaying(true);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Diário Visual</h2>
          <p className="text-slate-500 mt-2 font-medium">Cronologia fotográfica de inspeção</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={openTimeLapse}
            disabled={sortedPhotos.length < 2}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#003B5C] text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-[#002D47] transition-all disabled:opacity-50 disabled:grayscale active:scale-95"
          >
            <Play size={20} fill="currentColor" /> Time-lapse
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#FF6B00] text-white px-6 py-3.5 rounded-2xl shadow-xl shadow-orange-500/20 hover:shadow-2xl transition-all font-black active:scale-95"
          >
            <Plus size={22} /> Adicionar
          </button>
        </div>
      </div>

      {/* Tabs / Filters - Scrollable on mobile */}
      <div className="flex items-center gap-3 bg-white p-2.5 rounded-[32px] border border-slate-100 shadow-sm overflow-x-auto no-scrollbar touch-pan-x">
        <button className="px-6 py-3 bg-[#003B5C] text-white rounded-2xl font-black text-xs uppercase tracking-widest whitespace-nowrap shadow-md">Todas</button>
        <button className="px-6 py-3 text-slate-400 hover:text-[#003B5C] hover:bg-slate-50 rounded-2xl font-black text-xs uppercase tracking-widest transition-colors whitespace-nowrap">Estrutura</button>
        <button className="px-6 py-3 text-slate-400 hover:text-[#003B5C] hover:bg-slate-50 rounded-2xl font-black text-xs uppercase tracking-widest transition-colors whitespace-nowrap">Alvenaria</button>
        <button className="px-6 py-3 text-slate-400 hover:text-[#003B5C] hover:bg-slate-50 rounded-2xl font-black text-xs uppercase tracking-widest transition-colors whitespace-nowrap">Acabamento</button>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {project.photos.length === 0 ? (
          <div className="col-span-full py-24 text-center bg-white rounded-[40px] border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Camera size={40} />
            </div>
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Nenhum registro</h3>
            <p className="text-slate-500 mt-2 font-medium">Inicie o acompanhamento enviando a primeira foto.</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-8 bg-[#FF6B00]/10 text-[#FF6B00] px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#FF6B00] hover:text-white transition-all"
            >
              Capturar Foto Agora
            </button>
          </div>
        ) : (
          project.photos.map((photo) => (
            <div key={photo.id} className="group bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={photo.url} alt={photo.description} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute top-4 left-4 bg-[#003B5C]/80 backdrop-blur-md text-white text-[9px] px-3 py-1.5 rounded-xl font-black uppercase tracking-[0.15em] flex items-center gap-1.5 shadow-lg">
                  <ClipboardCheck size={12} /> {photo.stage}
                </div>
                {photo.lat && (
                  <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white text-[9px] px-3 py-1.5 rounded-xl font-black uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
                    <Navigation size={12} fill="currentColor" /> GPS OK
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    <Calendar size={14} className="text-[#FF6B00]" /> {new Date(photo.date).toLocaleDateString('pt-BR')}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    <User size={14} /> {photo.responsible.split(' ')[1]}
                  </div>
                </div>
                
                <h4 className="text-slate-800 text-lg font-black leading-tight mb-4 tracking-tight">
                  {photo.description}
                </h4>

                {photo.technicalNotes && (
                  <div className="mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 italic">
                    <p className="text-[9px] font-black text-[#003B5C] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                      <MessageSquare size={14} /> Nota Técnica
                    </p>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      "{photo.technicalNotes}"
                    </p>
                  </div>
                )}

                <div className="pt-5 border-t border-slate-50 flex justify-between items-center mt-auto">
                  <button className="text-[#003B5C] text-xs font-black uppercase tracking-widest hover:text-[#FF6B00] transition-colors">Detalhes</button>
                  <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                     <CheckCircle2 size={12} /> <span className="text-[10px] font-black uppercase">Verificada</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Time-lapse Modal - Fullscreen Experience */}
      {isTimeLapseOpen && sortedPhotos.length > 0 && (
        <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col animate-in fade-in duration-500 overflow-hidden">
          <div className="p-6 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
            <div className="flex items-center gap-4">
              <div className="bg-[#FF6B00] p-2.5 rounded-xl shadow-lg shadow-orange-500/30">
                <Play size={24} className="text-white" fill="currentColor" />
              </div>
              <div className="hidden sm:block">
                <h3 className="text-white font-black uppercase tracking-widest text-sm">SQUAD Time-lapse</h3>
                <p className="text-slate-400 text-xs font-bold">{project.name}</p>
              </div>
            </div>
            <button 
              onClick={() => { setIsTimeLapseOpen(false); setIsPlaying(false); }}
              className="p-3.5 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-all active:scale-90"
            >
              <X size={28} />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center p-2 sm:p-6">
            <div className="relative w-full max-w-6xl aspect-video sm:aspect-auto sm:h-[70vh] rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 bg-black group">
              <img 
                src={sortedPhotos[timeLapseIndex].url} 
                className="w-full h-full object-contain sm:object-cover transition-opacity duration-300" 
                alt="Frame" 
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 bg-gradient-to-t from-black/95 via-black/50 to-transparent">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-3">
                    <span className="bg-[#FF6B00] text-white text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-[0.2em] shadow-lg">
                      {sortedPhotos[timeLapseIndex].stage}
                    </span>
                    <h4 className="text-white text-2xl md:text-4xl font-black tracking-tight drop-shadow-lg">
                      {sortedPhotos[timeLapseIndex].description}
                    </h4>
                    <p className="text-blue-200 flex items-center gap-2 text-sm font-bold tracking-wide">
                      <Calendar size={18} className="text-[#FF6B00]" /> 
                      {new Date(sortedPhotos[timeLapseIndex].date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div className="h-12 w-[2px] bg-white/10 hidden md:block"></div>
                    <div>
                      <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Progresso Diário</p>
                      <p className="text-white text-4xl font-black tabular-nums">{timeLapseIndex + 1}<span className="text-white/20 text-xl font-medium">/{sortedPhotos.length}</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls Bar - Optimized for Thumb Reach */}
          <div className="bg-slate-900/90 backdrop-blur-3xl border-t border-white/5 p-6 md:p-10 pb-12 sm:pb-10">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="relative h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer group/timeline">
                <div 
                  className="absolute top-0 left-0 h-full bg-[#FF6B00] transition-all duration-300 shadow-[0_0_20px_rgba(255,107,0,0.6)]"
                  style={{ width: `${((timeLapseIndex + 1) / sortedPhotos.length) * 100}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-8">
                  <button 
                    onClick={() => setTimeLapseIndex(Math.max(0, timeLapseIndex - 1))}
                    className="p-3 text-white/50 hover:text-white transition-colors active:scale-90"
                  >
                    <ChevronLeft size={40} strokeWidth={3} />
                  </button>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-20 h-20 bg-[#FF6B00] rounded-[32px] flex items-center justify-center text-white shadow-2xl shadow-orange-500/40 hover:scale-110 active:scale-90 transition-all"
                  >
                    {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1.5" />}
                  </button>
                  <button 
                    onClick={() => setTimeLapseIndex(Math.min(sortedPhotos.length - 1, timeLapseIndex + 1))}
                    className="p-3 text-white/50 hover:text-white transition-colors active:scale-90"
                  >
                    <ChevronRight size={40} strokeWidth={3} />
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-8">
                  <button 
                    onClick={() => { setTimeLapseIndex(0); setIsPlaying(true); }}
                    className="flex items-center gap-3 text-slate-400 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-colors"
                  >
                    <RotateCcw size={20} /> Reiniciar
                  </button>
                  <div className="flex items-center gap-2.5 text-[#FF6B00] font-black text-[10px] uppercase tracking-widest bg-orange-500/10 px-4 py-2 rounded-2xl border border-orange-500/20 shadow-lg">
                    <Zap size={18} fill="currentColor" /> Live Preview
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Modal - Full height on mobile */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center md:p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full h-full md:h-auto md:max-w-lg md:rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-400 flex flex-col">
            <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3 tracking-tighter">
                <Camera className="text-[#003B5C]" /> Novo Registro
              </h3>
              <button 
                onClick={() => { setIsModalOpen(false); setError(null); }} 
                className="p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-colors text-slate-500 active:scale-90"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddPhoto} className="p-6 md:p-8 space-y-6 flex-1 overflow-y-auto">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-wider animate-in shake duration-300">
                  <AlertCircle size={20} />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Etapa Atual</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold focus:ring-4 focus:ring-[#003B5C]/5 outline-none transition-all appearance-none cursor-pointer"
                    value={newPhoto.stage}
                    onChange={e => setNewPhoto({...newPhoto, stage: e.target.value})}
                  >
                    <option>Fundação</option>
                    <option>Estrutura</option>
                    <option>Alvenaria</option>
                    <option>Elétrica</option>
                    <option>Hidráulica</option>
                    <option>Acabamento</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Data do Evento</label>
                  <div className="relative">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-[#FF6B00] pointer-events-none" size={20} />
                    <input 
                      type="date"
                      required
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-5 py-4 text-sm font-bold focus:ring-4 focus:ring-[#003B5C]/5 outline-none transition-all"
                      value={newPhoto.date}
                      onChange={e => setNewPhoto({...newPhoto, date: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Descrição do Registro</label>
                <input 
                  type="text" 
                  required
                  placeholder="O que está sendo registrado?"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold focus:ring-4 focus:ring-[#003B5C]/5 outline-none transition-all"
                  value={newPhoto.description}
                  onChange={e => setNewPhoto({...newPhoto, description: e.target.value})}
                />
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/30">
                <input 
                  type="checkbox" 
                  id="useGeo"
                  className="w-6 h-6 text-[#003B5C] border-slate-200 rounded-lg focus:ring-[#003B5C] cursor-pointer"
                  checked={useGeo}
                  onChange={e => setUseGeo(e.target.checked)}
                />
                <label htmlFor="useGeo" className="text-xs font-black text-[#003B5C] uppercase tracking-widest cursor-pointer select-none">
                  Ativar Geolocalização (GPS)
                </label>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Observações Técnicas</label>
                  <span className="text-[9px] font-black text-slate-400 tracking-widest">{newPhoto.technicalNotes.length}/500</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {QUICK_TAGS.map(tag => (
                    <button 
                      key={tag}
                      type="button"
                      onClick={() => addTag(tag)}
                      className="text-[9px] font-black text-[#003B5C] bg-white border border-slate-200 px-3 py-1.5 rounded-xl hover:border-[#FF6B00] hover:text-[#FF6B00] transition-all flex items-center gap-2 active:scale-95"
                    >
                      <Tag size={12} /> {tag}
                    </button>
                  ))}
                </div>

                <textarea 
                  rows={4}
                  maxLength={500}
                  placeholder="Anotações adicionais, pendências ou materiais..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-6 py-5 text-sm font-medium focus:ring-4 focus:ring-[#003B5C]/5 outline-none resize-none leading-relaxed transition-all"
                  value={newPhoto.technicalNotes}
                  onChange={e => setNewPhoto({...newPhoto, technicalNotes: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:flex-1 px-8 py-5 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all active:scale-95"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="w-full sm:flex-[2] px-8 py-5 bg-[#003B5C] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-blue-900/20 hover:bg-[#002D47] transition-all active:scale-95"
                >
                  Confirmar Registro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoLog;
