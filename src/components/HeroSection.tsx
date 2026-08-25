import React from 'react';
import { Crown, Shield, ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import { heroBgImage, logoEmblemImage } from '../data/teamData';

interface HeroSectionProps {
  onMeetTeam: () => void;
  onOurOrganization: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onMeetTeam,
  onOurOrganization,
}) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden">
      {/* Background Hero Image with Dark Gradient Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImage}
          alt="Team Mr Sahir Background"
          className="w-full h-full object-cover opacity-30 scale-105 filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/90 to-neutral-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0,transparent_70%)]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        {/* Crest Emblem Badge */}
        <div className="mb-6 p-1 rounded-full bg-gradient-to-b from-amber-300 via-amber-500/50 to-transparent shadow-xl shadow-amber-500/10">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border border-amber-400/50 bg-neutral-950 p-1">
            <img
              src={logoEmblemImage}
              alt="Crest Logo"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Small Tagline Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4 shadow-inner">
          <Crown size={14} className="text-amber-400" />
          <span>OFFICIAL ORGANIZATION</span>
        </div>

        {/* Main Title: TEAM MR SAHIR */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-black tracking-tight uppercase drop-shadow-md">
          TEAM <span className="gold-gradient-text">MR SAHIR</span>
        </h1>

        {/* Supporting Text: Our Team • Our Organization • Our Strength */}
        <p className="mt-4 text-base sm:text-xl md:text-2xl font-serif text-[#F5E0A3] tracking-wider font-medium">
          Our Team <span className="text-[#D4AF37]">•</span> Our Organization <span className="text-[#D4AF37]">•</span> Our Strength
        </p>

        {/* Sub-description */}
        <p className="mt-4 text-xs sm:text-sm md:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed font-sans">
          Welcome to the official digital portal of TEAM MR SAHIR. Built on leadership, strategic coordination, and operational integrity across all organizational tiers.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full max-w-md justify-center">
          <button
            onClick={onMeetTeam}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs sm:text-sm font-extrabold tracking-widest text-black bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 hover:from-white hover:to-amber-300 transition-all shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 uppercase flex items-center justify-center gap-2 group"
          >
            <span>MEET OUR TEAM</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOurOrganization}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-widest text-amber-300 bg-neutral-900/80 border border-amber-500/40 hover:bg-amber-500/20 hover:border-amber-400 transition-all shadow-lg hover:scale-105 active:scale-95 uppercase flex items-center justify-center gap-2"
          >
            <Shield size={16} className="text-amber-400" />
            <span>OUR ORGANIZATION</span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#manager"
          className="mt-12 sm:mt-16 text-neutral-500 hover:text-amber-400 transition-colors animate-bounce flex flex-col items-center gap-1 text-[11px] tracking-widest uppercase"
        >
          <span>Scroll to Explore</span>
          <ChevronDown size={18} />
        </a>
      </div>
    </section>
  );
};
