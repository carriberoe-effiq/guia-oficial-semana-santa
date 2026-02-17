import React from 'react';
import { Screen } from '../types';
import { SPONSORS, SPONSOR_BY_SECTION } from '../data';
import { SponsorPlaceholderIllustration } from './BrandIllustrations';

interface SponsorBannerProps {
  section: Screen;
  onSelectSponsor: (id: string) => void;
}

const SponsorBanner: React.FC<SponsorBannerProps> = ({ section, onSelectSponsor }) => {
  const sponsorId = SPONSOR_BY_SECTION[section];
  const sponsor = SPONSORS.find(s => s.id === sponsorId);

  if (!sponsor) return null;

  return (
    <button
      onClick={() => onSelectSponsor(sponsor.id)}
      className="w-full mb-6 bg-card-dark border border-slate-800 rounded-xl p-4 flex items-center justify-between active:scale-[0.98] transition-all group"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center overflow-hidden shrink-0 border border-white/10 group-hover:bg-white/10 transition-colors">
          {sponsor.logo && sponsor.logo.startsWith('http') ? (
            <img 
              src={sponsor.logo} 
              alt={sponsor.name} 
              className="max-w-full max-h-full object-contain" 
              onError={(e) => { 
                const target = e.currentTarget;
                if (!target.dataset.fallback) {
                  target.dataset.fallback = 'true';
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    const placeholder = document.createElement('div');
                    placeholder.className = "w-full h-full";
                    parent.appendChild(placeholder);
                  }
                }
              }}
            />
          ) : (
            <SponsorPlaceholderIllustration className="w-full h-full" />
          )}
        </div>
        <div className="text-left">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Con el apoyo de</p>
          <p className="text-white font-bold text-sm tracking-tight">{sponsor.name}</p>
        </div>
      </div>
      <span className="material-icons-round text-slate-700 group-hover:text-primary transition-colors">chevron_right</span>
    </button>
  );
};

export default SponsorBanner;