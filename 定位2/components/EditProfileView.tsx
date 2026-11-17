import React, { useState } from 'react';
import { ArrowLeft, Camera, User } from 'lucide-react';

interface EditProfileViewProps {
  onBack: () => void;
}

const EditProfileView: React.FC<EditProfileViewProps> = ({ onBack }) => {
  const [name, setName] = useState('Savannah');

  return (
    <div className="h-full flex flex-col relative bg-white font-sans">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-3 bg-white z-20">
         <button 
          onClick={onBack}
          className="w-10 h-10 -ml-2 hover:bg-slate-50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-extrabold text-slate-900">Edit Profile</h1>
      </div>

      <div className="flex-1 px-6 pt-6">
          
          <div className="flex flex-col items-center mb-8">
              <div className="relative">
                  <div className="w-28 h-28 rounded-full bg-[#4ade80] flex items-center justify-center text-white text-5xl font-bold shadow-xl border-4 border-white">
                      {name.charAt(0) || 'U'}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center text-white shadow-md">
                      <Camera size={14} />
                  </button>
              </div>
          </div>

          <div className="space-y-6">
              <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase ml-1 mb-2">Username</label>
                  <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-200 focus-within:border-blue-400 transition-all">
                      <User size={20} className="text-slate-400" />
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="flex-1 bg-transparent border-none outline-none font-bold text-slate-800"
                      />
                  </div>
              </div>
          </div>

          <button 
             onClick={onBack}
             className="w-full mt-10 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold h-[60px] rounded-[77px] active:scale-[0.98] transition-transform"
          >
              Save Changes
          </button>
      </div>
    </div>
  );
};

export default EditProfileView;