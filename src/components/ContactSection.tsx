import React from 'react';
import { MANAGER_MEMBER } from '../data/teamData';
import { MessageSquare, ShieldCheck, ExternalLink, PhoneCall } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const whatsappNumber = MANAGER_MEMBER.verifiedWhatsApp || '+44 7598 921178';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent('Hello MR SAHIR, I am reaching out from the official TEAM MR SAHIR website.')}`;

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden bg-neutral-950 border-t border-amber-500/20">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
            <PhoneCall size={14} className="text-amber-400" />
            <span>VERIFIED CONTACT CHANNEL</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-white tracking-tight">
            CONTACT LEADERSHIP
          </h2>
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-lg mx-auto">
            Direct communication link to team management and executive administration.
          </p>
        </div>

        {/* Minimal Premium Contact Card */}
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/40 shadow-2xl backdrop-blur-xl max-w-2xl mx-auto flex flex-col items-center text-center relative overflow-hidden">
          {/* Top Gold Corner Light */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/20 rounded-full blur-xl pointer-events-none" />

          {/* Manager Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wider uppercase mb-4">
            <ShieldCheck size={14} className="text-amber-400" />
            <span>Official Manager Channel</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
            MR SAHIR
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-md mb-6 font-sans">
            For official team inquiries, partnerships, coin transaction support, or host onboarding, reach out via verified WhatsApp.
          </p>

          {/* Direct WhatsApp CTA Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold tracking-widest text-black bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 hover:from-emerald-300 hover:to-teal-400 transition-all shadow-xl shadow-emerald-950/40 hover:scale-105 active:scale-95 uppercase flex items-center justify-center gap-3 w-full sm:w-auto"
          >
            <MessageSquare size={18} />
            <span>Connect on WhatsApp: {whatsappNumber}</span>
            <ExternalLink size={16} />
          </a>

          <span className="mt-4 text-[11px] text-neutral-500 font-sans">
            Verified Phone Contact • TEAM MR SAHIR Direct Channel
          </span>
        </div>
      </div>
    </section>
  );
};
