
import React, { useState, useEffect } from 'react';
import { Compass as CompassIcon, MapPin, Navigation, Info, AlertTriangle, Crosshair, RefreshCcw } from 'lucide-react';

const Compass: React.FC = () => {
  const [heading, setHeading] = useState<number>(0);
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [permissionGranted, setPermissionGranted] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Geolocation
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        (err) => {
          console.error("Erro ao obter localização", err);
          setError("Permissão de localização negada ou indisponível.");
        }
      );
    }

    // Device Orientation
    const handleOrientation = (e: DeviceOrientationEvent) => {
      // heading alpha is 0 to 360
      if (e.alpha !== null) {
        // Correcting for different implementations of absolute orientation
        const h = (e as any).webkitCompassHeading || (360 - e.alpha);
        setHeading(h);
      }
      if (e.beta !== null && e.gamma !== null) {
        setTilt({ x: e.gamma, y: e.beta });
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const requestPermission = () => {
    // Required for iOS
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      (DeviceOrientationEvent as any).requestPermission()
        .then((permissionState: string) => {
          if (permissionState === 'granted') {
            setPermissionGranted(true);
            setError(null);
          }
        })
        .catch(console.error);
    } else {
      // For non-iOS that supports it
      setPermissionGranted(true);
    }
  };

  const getCardinalDirection = (deg: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Bússola Técnica</h2>
          <p className="text-slate-500 mt-1">Ferramenta de orientação solar e posicionamento geográfico</p>
        </div>
        {!permissionGranted && (
          <button 
            onClick={requestPermission}
            className="bg-[#003B5C] text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:bg-[#002D47] transition-all flex items-center gap-2"
          >
            <RefreshCcw size={18} /> Ativar Sensores
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual Compass Card */}
        <div className="bg-[#003B5C] rounded-3xl p-10 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="w-full h-full border-[1px] border-white/50 rounded-full scale-150"></div>
             <div className="w-full h-full border-[1px] border-white/30 rounded-full scale-125 absolute top-0"></div>
          </div>

          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Compass Base */}
            <div className="absolute inset-0 rounded-full border-4 border-white/20 flex items-center justify-center">
               <div className="w-full h-full rounded-full border border-white/10 flex items-center justify-center rotate-45">
                 <div className="w-[1px] h-full bg-white/20"></div>
                 <div className="h-[1px] w-full bg-white/20 absolute"></div>
               </div>
            </div>

            {/* Labels */}
            <div className="absolute inset-0 flex flex-col justify-between py-2 items-center font-black text-white/40 text-lg">
              <span>N</span>
              <span>S</span>
            </div>
            <div className="absolute inset-0 flex justify-between px-2 items-center font-black text-white/40 text-lg">
              <span>W</span>
              <span>E</span>
            </div>

            {/* Rotating Part */}
            <div 
              className="absolute inset-0 transition-transform duration-100 ease-out"
              style={{ transform: `rotate(${-heading}deg)` }}
            >
              {/* Compass Ring */}
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.2" />
                {[...Array(36)].map((_, i) => (
                  <line 
                    key={i}
                    x1="50" y1="5" x2="50" y2={i % 9 === 0 ? "12" : "8"}
                    stroke="white" 
                    strokeWidth={i % 9 === 0 ? "1" : "0.5"}
                    strokeOpacity={i % 9 === 0 ? "0.8" : "0.4"}
                    transform={`rotate(${i * 10} 50 50)`}
                  />
                ))}
              </svg>

              {/* Needle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-[80%] flex flex-col justify-between">
                 <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[40px] border-b-[#FF6B00]"></div>
                 <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[40px] border-t-white/80"></div>
              </div>
            </div>
            
            {/* Center Cap */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#002D47] rounded-full border-2 border-[#FF6B00] shadow-xl z-10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="mt-8 text-center text-white">
            <p className="text-5xl font-black tracking-tighter">{Math.round(heading)}°</p>
            <p className="text-xl font-bold text-[#FF6B00] uppercase tracking-widest mt-1">{getCardinalDirection(heading)}</p>
          </div>
        </div>

        {/* Technical Info Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
              <MapPin size={16} className="text-[#003B5C]" /> Coordenadas de Campo
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Latitude</p>
                <p className="text-lg font-mono font-bold text-slate-800">{coords ? coords.lat.toFixed(6) : '--.------'}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Longitude</p>
                <p className="text-lg font-mono font-bold text-slate-800">{coords ? coords.lng.toFixed(6) : '--.------'}</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-[#003B5C]/5 rounded-2xl border border-[#003B5C]/10 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <Navigation size={20} className="text-[#003B5C]" />
                 <span className="text-sm font-bold text-slate-700">Azimute Real</span>
               </div>
               <span className="text-xl font-mono font-black text-[#003B5C]">{Math.round(heading)}°</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Crosshair size={16} className="text-[#FF6B00]" /> Nível Digital (Inclinação)
            </h3>
            
            <div className="flex items-center justify-center h-40 relative">
               {/* Bubble Level Visual */}
               <div className="w-32 h-32 border-2 border-slate-200 rounded-full flex items-center justify-center">
                  <div className="w-16 h-16 border border-slate-100 rounded-full absolute"></div>
                  <div className="w-1 h-32 bg-slate-100 absolute"></div>
                  <div className="h-1 w-32 bg-slate-100 absolute"></div>
                  
                  {/* The Bubble */}
                  <div 
                    className="w-6 h-6 bg-[#FF6B00] rounded-full shadow-lg shadow-orange-500/30 transition-all duration-75 ease-out"
                    style={{ 
                      transform: `translate(${Math.min(Math.max(tilt.x, -45), 45)}px, ${Math.min(Math.max(tilt.y, -45), 45)}px)` 
                    }}
                  ></div>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
               <div className="text-center">
                 <p className="text-[10px] font-bold text-slate-400 uppercase">Eixo X</p>
                 <p className="text-lg font-bold text-slate-800">{Math.round(tilt.x)}°</p>
               </div>
               <div className="text-center">
                 <p className="text-[10px] font-bold text-slate-400 uppercase">Eixo Y</p>
                 <p className="text-lg font-bold text-slate-800">{Math.round(tilt.y)}°</p>
               </div>
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-start gap-3">
             <AlertTriangle size={20} className="text-orange-600 shrink-0" />
             <div className="space-y-1">
               <p className="text-xs font-bold text-orange-800">Uso Profissional</p>
               <p className="text-[10px] text-orange-700 leading-relaxed">
                 A precisão depende dos sensores do hardware. Para vistorias críticas, utilize instrumentos certificados e calibrados.
               </p>
             </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm">
          <Info size={18} />
          <span className="font-medium">{error}</span>
        </div>
      )}
    </div>
  );
};

export default Compass;
