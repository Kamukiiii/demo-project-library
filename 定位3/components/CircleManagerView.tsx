import React, { useState } from 'react';
import { ArrowLeft, Bell, Check, ChevronRight, Inbox, MapPin, ShieldCheck, Trash2, UserRoundPlus, Users, X } from 'lucide-react';
import type { TrackerData } from './MapView';
import MapFriendsTabs from './MapFriendsTabs';

export type CircleRequest = {
  id: string;
  name: string;
  initial: string;
  color: string;
  direction: 'incoming' | 'outgoing';
};

export type SharingSetting = {
  shareMine: boolean;
  seeTheirs: boolean;
  remark?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
};

export type FriendActivity = {
  id: string;
  name: string;
  kind: 'sent' | 'accepted' | 'declined' | 'connected' | 'rejected';
  timestamp: number;
};

interface CircleManagerViewProps {
  trackers: TrackerData[];
  requests: CircleRequest[];
  activity: FriendActivity[];
  sharing: Record<string, SharingSetting>;
  onAcceptRequest: (request: CircleRequest) => void;
  onDeclineRequest: (id: string) => void;
  onInvite: () => void;
  onResolveOutgoing: (request: CircleRequest, accepted: boolean) => void;
  onToggleSharing: (id: string, key: 'shareMine' | 'seeTheirs') => void;
  onUpdateContact: (id: string, fields: { remark: string; phoneNumber: string; whatsappNumber: string }) => void;
  onRemoveTracker: (id: string) => void;
  onBack: () => void;
  onNavigateToMap: () => void;
  showMapTab?: boolean;
}

const defaultSetting: SharingSetting = { shareMine: true, seeTheirs: true };

