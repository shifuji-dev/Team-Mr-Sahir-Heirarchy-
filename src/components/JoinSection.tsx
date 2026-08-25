import React from 'react';
import { Sparkles, MessageSquare, ArrowRight, UserPlus } from 'lucide-react';

interface JoinSectionProps {
  onOpenJoinModal: () => void;
  onOpenContact: () => void;
}

export const JoinSection: React.FC<JoinSectionProps> = ({
  onOpenJoinModal,
  onOpenContact,
}) => {
  return (
    <section id="join" className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-900 to-black">
      {/* Background Gold Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
          <UserPlus size={14} className="text-amber-400" />
          <span>TEAM RECRUITMENT</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-serif font-black text-white tracking-tight">
          JOIN TEAM MR SAHIR
        </h2>

        <p className="mt-3 text-base md:text-xl text-amber-300/90 font-medium tracking-wide">
          Become part of our growing team.
        </p>

        <p className="mt-4 text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed font-sans">
          We are actively expanding our network across Business Development, Agency Management, and Content Hosting. Submit your details to connect directly with executive leadership.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onOpenJoinModal}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs sm:text-sm font-extrabold tracking-widest text-black bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 hover:from-white hover:to-amber-300 transition-all shadow-xl shadow-amber-500/25 hover:scale-105 active:scale-95 uppercase flex items-center justify-center gap-2 group"
          >
            <span>JOIN OUR TEAM</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-widest text-amber-300 bg-neutral-900 border border-amber-500/40 hover:bg-amber-500/20 transition-all shadow-lg hover:scale-105 active:scale-95 uppercase flex items-center justify-center gap-2"
          >
            <MessageSquare size={16} className="text-amber-400" />
            <span>CONTACT US</span>
          </button>
        </div>
      </div>
    </section>
  );
};
