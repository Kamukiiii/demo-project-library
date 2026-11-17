
import React from 'react';
import { ArrowLeft, MapPin } from 'lucide-react';

interface SystemLocationSettingsViewProps {
  isOpen: boolean;
  onBack: () => void;
  currentPermissionState: 'always' | 'while_using' | 'ask' | 'deny';
  onSelectionChange: (state: 'always' | 'while_using' | 'ask' | 'deny') => void;
}

const SystemLocationSettingsView: React.FC<SystemLocationSettingsViewProps> = ({ 
    isOpen, 
    onBack,
    currentPermissionState,
    onSelectionChange
}) => {
  if (!isOpen) return null;

  const RadioOption = ({ 
      id, 
      label, 
      value 
  }: { id: string, label: string, value: 'always' | 'while_using' | 'ask' | 'deny' }) => (
      <div 
        className="flex items-center gap-4 py-3 cursor-pointer"
        onClick={() => onSelectionChange(value)}
      >
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${currentPermissionState === value ? 'border-[#3b82f6]' : 'border-slate-400'}`}>
              {currentPermissionState === value && (
                  <div className="w-2.5 h-2.5 bg-[#3b82f6] rounded-full"></div>
              )}
          </div>
          <span className="text-slate-900 text-[15px] font-medium">{label}</span>
      </div>
  );

  return (
    <div className="absolute inset-0 z-[100] bg-white font-sans animate-in slide-in-from-right duration-300">
      {/* System Status Bar Spacer (Simulated) */}
      <div className="h-6 bg-white w-full"></div>

      {/* Header */}
      <div className="flex items-center gap-6 px-4 py-3 border-b border-slate-100">
          <button onClick={onBack} className="text-slate-800">
              <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-normal text-slate-800">Location permission</h1>
      </div>

      {/* Content */}
      <div className="flex flex-col items-center pt-8 px-6">
          
          {/* App Icon */}
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-sm">
             <MapPin size={32} className="fill-white" />
          </div>

          <h2 className="text-xl font-medium text-slate-900 mb-8">Phone Number Tracker</h2>

          <div className="w-full self-start mb-6">
              <p className="text-sm font-medium text-[#3b82f6] mb-6">Location access for this app</p>

              <div className="space-y-1">
                  <RadioOption id="always" label="Allow all the time" value="always" />
                  <RadioOption id="while" label="Allow only while using the app" value="while_using" />
                  <RadioOption id="ask" label="Ask every time" value="ask" />
                  <RadioOption id="deny" label="Don't allow" value="deny" />
              </div>
          </div>

          <div className="w-full bg-slate-100 p-4 rounded-none border-t border-slate-200 mt-auto mb-0 absolute bottom-0 left-0 right-0">
             <div className="flex items-center justify-between mb-2">
                 <span className="text-[15px] text-slate-900 font-medium">Use precise location</span>
                 <div className="w-12 h-7 bg-[#1e88e5] rounded-full relative">
                     <div className="absolute right-0.5 top-0.5 w-6 h-6 bg-white rounded-full shadow-md"></div>
                 </div>
             </div>
             <p className="text-xs text-slate-500 leading-relaxed">
                 When precise location is off, apps can access your approximate location
             </p>
          </div>

      </div>
    </div>
  );
};

export default SystemLocationSettingsView;
