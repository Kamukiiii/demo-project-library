import React from 'react';
import { ArrowLeft, Bell, BookOpen, ChevronRight, Crown, FileText, Globe2, LockKeyhole, Pencil, ShieldCheck, Star } from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  onNavigateToPermissions: () => void;
  onNavigateToGuide: () => void;
  onNavigateToNotificationSettings: () => void;
  onNavigateToPremium?: () => void;
  onNavigateToEditProfile: () => void;
  userProfile?: { name: string; avatar: { color: string; icon: string | null } };
  isPremium?: boolean;
  hasNotificationPermission?: boolean;
}

interface SettingRowProps {
  icon: React.ReactNode;
  label: string;
  detail?: string;
  trailing?: string;
  onClick?: () => void;
}

const SettingRow: React.FC<SettingRowProps> = ({ icon, label, detail, trailing, onClick }) => (
  <button type="button" className="settings-row" onClick={onClick} disabled={!onClick}>
    <span className="settings-row-icon" aria-hidden="true">{icon}</span>
    <span className="settings-row-copy"><strong>{label}</strong>{detail && <small>{detail}</small>}</span>
    {trailing && <span className="settings-row-trailing">{trailing}</span>}
    {onClick ? <ChevronRight size={17} aria-hidden="true" /> : <span className="settings-row-unavailable">Unavailable</span>}
  </button>
);

const SettingsView: React.FC<SettingsViewProps> = ({
  onBack,
  onNavigateToPermissions,
  onNavigateToGuide,
  onNavigateToNotificationSettings,
  onNavigateToPremium,
  onNavigateToEditProfile,
  userProfile,
  isPremium = false,
  hasNotificationPermission = false,
}) => {
  const name = userProfile?.name || 'Your profile';
  return <div className="settings-view circle-theme h-full flex flex-col">
    <header className="settings-header">
      <button type="button" className="settings-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button>
      <h1>Settings</h1>
      <span className="settings-header-spacer" />
    </header>

    <div className="settings-scroll no-scrollbar">
      <div className="settings-profile">
        <span className={`settings-avatar ${userProfile?.avatar.color || ''}`}>
          {userProfile?.avatar.icon || name.charAt(0).toUpperCase()}
        </span>
        <span className="settings-profile-copy"><strong>{name}</strong><span>{isPremium ? 'Premium member' : 'My profile'}</span></span>
        <button type="button" className="settings-profile-edit" onClick={onNavigateToEditProfile} aria-label="Edit profile"><Pencil size={14} /> Edit</button>
      </div>

      <div className="settings-list settings-main-list">
        <SettingRow icon={<Bell size={19} />} label="Notifications" trailing={hasNotificationPermission ? 'On' : 'Off'} onClick={onNavigateToNotificationSettings} />
        <SettingRow icon={<ShieldCheck size={19} />} label="Permissions" onClick={onNavigateToPermissions} />
        <SettingRow icon={<BookOpen size={19} />} label="How it works" onClick={onNavigateToGuide} />
        <SettingRow icon={<Globe2 size={19} />} label="Language" detail="English" />
        <SettingRow icon={<Crown size={19} />} label={isPremium ? 'Premium plan' : 'Explore Premium'} onClick={onNavigateToPremium} />
      </div>

      <div className="settings-list settings-secondary-list">
        <SettingRow icon={<Star size={19} />} label="Rate us" />
        <SettingRow icon={<FileText size={19} />} label="Terms of use" />
        <SettingRow icon={<LockKeyhole size={19} />} label="Privacy policy" />
      </div>
    </div>
  </div>;
};

export default SettingsView;