const CircleManagerView: React.FC<CircleManagerViewProps> = ({
  trackers, requests, activity, sharing, onAcceptRequest, onDeclineRequest, onInvite,
  onToggleSharing, onUpdateContact, onRemoveTracker, onBack, onNavigateToMap, showMapTab = false,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showInbox, setShowInbox] = useState(false);
  const [showActivity, setShowActivity] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [draftRemark, setDraftRemark] = useState('');
  const [draftPhone, setDraftPhone] = useState('');
  const [draftWhatsapp, setDraftWhatsapp] = useState('');
  const [confirmRemove, setConfirmRemove] = useState(false);
  const selected = trackers.find(member => member.id === selectedId);
  const selectedSetting = selected ? { ...defaultSetting, ...sharing[selected.id] } : defaultSetting;
  const incoming = requests.filter(request => request.direction === 'incoming');
  const displayName = (member: TrackerData) => sharing[member.id]?.remark?.trim() || member.name;

  const openEdit = () => {
    if (!selected) return;
    setDraftRemark(sharing[selected.id]?.remark || '');
    setDraftPhone(sharing[selected.id]?.phoneNumber || '');
    setDraftWhatsapp(sharing[selected.id]?.whatsappNumber || '');
    setShowEdit(true);
  };

  return (
    <div className="circle-manager circle-theme">
      <header className="circle-manager-header">
        <button type="button" className="circle-icon-button" aria-label="Go back" onClick={() => selected ? setSelectedId(null) : showInbox ? setShowInbox(false) : showActivity ? setShowActivity(false) : onBack()}><ArrowLeft size={21} /></button>
        <div className="circle-manager-header-copy">
          {(selected || showActivity) && <span className="circle-kicker">FRIENDS & SHARING</span>}
          <h1>{selected ? displayName(selected) : showInbox ? 'Requests' : showActivity ? 'Inbox' : 'Friends'}</h1>
        </div>
        {!selected && !showInbox && !showActivity && <button type="button" className="circle-icon-button circle-activity-button" aria-label="Friend inbox" onClick={() => setShowActivity(true)}><Inbox size={19} />{incoming.length > 0 && <span className="circle-activity-badge">{incoming.length}</span>}</button>}
      </header>

      <div className="circle-manager-scroll">
        {selected ? (
          <div className="circle-detail">
            <div className="circle-person-hero">
              <span className="circle-avatar circle-avatar-large">{selected.initial}</span>
              <div><strong>{displayName(selected)}</strong><span>Friend connected</span></div>
              <button type="button" className="circle-text-button" onClick={openEdit}>Edit</button>
            </div>

            <div className="circle-panel-heading"><span>Sharing between you</span><ShieldCheck size={18} /></div>
            <div className="circle-direction-list">
              <button type="button" className="circle-direction" onClick={() => onToggleSharing(selected.id, 'seeTheirs')} aria-pressed={selectedSetting.seeTheirs}>
                <span className="circle-direction-icon"><MapPin size={19} /></span>
                <span className="circle-direction-copy"><strong>I can see {displayName(selected)}</strong><small>{selectedSetting.seeTheirs ? 'Shown on my map' : 'Hidden from my map'}</small></span>
                <span className={`circle-switch ${selectedSetting.seeTheirs ? 'is-on' : ''}`} aria-hidden="true" />
              </button>
              <button type="button" className="circle-direction" onClick={() => onToggleSharing(selected.id, 'shareMine')} aria-pressed={selectedSetting.shareMine}>
                <span className="circle-direction-icon"><Users size={19} /></span>
                <span className="circle-direction-copy"><strong>{displayName(selected)} can see me</strong><small>{selectedSetting.shareMine ? 'My location is shared' : 'My location is hidden'}</small></span>
                <span className={`circle-switch ${selectedSetting.shareMine ? 'is-on' : ''}`} aria-hidden="true" />
              </button>
            </div>
            <p className="circle-note">These controls are independent. Turning one off does not change the other.</p>

            <button type="button" className="circle-wide-action" onClick={onNavigateToMap}>
              <MapPin size={19} /><span>Open family map</span><ChevronRight size={18} />
            </button>
            <button type="button" className="circle-wide-action circle-danger" onClick={() => setConfirmRemove(true)}>
              <Trash2 size={19} /><span>Remove friend</span><ChevronRight size={18} />
            </button>
          </div>
        ) : showActivity ? (
          <div className="circle-activity">
            {incoming.length > 0 && <button type="button" className="circle-activity-pending" onClick={() => { setShowActivity(false); setShowInbox(true); }}><span className="circle-inbox-icon"><Bell size={19} /></span><span><strong>{incoming.length} {incoming.length === 1 ? 'request' : 'requests'} need your reply</strong><small>Review friend requests</small></span><ChevronRight size={18} /></button>}
            {activity.length > 0 ? <section className="circle-activity-list" aria-label="Friend activity">
              {activity.map(item => <article className="circle-activity-item" key={item.id}>
                <span className={`circle-activity-symbol is-${item.kind}`}>{item.kind === 'accepted' || item.kind === 'connected' ? <Check size={18} /> : item.kind === 'declined' || item.kind === 'rejected' ? <X size={18} /> : <UserRoundPlus size={18} />}</span>
                <span className="circle-activity-copy"><strong>{item.kind === 'sent' ? `Request sent to ${item.name}` : item.kind === 'accepted' ? `You accepted ${item.name}` : item.kind === 'declined' ? `You declined ${item.name}` : item.kind === 'rejected' ? `${item.name} declined your request` : `${item.name} connected with you`}</strong><small>{new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</small></span>
              </article>)}
            </section> : <div className="circle-activity-empty"><Inbox size={26} /><strong>No updates yet</strong><p>Friend requests and replies will appear here.</p></div>}
          </div>
        ) : showInbox ? (
          <div className="circle-inbox">
            <section aria-label="Received friend requests">
              {incoming.length === 0 && <p className="circle-empty-line">No new friend requests.</p>}
              {incoming.map(request => <div className="circle-request" key={request.id}>
                <span className="circle-avatar">{request.initial}</span>
                <div className="circle-request-copy"><strong>{request.name}</strong><small>Wants to connect with you</small></div>
                <button type="button" className="circle-request-decline" aria-label={`Decline ${request.name}`} onClick={() => onDeclineRequest(request.id)}><X size={17} /></button>
                <button type="button" className="circle-request-accept" aria-label={`Accept ${request.name}`} onClick={() => onAcceptRequest(request)}><Check size={17} /></button>
              </div>)}
            </section>
          </div>
        ) : (
          <div className="circle-overview">
            <div className="circle-stats" aria-label={`${trackers.length} friends, ${incoming.length} requests`}>
              <div><strong>{trackers.length}</strong><span>Friends</span></div>
              <div><strong>{incoming.length}</strong><span>Requests</span></div>
            </div>
            <button type="button" className="circle-wide-action circle-inbox-entry" onClick={() => setShowInbox(true)}>
              <span className="circle-inbox-icon"><Bell size={19} /></span><span>Friend requests<small>{incoming.length > 0 ? `${incoming.length} waiting for you` : 'View received requests'}</small></span>{incoming.length > 0 && <strong className="circle-inbox-count">{incoming.length}</strong>}<ChevronRight size={18} />
            </button>

            <section className="circle-manager-section">
              <div className="circle-panel-heading"><span>My friends</span></div>
              {trackers.length === 0 && <p className="circle-empty-line">No friends yet. Add someone to start sharing.</p>}
              <div className="circle-friends-list">
              {trackers.map(member => {
                const setting = { ...defaultSetting, ...sharing[member.id] };
                const status = setting.seeTheirs && setting.shareMine ? 'Sharing both ways' : setting.seeTheirs ? 'You can see their location' : setting.shareMine ? 'They can see your location' : 'Location sharing off';
                return <button key={member.id} type="button" className="circle-person-row" onClick={() => setSelectedId(member.id)}>
                  <span className="circle-avatar">{member.initial}</span>
                  <span className="circle-person-row-copy"><strong>{displayName(member)}</strong><small>{status}</small></span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>;
              })}
              </div>
            </section>
          </div>
        )}
      </div>

      {!selected && !showInbox && !showActivity && <div className="circle-manager-footer"><button type="button" className="circle-primary-action" onClick={onInvite}><UserRoundPlus size={19} /> Add friend</button></div>}

      {showMapTab && <MapFriendsTabs active="friends" onMap={onNavigateToMap} />}

      {showEdit && selected && <div className="circle-modal-backdrop" role="presentation"><div className="circle-modal" role="dialog" aria-modal="true" aria-labelledby="circle-edit-title"><div className="circle-modal-head"><h2 id="circle-edit-title">Contact details</h2><button type="button" aria-label="Close" onClick={() => setShowEdit(false)}><X size={19} /></button></div><label htmlFor="circle-remark">Name in my friends list</label><input id="circle-remark" value={draftRemark} onChange={event => setDraftRemark(event.target.value)} maxLength={20} placeholder={selected.name} /><label htmlFor="circle-phone">Phone (optional)</label><input id="circle-phone" type="tel" value={draftPhone} onChange={event => setDraftPhone(event.target.value)} placeholder="Phone number" /><label htmlFor="circle-whatsapp">WhatsApp (optional)</label><input id="circle-whatsapp" type="tel" inputMode="tel" value={draftWhatsapp} onChange={event => setDraftWhatsapp(event.target.value)} placeholder="WhatsApp number with country code" /><button type="button" className="circle-primary-action" onClick={() => { onUpdateContact(selected.id, { remark: draftRemark.trim(), phoneNumber: draftPhone.trim(), whatsappNumber: draftWhatsapp.trim() }); setShowEdit(false); }}>Save changes <Check size={18} /></button></div></div>}

      {confirmRemove && selected && <div className="circle-modal-backdrop" role="presentation"><div className="circle-modal" role="dialog" aria-modal="true" aria-labelledby="circle-remove-title"><div className="circle-modal-head"><h2 id="circle-remove-title">Remove {displayName(selected)}?</h2><button type="button" aria-label="Close" onClick={() => setConfirmRemove(false)}><X size={19} /></button></div><p>You will no longer see each other's shared location.</p><button type="button" className="circle-primary-action circle-danger-action" onClick={() => { onRemoveTracker(selected.id); setSelectedId(null); setConfirmRemove(false); }}>Remove friend <Trash2 size={18} /></button><button type="button" className="circle-cancel-action" onClick={() => setConfirmRemove(false)}>Keep friend</button></div></div>}
    </div>
  );
};

export default CircleManagerView;
