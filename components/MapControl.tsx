
import React from 'react';
import { MapPin, Navigation, Map as MapIcon, Layers, Satellite, ExternalLink, Camera, Info } from 'lucide-react';
import { Project } from '../types';

interface MapControlProps {
  project: Project;
}

const MapControl: React.FC<MapControlProps> = ({ project }) => {
  const lat = project.lat || -23.5505;
  const lng = project.lng || -46.6333;

  // URL para o Google Maps Embed
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1spt-BR!2sbr!4v${Date.now()}`;

  const openInExternal = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
  };

  const photoPins = project.photos.filter(p => p.lat && p.lng);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <MapIcon className="text-[#003B5C]" /> Geolocalização da Obra
          </h2>
          <p className="text-slate-500 mt-1">Acompanhamento geográfico e registros de campo georreferenciados</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={openInExternal}
            className="flex items-center gap-2 bg-white text-[#003B5C] px-4 py-2 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 transition-all shadow-sm"
          >
            <ExternalLink size={18} /> Abrir no Google Maps
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Left Side: Detail Cards */}
        <div className="space-y-4 lg:col-span-1">
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Endereço da Obra</label>
              <p className="text-sm font-bold text-slate-800 leading-snug">{project.location}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[9px] font-bold text-slate-400 uppercase">Latitude</p>
                <p className="text-xs font-mono font-bold text-slate-800">{lat.toFixed(6)}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[9px] font-bold text-slate-400 uppercase">Longitude</p>
                <p className="text-xs font-mono font-bold text-slate-800">{lng.toFixed(6)}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 space-y-3">
              <div className="flex items-center justify-between">
                 <span className="text-xs font-bold text-slate-500">Registros no Mapa</span>
                 <span className="bg-[#003B5C] text-white text-[10px] font-black px-2 py-0.5 rounded-full">{photoPins.length + 1}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <div className="w-3 h-3 rounded-full bg-[#FF6B00]"></div>
                <span>Canteiro Principal</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <div className="w-3 h-3 rounded-full bg-[#003B5C]"></div>
                <span>Fotos Verificadas</span>
              </div>
            </div>
          </div>

          <div className="bg-[#003B5C] p-5 rounded-3xl text-white shadow-lg space-y-4">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <Navigation size={16} className="text-[#FF6B00]" /> Ações de Campo
            </h4>
            <div className="space-y-2">
              <button className="w-full bg-white/10 hover:bg-white/20 p-3 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between">
                Verificar Perímetro <ExternalLink size={14} />
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 p-3 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between">
                Traçar Rota p/ Obra <Navigation size={14} />
              </button>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-start gap-3">
             <Info size={18} className="text-[#003B5C] shrink-0" />
             <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
               A geolocalização é capturada automaticamente no momento do registro fotográfico para garantir a autenticidade da inspeção técnica.
             </p>
          </div>
        </div>

        {/* Main Content: Map View */}
        <div className="lg:col-span-3 bg-white rounded-[40px] border border-slate-200 shadow-xl overflow-hidden relative min-h-[500px]">
          <div className="absolute top-6 left-6 z-10 flex gap-2">
            <div className="bg-white/90 backdrop-blur-md p-1 rounded-2xl shadow-lg border border-slate-200 flex">
              <button className="p-2 bg-[#003B5C] text-white rounded-xl shadow-md"><MapIcon size={18} /></button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all"><Layers size={18} /></button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all"><Satellite size={18} /></button>
            </div>
          </div>

          <div className="w-full h-full min-h-[500px]">
            <iframe 
              src={mapUrl}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Map Overlay Detail */}
          <div className="absolute bottom-6 right-6 left-6 md:left-auto md:w-80 bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-2xl border border-slate-100">
             <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 bg-[#FF6B00] rounded-xl flex items-center justify-center text-white">
                 <MapPin size={24} />
               </div>
               <div>
                 <h5 className="font-bold text-slate-800 text-sm">{project.name}</h5>
                 <p className="text-[10px] font-bold text-slate-400 uppercase">Canteiro Principal</p>
               </div>
             </div>
             
             <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                   <span className="text-xs font-bold text-slate-500">Última Foto GPS</span>
                   <span className="text-xs font-bold text-slate-800">{photoPins.length > 0 ? new Date(photoPins[0].date).toLocaleDateString('pt-BR') : 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Camera size={14} className="text-[#003B5C]" />
                  <span className="text-xs font-medium text-slate-600">Fotos vinculadas a esta região</span>
                </div>
                <div className="flex -space-x-2 overflow-hidden py-1">
                   {project.photos.slice(0, 5).map((p, i) => (
                     <img key={i} src={p.url} className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" />
                   ))}
                   {project.photos.length > 5 && (
                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 ring-2 ring-white">
                        +{project.photos.length - 5}
                     </div>
                   )}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapControl;
