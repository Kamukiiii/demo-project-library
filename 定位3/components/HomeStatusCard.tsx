import React from 'react';
import { BellRing, ChevronRight, Crown } from 'lucide-react';

interface HomeStatusCardProps {
  kind: 'notifications' | 'premium';
  onClick: () => void;
}

const HomeStatusCard: React.FC<HomeStatusCardProps> = ({ kind, onClick }) => {
  const notifications = kind === 'notifications';
  return (
    <button
      type="button"
      className={`circle-home-status-card circle-home-status-${kind}`}
      onClick={onClick}
    >
      <span className="circle-home-status-icon" aria-hidden="true">
        {notifications ? <BellRing size={24} strokeWidth={1.9} /> : <Crown size={25} strokeWidth={1.9} />}
      </span>
      <span className="circle-home-status-copy">
        <strong>{notifications ? 'Turn on notifications' : 'Unlock Premium'}</strong>
        <small>{notifications ? 'Get friend and place updates' : 'Explore more location features'}</small>
      </span>
      <ChevronRight size={19} aria-hidden="true" />
    </button>
  );
};

export default HomeStatusCard;
