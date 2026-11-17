import React, { useState, useEffect } from 'react';
import { X, Copy, Share2, QrCode, ScanLine, ArrowRight, Check, Camera, Loader2 } from 'lucide-react';

interface AddTrackerDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddTrackerDialog: React.FC<AddTrackerDialogProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'share' | 'enter'>('share');
  const [copied, setCopied] = useState(false);
  
  // Scanning State
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [inputValue, setInputValue] = useState('');

  const myCode = "minjch";

  const handleCopy = () => {
    navigator.clipboard.writeText(myCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const startScan = () => {
      setIsScanning(true);
      setScanStatus('scanning');
  };

  const stopScan = () => {
      setIsScanning(false);
      setScanStatus('idle');
  };

  // Simulate Scanning Process
  useEffect(() => {
      let scanTimer: number;
      let successTimer: number;

      if (scanStatus === 'scanning') {
          // 1. Simulate finding code after 3 seconds
          scanTimer = window.setTimeout(() => {
              setScanStatus('success');
          }, 3000);
      } else if (scanStatus === 'success') {
          // 2. After success, wait 1.5s then close scanner and fill input
          successTimer = window.setTimeout(() => {
              setIsScanning(false);
              setScanStatus('idle');
              setInputValue('TRK92X'); // Simulated detected code
              setActiveTab('enter');
          }, 1500);
      }

      return () => {
          clearTimeout(scanTimer);
          clearTimeout(successTimer);
      };
  }, [scanStatus]);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Dialog Card */}
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col min-h-[500px]">
        
        {/* SCANNER OVERLAY - Conditionally Rendered */}
        {isScanning ? (
            <div className="absolute inset-0 z-20 bg-black flex flex-col animate-in fade-in duration-500">
                {/* Simulated Camera Feed Background */}
                <img 
                    src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=600&auto=format&fit=crop" 
                    className={`absolute inset-0 w-full h-full object-cover opacity-60 transition-all duration-500 ${scanStatus === 'success' ? 'blur-sm scale-105' : ''}`}
                    alt="Camera Feed"
                />
                
                {/* Scanner UI Layer */}
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8">
                     {/* Close Scanner Button */}
                    <button 
                        onClick={stopScan}
                        className="absolute top-6 right-6 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white/80 hover:bg-black/60 transition-colors"
                    >
                        <X size={20} />
                    </button>

                    <h3 className="text-white font-bold text-lg mb-8 drop-shadow-md">
                        {scanStatus === 'success' ? 'QR Code Detected' : 'Scan QR Code'}
                    </h3>

                    {/* Viewfinder Frame */}
                    <div className="relative w-64 h-64">
                        {/* Corners */}
                        <div className={`absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 rounded-tl-xl transition-colors duration-300 ${scanStatus === 'success' ? 'border-[#4ade80]' : 'border-white'}`}></div>
                        <div className={`absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 rounded-tr-xl transition-colors duration-300 ${scanStatus === 'success' ? 'border-[#4ade80]' : 'border-white'}`}></div>
                        <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 rounded-bl-xl transition-colors duration-300 ${scanStatus === 'success' ? 'border-[#4ade80]' : 'border-white'}`}></div>
                        <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 rounded-br-xl transition-colors duration-300 ${scanStatus === 'success' ? 'border-[#4ade80]' : 'border-white'}`}></div>

                        {/* Success Indicator */}
                        {scanStatus === 'success' && (
                             <div className="absolute inset-0 flex items-center justify-center animate-in zoom-in duration-300">
                                 <div className="w-20 h-20 bg-[#4ade80] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(74,222,128,0.6)]">
                                     <Check size={40} className="text-white stroke-[3]" />
                                 </div>
                             </div>
                        )}

                        {/* Scanning Laser Animation */}
                        {scanStatus === 'scanning' && (
                            <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_15px_rgba(192,132,252,0.8)] top-0 animate-[scan_2s_linear_infinite]"></div>
                        )}
                        <style>{`
                            @keyframes scan {
                                0% { top: 0%; opacity: 0; }
                                10% { opacity: 1; }
                                90% { opacity: 1; }
                                100% { top: 100%; opacity: 0; }
                            }
                        `}</style>
                    </div>

                    <p className="text-white/70 text-sm mt-8 text-center max-w-[200px] leading-relaxed">
                        {scanStatus === 'success' 
                            ? 'Redirecting...' 
                            : 'Align the QR code within the frame to scan.'}
                    </p>
                </div>
            </div>
        ) : (
            <>
                {/* Header with Close */}
                <div className="px-6 pt-6 pb-2 flex justify-between items-center">
                    <h2 className="text-xl font-extrabold text-slate-800">Connect Device</h2>
                    <button 
                        onClick={onClose}
                        className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Custom Segmented Control */}
                <div className="px-6 mt-4">
                    <div className="bg-slate-100 p-1 rounded-[77px] flex relative">
                        <button 
                            onClick={() => setActiveTab('share')}
                            className={`flex-1 flex items-center justify-center gap-2 h-[40px] rounded-[77px] text-sm font-bold transition-all duration-300 relative z-10 ${activeTab === 'share' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
                        >
                            <QrCode size={20} />
                            My Code
                        </button>
                        <button 
                            onClick={() => setActiveTab('enter')}
                            className={`flex-1 flex items-center justify-center gap-2 h-[40px] rounded-[77px] text-sm font-bold transition-all duration-300 relative z-10 ${activeTab === 'enter' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
                        >
                            <ScanLine size={20} />
                            Enter Code
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col">
                    {activeTab === 'share' ? (
                        <div className="flex flex-col items-center animate-in slide-in-from-left-4 fade-in duration-300">
                            <p className="text-center text-slate-500 text-sm mb-6 font-medium">
                                Share this code with the person you want to track to establish a connection.
                            </p>

                            {/* QR Code Container */}
                            <div className="relative group cursor-pointer mb-6">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-3xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                                <div className="bg-white p-4 rounded-3xl border border-blue-50 relative shadow-sm">
                                    <img 
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${myCode}&color=4c1d95&bgcolor=ffffff`} 
                                        alt="QR Code" 
                                        className="w-40 h-40 object-contain rounded-xl"
                                    />
                                    {/* Logo Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="bg-white p-1 rounded-full shadow-md">
                                            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Code Display */}
                            <div 
                                onClick={handleCopy}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between mb-6 cursor-pointer hover:bg-blue-50 hover:border-blue-100 transition-colors group"
                            >
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Code</span>
                                    <span className="text-3xl font-black text-slate-800 tracking-[0.2em] font-mono group-hover:text-blue-600 transition-colors">
                                        {myCode}
                                    </span>
                                </div>
                                <div className={`p-2 rounded-full transition-all ${copied ? 'bg-green-100 text-green-600' : 'bg-white text-slate-400 group-hover:text-blue-500 shadow-sm'}`}>
                                    {copied ? <Check size={20} /> : <Copy size={20} />}
                                </div>
                            </div>

                            <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold h-[50px] rounded-[77px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
                                <Share2 size={24} />
                                Share Invitation
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col flex-1 animate-in slide-in-from-right-4 fade-in duration-300">
                            <p className="text-center text-slate-500 text-sm mb-6 font-medium">
                                Enter the 6-digit invitation code from your friend's device.
                            </p>

                            {/* Input Field */}
                            <div className="mb-6">
                                <label className="block text-xs font-bold text-slate-700 mb-2 ml-1">INVITATION CODE</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. minjch"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value.toUpperCase())}
                                    className={`w-full bg-slate-50 border-2 rounded-2xl py-4 px-4 text-center text-2xl font-bold text-slate-800 tracking-widest focus:outline-none focus:bg-white transition-all placeholder:text-slate-300 ${inputValue ? 'border-blue-500 bg-blue-50' : 'border-slate-100 focus:border-blue-400'}`}
                                    maxLength={6}
                                />
                            </div>

                            <button className="w-full bg-slate-800 text-white font-bold h-[50px] rounded-[77px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform mb-4">
                                Connect Device
                                <ArrowRight size={24} />
                            </button>

                            <div className="mt-auto">
                                <div className="relative py-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-100"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="px-2 bg-white text-slate-400 font-medium">OR</span>
                                    </div>
                                </div>

                                <button 
                                    onClick={startScan}
                                    className="w-full bg-blue-50 text-blue-700 font-bold h-[50px] rounded-[77px] flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors"
                                >
                                    <ScanLine size={24} />
                                    Scan QR Code
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </>
        )}
      </div>
    </div>
  );
};

export default AddTrackerDialog;