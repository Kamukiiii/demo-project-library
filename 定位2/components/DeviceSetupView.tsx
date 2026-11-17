import React, { useRef, useState } from 'react';
import { Camera, UserRound, ArrowRight, Image as ImageIcon } from 'lucide-react';

interface DeviceSetupViewProps {
  onComplete: (name: string, avatar: { color: string; icon: string | null; customImage?: string | null }) => void;
}

const FIGMA_ASSETS = {
  main: 'https://www.figma.com/api/mcp/asset/8159a632-babc-4aeb-9947-1774b584b0c7/682c0.png',
  green: 'https://www.figma.com/api/mcp/asset/8159a632-babc-4aeb-9947-1774b584b0c7/96927.png',
  pink: 'https://www.figma.com/api/mcp/asset/8159a632-babc-4aeb-9947-1774b584b0c7/5f817.png',
  purple: 'https://www.figma.com/api/mcp/asset/8159a632-babc-4aeb-9947-1774b584b0c7/3b783.png',
};

const AVATARS = [
  { id: 'main', label: 'Avatar 1', color: 'bg-[#c9f0db]', icon: null, image: FIGMA_ASSETS.main },
  { id: 'green', label: 'Avatar 2', color: 'bg-[#9cebc7]', icon: null, image: FIGMA_ASSETS.green },
  { id: 'pink', label: 'Avatar 3', color: 'bg-[#fed4f5]', icon: null, image: FIGMA_ASSETS.pink },
  { id: 'purple', label: 'Avatar 4', color: 'bg-[#dfd6fd]', icon: null, image: FIGMA_ASSETS.purple },
];

const DeviceSetupView: React.FC<DeviceSetupViewProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentAvatar = AVATARS[currentIndex];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setCustomImage(e.target?.result as string);
      setShowImagePicker(false);
    };
    reader.readAsDataURL(file);
  };

  const openFilePicker = (capture = false) => {
    if (!fileInputRef.current) return;
    if (capture) fileInputRef.current.setAttribute('capture', 'environment');
    else fileInputRef.current.removeAttribute('capture');
    fileInputRef.current.click();
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value.replace(/[\u{1F300}-\u{1FAFF}]/gu, ''));
  };

  const handleComplete = () => {
    if (name.trim().length < 2) return;
    onComplete(name.trim(), {
      color: currentAvatar.color,
      icon: customImage ? null : currentAvatar.icon,
      customImage,
    });
  };

  return (
    <div className="h-full flex flex-col bg-[#f9f9fa] font-sans relative overflow-hidden animate-in fade-in duration-300">
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="px-4 pt-6 pb-8">
          <div className="flex items-center gap-2 h-7">
            <div className="w-[26px] h-[26px] rounded-[8px] bg-[#1176ff] text-white flex items-center justify-center"><UserRound size={16} strokeWidth={2.5} /></div>
            <h1 className="text-[22px] leading-7 font-semibold text-[#161616]">Set your profile</h1>
          </div>

          <div className="mt-7 flex flex-col items-center">
            <div className="relative w-[134px] h-[134px]">
              <div className={`w-[122px] h-[122px] rounded-full overflow-hidden ${customImage ? 'bg-slate-100' : currentAvatar.color}`}>
                {customImage ? <img src={customImage} alt="Custom avatar" className="w-full h-full object-cover" /> : <img src={currentAvatar.image} alt="Selected avatar" className="w-full h-full object-cover" />}
              </div>
              <button type="button" aria-label="Choose avatar image" onClick={() => setShowImagePicker(true)} className="absolute right-0 bottom-3 w-9 h-9 rounded-full bg-[#1176ff] border-2 border-white text-white flex items-center justify-center shadow-sm active:scale-95"><Camera size={16} /></button>
            </div>

            <div className="w-full flex items-center justify-center gap-2">
              {AVATARS.map((avatar, index) => {
                const selected = index === currentIndex && !customImage;
                return <button type="button" key={avatar.id} aria-label={avatar.label} onClick={() => { setCurrentIndex(index); setCustomImage(null); }} className={`w-[76px] h-[76px] shrink-0 rounded-[20px] p-[7px] flex items-center justify-center ${selected ? 'border-2 border-[#1176ff] bg-blue-50' : 'bg-white'}`}><span className={`w-[60px] h-[60px] rounded-full overflow-hidden ${avatar.color}`}><img src={avatar.image} alt="" className="w-full h-full object-cover" /></span></button>;
              })}
            </div>
          </div>

          <div className="mt-7">
            <label htmlFor="device-name" className="block text-[16px] leading-[22px] font-medium text-[#161616] mb-3">Username <span className="text-[#ff6d6d]">*</span></label>
            <div className="h-[52px] rounded-[16px] bg-white flex items-center px-4">
              <UserRound size={18} className="text-[#1176ff] mr-3" />
              <input id="device-name" value={name} onChange={handleNameChange} placeholder="eg.Bob" className="w-full bg-transparent outline-none text-[16px] font-medium text-[#161616] placeholder:text-[#aeaeae]" />
            </div>
          </div>
        </div>
      </div>

      <div className="shrink-0 bg-[#f9f9fa] px-0 pt-4 pb-4">
        <button type="button" disabled={name.trim().length < 2} onClick={handleComplete} className={`mx-4 h-12 w-[calc(100%-32px)] rounded-full flex items-center justify-center gap-1 text-[18px] font-semibold ${name.trim().length >= 2 ? 'bg-[#1176ff] text-white' : 'bg-[#b4d2fb] text-white'}`}>Continue <ArrowRight size={24} /></button>
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
      {showImagePicker && <div className="absolute inset-0 z-50 flex items-end" onClick={() => setShowImagePicker(false)}><div className="absolute inset-0 bg-black/50" /><div className="relative w-full bg-white rounded-t-[24px] p-5" onClick={(e) => e.stopPropagation()}><div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-5" /><h3 className="text-lg font-bold text-slate-900 text-center mb-5">Choose Avatar Source</h3><button type="button" onClick={() => openFilePicker(false)} className="w-full flex items-center gap-4 p-4 bg-slate-50 rounded-2xl text-left"><ImageIcon className="text-blue-600" /><span className="font-bold text-slate-900">Choose from Gallery</span></button><button type="button" onClick={() => openFilePicker(true)} className="w-full flex items-center gap-4 p-4 mt-3 bg-slate-50 rounded-2xl text-left"><Camera className="text-cyan-600" /><span className="font-bold text-slate-900">Take a Photo</span></button><button type="button" onClick={() => setShowImagePicker(false)} className="w-full mt-4 py-4 bg-slate-100 rounded-xl font-bold text-slate-600">Cancel</button></div></div>}
    </div>
  );
};

export default DeviceSetupView;
