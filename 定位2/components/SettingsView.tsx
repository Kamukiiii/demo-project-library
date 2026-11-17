
import React from 'react';
import { 
  ArrowLeft, ChevronRight,
  BookOpen, UserRoundCog, Globe2, Star, Edit2, Crown, BellRing, ScrollText, LockKeyhole, KeyRound
} from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  onNavigateToPermissions: () => void;
  onNavigateToGuide: () => void;
  onNavigateToManageTracker: () => void;
  onNavigateToNotificationSettings: () => void;
  onNavigateToPremium?: () => void;
  onNavigateToEditProfile: () => void;
  userProfile?: { name: string, avatar: { color: string, icon: string | null } };
  isPremium?: boolean; // 新增会员状态控制
}

const SettingsView: React.FC<SettingsViewProps> = ({ 
  onBack, 
  onNavigateToPermissions, 
  onNavigateToGuide, 
  onNavigateToManageTracker,
  onNavigateToNotificationSettings,
  onNavigateToPremium,
  onNavigateToEditProfile,
  userProfile,
  isPremium = false // 默认非会员
}) => {

  const SettingItem = ({ icon: Icon, label, onClick, colorClass = "text-slate-600" }: any) => (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between px-4 py-3.5 bg-white text-left cursor-pointer active:bg-slate-50 transition-colors"
    >
      <span className="flex items-center gap-3.5">
        <span className={`w-9 h-9 flex items-center justify-center ${colorClass}`}>
          <Icon size={19} strokeWidth={2.1} />
        </span>
        <span className="font-bold text-slate-700 text-sm">{label}</span>
      </span>
      <ChevronRight size={17} className="text-slate-300" />
    </button>
  );

  return (
    <div className="h-full flex flex-col relative bg-[#f7faff] font-sans">
      
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3 z-20">
         <button 
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-white rounded-full flex items-center justify-center text-slate-800 shadow-sm active:scale-95 transition-transform"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-extrabold text-slate-900">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8">
        <div
          onClick={onNavigateToPremium}
          className={`rounded-[24px] p-4 border cursor-pointer active:scale-[0.98] transition-transform mb-4 ${
            isPremium
              ? 'bg-gradient-to-r from-[#eff6ff] to-[#ecfeff] border-blue-100 shadow-[0_8px_24px_rgba(14,165,233,0.10)]'
              : 'bg-gradient-to-r from-[#2563eb] to-[#06b6d4] border-blue-300/30 shadow-[0_10px_28px_rgba(37,99,235,0.20)]'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                isPremium ? 'bg-white text-blue-600' : 'bg-white/20 text-white'
              }`}>
                <Crown size={20} className={isPremium ? 'fill-blue-600/15' : 'fill-white/20'} />
              </div>
              <div>
                <div className={`text-[14px] font-extrabold ${isPremium ? 'text-slate-900' : 'text-white'}`}>
                  {isPremium ? 'Premium Active' : 'Upgrade to Premium'}
                </div>
                <div className={`text-[11px] font-semibold mt-0.5 ${isPremium ? 'text-slate-600' : 'text-white/90'}`}>
                  {isPremium ? 'Enjoy all Pro features.' : 'Unlock unlimited tracking & alerts.'}
                </div>
              </div>
            </div>
            <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
              isPremium ? 'bg-white text-blue-600' : 'bg-white/20 text-white'
            }`}>
              <ChevronRight size={18} />
            </div>
          </div>
        </div>

         {/* Profile Section (Dynamic) */}
         <div className={`rounded-[24px] p-4 border mb-5 relative overflow-hidden flex items-center justify-between transition-all ${
            isPremium 
            ? 'bg-white border-blue-100 shadow-sm' 
            : 'bg-white border-slate-100 shadow-sm'
         }`}>
             <div className="flex items-center gap-4">
                 <div className="relative">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md border-4 border-white ${userProfile?.avatar.color || 'bg-gradient-to-br from-[#2563eb] to-[#06b6d4]'}`}>
                        {userProfile?.avatar.icon ? (
                            <span className="text-3xl drop-shadow-sm filter">{userProfile.avatar.icon}</span>
                        ) : (
                            <span>{userProfile?.name.charAt(0) || 'S'}</span>
                        )}
                    </div>
                    <button 
                        onClick={onNavigateToEditProfile}
                        className="absolute bottom-0 right-0 w-6 h-6 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center text-white shadow-sm active:scale-95 transition-transform"
                    >
                        <Edit2 size={10} />
                    </button>
                 </div>
                 <div>
                     <h2 className="font-extrabold text-slate-900 text-lg max-w-[120px] truncate">{userProfile?.name || 'Savannah'}</h2>
                     <p className={`text-xs font-bold mt-1 px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                        isPremium 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'bg-slate-100 text-slate-500'
                     }`}>
                        {isPremium && <Crown size={10} className="fill-blue-600" />}
                        {isPremium ? 'Premium' : 'Free Account'}
                     </p>
                 </div>
             </div>
         </div>

         {/* Feature Settings Group */}
         <div className="mb-2 px-1">
             <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.18em]">Features</h3>
         </div>
         <div className="mb-5 rounded-2xl overflow-hidden border border-slate-100 shadow-sm divide-y divide-slate-100">
             <SettingItem icon={BookOpen} label="Tutorials" onClick={onNavigateToGuide} colorClass="text-cyan-500" />
             <SettingItem icon={UserRoundCog} label="Manage Tracker" onClick={onNavigateToManageTracker} colorClass="text-blue-500" />
             <SettingItem icon={BellRing} label="Notifications" onClick={onNavigateToNotificationSettings} colorClass="text-indigo-500" />
             <SettingItem icon={Globe2} label="Language" colorClass="text-violet-500" />
         </div>

         <div className="mb-2 px-1">
             <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.18em]">System</h3>
         </div>
         <div className="mb-5 rounded-2xl overflow-hidden border border-slate-100 shadow-sm divide-y divide-slate-100">
             <SettingItem icon={KeyRound} label="Necessary Permissions" onClick={onNavigateToPermissions} colorClass="text-blue-600" />
         </div>

         {/* Help & Feedback Group */}
         <div className="mb-2 px-1">
             <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.18em]">Support</h3>
         </div>
         <div className="mb-5 rounded-2xl overflow-hidden border border-slate-100 shadow-sm divide-y divide-slate-100">
             <SettingItem icon={Star} label="Rate Us" colorClass="text-blue-500" />
             <SettingItem icon={ScrollText} label="Terms of Use" colorClass="text-teal-500" />
             <SettingItem icon={LockKeyhole} label="Privacy Policy" colorClass="text-cyan-600" />
         </div>

         <div className="text-center mt-8 pb-4">
             <p className="text-[10px] text-slate-300 font-bold tracking-widest">VERSION 1.0.2</p>
         </div>

      </div>

    </div>
  );
};

export default SettingsView;
