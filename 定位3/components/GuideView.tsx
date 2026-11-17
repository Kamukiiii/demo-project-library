import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Bell, Check, ChevronRight, MapPin, Plus, ShieldCheck, UserRoundPlus, Users } from 'lucide-react';

type GuideTab = 'track' | 'enter' | 'share';
type Topic = 'map' | 'friends' | 'places';
type Visual = 'map' | 'person' | 'details' | 'request' | 'answer' | 'sharing' | 'control' | 'place' | 'radius' | 'moments' | 'bell';

interface GuideViewProps {
  onBack: () => void;
  initialTab?: GuideTab;
  hideTabs?: boolean;
  mode?: 'scroll' | 'paged';
}

interface Step {
  title: string;
  body: string;
  visual: Visual;
  note?: string;
}

const topics: Record<Topic, { label: string; eyebrow: string; title: string; intro: string; steps: Step[] }> = {
  map: {
    label: 'Family map', eyebrow: 'FIND EACH OTHER', title: 'See the people who share with you',
    intro: 'Your map brings accepted friends together in one place.',
    steps: [
      { title: 'Open Family map', body: 'Tap the map card at the top of Home to see shared locations.', visual: 'map' },
      { title: 'Choose a friend', body: 'Tap a person in the list or on the map to focus on their location.', visual: 'person', note: 'Only friends who share their location with you appear on your map.' },
      { title: 'Check their latest update', body: 'Use the location and update status to understand when their position was last available.', visual: 'details' },
    ],
  },
  friends: {
    label: 'Friends', eyebrow: 'CONNECT WITH CONSENT', title: 'Invite someone you trust',
    intro: 'A connection starts only after the other person accepts.',
    steps: [
      { title: 'Send a friend request', body: 'Open Manage friends from Home, then choose Invite friend.', visual: 'request' },
      { title: 'They decide', body: 'Your request appears in their notifications. They can accept or decline it.', visual: 'answer', note: 'If they decline, neither person can see the other’s location.' },
      { title: 'Sharing starts both ways', body: 'After acceptance, both directions are on by default. Each person remains in control of their own sharing.', visual: 'sharing' },
      { title: 'Change it whenever you need', body: 'Open a friend to choose who sees whom or remove the connection.', visual: 'control' },
    ],
  },
  places: {
    label: 'Place alerts', eyebrow: 'MOMENTS THAT MATTER', title: 'Know when someone arrives',
    intro: 'Create an area and choose the moments you want to hear about.',
    steps: [
      { title: 'Open Place alerts', body: 'Tap Place alerts on Home to see your saved places and their alert areas.', visual: 'place' },
      { title: 'Set the area', body: 'Add a place, choose its location, and adjust the radius around it.', visual: 'radius' },
      { title: 'Choose who and when', body: 'Select a friend who shares their location with you, then choose arrival, departure, or both.', visual: 'moments' },
      { title: 'Allow notifications', body: 'Turn on notifications so the moments you chose can reach you.', visual: 'bell' },
    ],
  },
};

const VisualPanel: React.FC<{ kind: Visual }> = ({ kind }) => {
  const isMap = kind === 'map' || kind === 'person' || kind === 'details' || kind === 'place' || kind === 'radius';
  if (isMap) return <div className={`guide-visual guide-visual-map guide-visual-${kind}`} aria-hidden="true">
    <span className="guide-road guide-road-one" /><span className="guide-road guide-road-two" />
    {(kind === 'place' || kind === 'radius') && <span className="guide-place-ring" />}
    <span className="guide-map-pin"><MapPin size={24} fill="currentColor" /></span>
    {kind === 'person' && <span className="guide-person-chip"><Users size={15} /> Friend</span>}
    {kind === 'details' && <span className="guide-update-chip"><Check size={14} /> Latest location</span>}
    {kind === 'radius' && <span className="guide-radius-chip">200 m area</span>}
    {kind === 'map' && <span className="guide-map-caption">Family map</span>}
    {kind === 'place' && <span className="guide-map-caption">Your places</span>}
  </div>;
  if (kind === 'request' || kind === 'answer' || kind === 'sharing' || kind === 'control') return <div className={`guide-visual guide-visual-people guide-visual-${kind}`} aria-hidden="true">
    <span className="guide-person-avatar">You</span><span className="guide-people-link">{kind === 'request' ? <ArrowRight size={22} /> : <Check size={21} />}</span><span className="guide-person-avatar guide-person-avatar-other">Friend</span>
    <span className="guide-people-caption">{kind === 'request' ? <><UserRoundPlus size={15} /> Request sent</> : kind === 'answer' ? <><Check size={15} /> Accept or decline</> : kind === 'sharing' ? <><ShieldCheck size={15} /> Sharing both ways</> : <><ShieldCheck size={15} /> Your choice</>}</span>
  </div>;
  return <div className="guide-visual guide-visual-alert" aria-hidden="true">
    <span className="guide-alert-icon">{kind === 'bell' ? <Bell size={42} /> : <MapPin size={42} />}</span>
    <span className="guide-alert-caption">{kind === 'bell' ? 'Arrival alert' : 'Arrives · Leaves'}</span>
    <span className="guide-alert-check">{kind === 'bell' ? <Check size={19} /> : <Plus size={19} />}</span>
  </div>;
};

