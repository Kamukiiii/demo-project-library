
import React, { useState, useEffect } from 'react';
import { X, UserPlus, ArrowRight, ScanLine, Check } from 'lucide-react';

interface SOSNoContactDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (code: string) => void;
}

const SOSNoContactDialog: React.FC<SOSNoContactDialogProps> = ({ isOpen, onClose, onConnect }) => {
  const [code, setCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  // Simulate Scanning Process
  useEffect(() => {
    let timer: number;
    if (isScanning) {
        // Simulate finding a code after 2 seconds
        timer = window.setTimeout(() => {
            setCode('TRK92X'); // Mock detected code
            setIsScanning(false);
        }, 2500);
    }
    return () => clearTimeout(timer);
  }, [isScanning]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-6">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col min-h-[400px]">
        
        {isScanning ? (
            /* --- SCANNER OVERLAY --- */
            <div className="absolute inset-0 z-20 bg-black flex flex-col animate-in fade-in duration-300">
                {/* Simulated Camera Feed */}
                <img 
                    src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=600&auto=format&fit=crop" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                    alt="Camera"
                />
                
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
                     <button 
                        onClick={() => setIsScanning(false)}
                        className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white/80 hover:bg-black/60 transition-colors"
                    >
                        <X size={20} />
                    </button>

                    <h3 className="text-white font-bold text-lg mb-8 drop-shadow-md">Align QR Code</h3>

                    {/* Viewfinder */}
                    <div className="relative w-64 h-64 border-2 border-white/30 rounded-3xl overflow-hidden">
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-xl"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-xl"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-xl"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-xl"></div>
                        
                        <div className="absolute left-0 right-0 h-0.5 bg-blue-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] top-0 animate-[scan_2s_linear_infinite]"></div>
                    </div>
                    <style>{`
                        @keyframes scan {
                            0% { top: 0%; opacity: 0; }
                            10% { opacity: 1; }
                            90% { opacity: 1; }
                            100% { top: 100%; opacity: 0; }
                        }
                    `}</style>
                </div>
            </div>
        ) : (
            /* --- NORMAL FORM CONTENT --- */
            <div className="p-6 flex flex-col h-full">
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 mx-auto text-red-500 border border-red-100 shadow-inner">
                    <UserPlus size={32} />
                </div>

                <h2 className="text-xl font-black text-slate-900 text-center mb-2">
                    No Emergency Contacts
                </h2>
                
                <p className="text-slate-500 text-center text-sm font-medium mb-6 leading-relaxed">
                    No one is currently tracking you. To use SOS features, please connect with a friend first.
                </p>
                
                <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-400 uppercase ml-1 mb-2">Friend's Invitation Code</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={code}
                            onChange={(e) => setCode(e.target.value.toUpperCase())}
                            placeholder="Enter Code"
                            maxLength={6}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-lg font-bold text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-center tracking-widest placeholder:font-normal placeholder:tracking-normal uppercase"
                        />
                        <button 
                            onClick={() => setIsScanning(true)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors active:scale-95"
                            title="Scan QR Code"
                        >
                            <ScanLine size={24} />
                        </button>
                    </div>
                </div>

                <button 
                    disabled={code.length < 4}
                    onClick={() => onConnect(code)}
                    className={`w-full h-[50px] rounded-[77px] font-bold text-white flex items-center justify-center gap-2 transition-all mt-auto ${
                        code.length < 4 
                        ? 'bg-slate-300 cursor-not-allowed' 
                        : 'bg-red-500 hover:bg-red-600 active:scale-[0.98]'
                    }`}
                >
                    Connect & Enable SOS <ArrowRight size={24} />
                </button>
            </div>
        )}

      </div>
    </div>
  );
};

export default SOSNoContactDialog;
