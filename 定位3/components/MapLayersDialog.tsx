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
      bgClass: 'family-map-art',
      image: ''
    },
    { 
      id: 'dark', 
      name: 'Dark', 
      // Simulated Dark Map Pattern
      bgClass: 'family-map-art is-dark',
      image: ''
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
    <div className="family-map-layers circle-theme absolute inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Dialog Content */}
      <div className="family-map-layers-panel w-full rounded-t-[20px] p-5 pb-8 relative z-10 animate-in slide-in-from-bottom duration-300">
         
         <div className="flex justify-between items-center mb-6">
             <div className="w-8"></div> {/* Spacer to center title visually */}
             <h2 className="text-xl font-extrabold">Map layers</h2>
             <button 
                onClick={onClose} 
                className="p-2 -mr-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
             >
                 <X size={24} />
             </button>
         </div>

         <div className="grid grid-cols-3 gap-3">
             {layers.map((layer) => (
                 <button
                    type="button"
                    key={layer.id} 
                    aria-pressed={selectedLayer === layer.id}
                    className="flex w-full flex-col items-center gap-3 cursor-pointer group"
                    onClick={() => {
                        if (onSelectLayer) onSelectLayer(layer.id as any);
                        // Optional: close on select or keep open
                        // onClose(); 
                    }}
                 >
                     <div className={`family-map-layer-preview relative w-full aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedLayer === layer.id ? 'is-selected' : ''}`}>
                         {layer.image ? <img src={layer.image} alt="" className="w-full h-full object-cover" /> : <div className={layer.bgClass} aria-hidden="true" />}
                     </div>
                     <span className={`text-xs font-bold ${selectedLayer === layer.id ? 'text-[var(--circle-accent-deep)]' : 'text-[var(--circle-muted)]'}`}>
                         {layer.name}
                     </span>
                 </button>
             ))}
         </div>
      </div>
    </div>
  );
};

export default MapLayersDialog;