const GuideView: React.FC<GuideViewProps> = ({ onBack, initialTab = 'track', hideTabs = false, mode = 'paged' }) => {
  const [topic, setTopic] = useState<Topic>(initialTab === 'track' ? 'map' : 'friends');
  const [page, setPage] = useState(0);
  const guide = topics[topic];
  const step = guide.steps[page];

  const chooseTopic = (next: Topic) => { setTopic(next); setPage(0); };
  const goBack = () => { if (page > 0) setPage(page - 1); else onBack(); };
  const goNext = () => { if (page + 1 < guide.steps.length) setPage(page + 1); else onBack(); };

  return <div className="guide-view circle-theme h-full flex flex-col">
    <header className="guide-header"><button type="button" className="guide-back" onClick={onBack} aria-label="Close guide"><ArrowLeft size={21} /></button><h1>How it works</h1><span className="guide-header-spacer" /></header>
    <div className="guide-scroll no-scrollbar">
      <div className="guide-intro"><span className="circle-kicker">A LITTLE GUIDE</span><h2>Stay close, on your terms.</h2><p>Start with the part you want to explore.</p></div>
      {!hideTabs && <div className="guide-topics" role="tablist" aria-label="Guide topics">
        {(Object.keys(topics) as Topic[]).map(item => <button key={item} type="button" role="tab" aria-selected={topic === item} className={topic === item ? 'is-selected' : ''} onClick={() => chooseTopic(item)}>{topics[item].label}</button>)}
      </div>}
      <div className="guide-topic-heading"><span className="circle-kicker">{guide.eyebrow}</span><h3>{guide.title}</h3><p>{guide.intro}</p></div>
      {mode === 'paged' ? <>
        <div className="guide-progress"><span>STEP {page + 1} OF {guide.steps.length}</span><div>{guide.steps.map((_, index) => <span key={index} className={index <= page ? 'is-filled' : ''} />)}</div></div>
        <article className="guide-step-card" key={`${topic}-${page}`}>
          <VisualPanel kind={step.visual} />
          <div className="guide-step-copy"><span>0{page + 1}</span><h4>{step.title}</h4><p>{step.body}</p>{step.note && <div className="guide-step-note"><ShieldCheck size={17} /><span>{step.note}</span></div>}</div>
        </article>
      </> : <div className="guide-all-steps">{guide.steps.map((item, index) => <article className="guide-step-card" key={`${topic}-${index}`}><VisualPanel kind={item.visual} /><div className="guide-step-copy"><span>0{index + 1}</span><h4>{item.title}</h4><p>{item.body}</p>{item.note && <div className="guide-step-note"><ShieldCheck size={17} /><span>{item.note}</span></div>}</div></article>)}</div>}
      {mode === 'paged' && <div className="guide-actions"><button type="button" className="guide-previous" onClick={goBack}>{page === 0 ? 'Close' : 'Previous'}</button><button type="button" className="guide-next" onClick={goNext}>{page + 1 === guide.steps.length ? 'Done' : 'Next'} <ChevronRight size={18} /></button></div>}
    </div>
  </div>;
};

export default GuideView;
