import React, { useState } from 'react';
import { ArrowLeft, Pencil, UserRound } from 'lucide-react';

interface Profile {
  name: string;
  avatar: { color: string; icon: string | null };
}

interface EditProfileViewProps {
  profile: Profile;
  onBack: () => void;
  onSave: (profile: Profile) => void;
}

const avatarChoices: Array<string | null> = [null, '♥', '✿', '☀', '★'];

const EditProfileView: React.FC<EditProfileViewProps> = ({ profile, onBack, onSave }) => {
  const [name, setName] = useState(profile.name);
  const [icon, setIcon] = useState<string | null>(profile.avatar.icon);
  const [showSymbols, setShowSymbols] = useState(false);
  const cleanName = name.trim();

  return <div className="profile-edit-view circle-theme">
    <header className="profile-edit-header">
      <button type="button" className="profile-edit-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button>
      <h1>Edit profile</h1>
      <span aria-hidden="true" />
    </header>

    <div className="profile-edit-scroll no-scrollbar">
      <section className="profile-edit-avatar-card" aria-label="Profile icon">
        <span className={`profile-edit-avatar ${profile.avatar.color || ''}`}>{icon || cleanName.charAt(0).toUpperCase() || <UserRound size={30} />}</span>
        <span className="profile-edit-avatar-copy"><strong>Profile icon</strong><small>Shown to your friends</small></span>
        <button type="button" className="profile-edit-change" aria-label="Change profile symbol" aria-expanded={showSymbols} onClick={() => setShowSymbols(!showSymbols)}><Pencil size={15} /> Change</button>
      </section>

      {showSymbols && <div className="profile-edit-symbols" aria-label="Profile symbols">
        {avatarChoices.map((choice, index) => <button type="button" key={index} className={icon === choice ? 'is-selected' : ''} onClick={() => { setIcon(choice); setShowSymbols(false); }} aria-label={choice ? `Use ${choice} symbol` : 'Use initial'} aria-pressed={icon === choice}>{choice || cleanName.charAt(0).toUpperCase() || <UserRound size={20} />}</button>)}
      </div>}

      <section className="profile-edit-field">
        <label htmlFor="profile-name">Display name</label>
        <div className="profile-edit-input"><UserRound size={18} aria-hidden="true" /><input id="profile-name" value={name} onChange={event => setName(event.target.value)} maxLength={30} autoComplete="name" placeholder="Your name" /></div>
        <p>This is the name your friends will see.</p>
      </section>

      <aside className="profile-edit-ad" aria-label="Demo advertisement">
        <img src="/figma/profile-edit/ad-icon.png" alt="Flood-It! game" />
        <span><small>AD · DEMO PREVIEW</small><strong>Flood-It!</strong><small>A simple strategy game</small></span>
        <span className="profile-edit-ad-install">Install</span>
      </aside>
    </div>

    <div className="profile-edit-footer"><button type="button" disabled={!cleanName} onClick={() => onSave({ name: cleanName, avatar: { ...profile.avatar, icon } })}>Save changes</button></div>
  </div>;
};

export default EditProfileView;
