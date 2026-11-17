import React from 'react';
import { X } from 'lucide-react';

interface MapLayersDialogProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLayer?: 'light' | 'dark' | 'satellite';
  onSelectLayer?: (layer: 'light' | 'dark' | 'satellite') => void;
}

const MapLayersDialog: React.FC<MapLayersDialogProps> = ({ 
  isOpen, 
  onClose, 
  selectedLayer = 'light', 
  onSelectLayer 
}) => {
  if (!isOpen) return null;

  const layers = [
    { 
      id: 'light', 
      name: 'Light', 
      // Simulated Light Map Pattern
      bgClass: 'bg-[#e0f2fe]',
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' 
    },
    { 
      id: 'dark', 
      name: 'Dark', 
      // Simulated Dark Map Pattern
      bgClass: 'bg-[#1e293b]',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    { 
      id: 'satellite', 
      name: 'Satellite', 
      // Simulated Satellite Pattern
      bgClass: 'bg-[#3f6212]',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Dialog Content */}
      <div className="bg-white w-full rounded-t-2xl p-8 pb-10 relative z-10 shadow-2xl animate-in slide-in-from-bottom duration-300">
         
         <div className="flex justify-between items-center mb-8">
             <div className="w-8"></div> {/* Spacer to center title visually */}
             <h2 className="text-xl font-extrabold text-slate-800">Map Layers</h2>
             <button 
                onClick={onClose} 
                className="p-2 -mr-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
             >
                 <X size={24} />
             </button>
         </div>

         <div className="grid grid-cols-3 gap-4">
             {layers.map((layer) => (
                 <div 
                    key={layer.id} 
                    className="flex flex-col items-center gap-3 cursor-pointer group"
                    onClick={() => {
                        if (onSelectLayer) onSelectLayer(layer.id as any);
                        // Optional: close on select or keep open
                        // onClose(); 
                    }}
                 >
                     <div className={`
                        relative w-full aspect-square rounded-2xl overflow-hidden border-2 transition-all shadow-sm
                        ${selectedLayer === layer.id ? 'border-blue-500 ring-4 ring-blue-500/20 scale-105' : 'border-slate-100 group-hover:border-blue-300'}
                     `}>
                         <div className={`absolute inset-0 ${layer.bgClass} opacity-20`}></div>
                         <img 
                            src={layer.image} 
                            alt={layer.name} 
                            className={`w-full h-full object-cover transition-transform duration-700 ${layer.id === 'dark' ? 'grayscale brightness-50 contrast-125' : ''} ${layer.id === 'light' ? 'opacity-60 saturate-150' : ''}`}
                         />
                         {selectedLayer === layer.id && (
                             <div className="absolute inset-0 border-[3px] border-blue-500 rounded-2xl pointer-events-none"></div>
                         )}
                     </div>
                     <span className={`text-sm font-bold ${selectedLayer === layer.id ? 'text-blue-500' : 'text-slate-600'}`}>
                         {layer.name}
                     </span>
                 </div>
             ))}
         </div>
      </div>
    </div>
  );
};

export default MapLayersDialog;