import React from 'react';
import { Crown, ShieldCheck } from 'lucide-react';
import { logoEmblemImage } from '../data/teamData';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-neutral-950 border-t border-neutral-900 text-center relative z-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
        {/* Emblem Logo */}
        <div className="w-12 h-12 rounded-full overflow-hidden p-[1px] bg-gradient-to-r from-amber-300 to-yellow-600 mb-4 shadow-md">
          <img
            src={logoEmblemImage}
            alt="Team Mr Sahir Crest"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Brand */}
        <h3 className="text-xl font-serif font-black tracking-widest text-white uppercase">
          TEAM MR SAHIR
        </h3>

        {/* Short Team Identity Line */}
        <p className="mt-2 text-xs sm:text-sm text-neutral-400 max-w-md font-sans">
          Our Team • Our Organization • Our Strength. An elite digital organization built on excellence, security, and strategic growth.
        </p>

        {/* Verified Status Tag */}
        <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-amber-500/30 text-[11px] font-semibold text-amber-300">
          <ShieldCheck size={13} className="text-amber-400" />
          <span>Verified Official Organization Portal</span>
        </div>

        {/* Copyright Line */}
        <div className="mt-8 pt-6 border-t border-neutral-900/80 w-full text-xs text-neutral-500 font-sans">
          © TEAM MR SAHIR. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
