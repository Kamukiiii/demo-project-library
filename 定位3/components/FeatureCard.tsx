import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description?: string;
  icon: React.ReactNode;
  tone?: 'coral' | 'sage' | 'blue' | 'neutral';
  onClick?: () => void;
  muted?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, tone = 'neutral', onClick, muted = false }) => (
  <button type="button" onClick={onClick} className={`circle-feature circle-feature-${tone} ${muted ? 'circle-feature-quiet' : ''}`}>
    <span className="circle-feature-icon" aria-hidden="true">{icon}</span>
    <span className="circle-feature-copy">
      <span className="circle-feature-title">{title}</span>
      {description && <span className="circle-feature-description">{description}</span>}
    </span>
    <ArrowUpRight className="circle-feature-arrow" size={18} strokeWidth={2} aria-hidden="true" />
  </button>
);

export default FeatureCard;
