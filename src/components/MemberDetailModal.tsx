import React from 'react';
import { TeamMember } from '../types';
import { MemberAvatar } from './MemberAvatar';
import { X, ShieldCheck, MessageSquare, Crown, ExternalLink, Sparkles } from 'lucide-react';

interface MemberDetailModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({ member, onClose }) => {
  if (!member) return null;

  const isManager = member.category === 'Manager';
  const whatsappNumber = member.verifiedWhatsApp || (isManager ? '+44 7598 921178' : null);
  const cleanNumber = whatsappNumber ? whatsappNumber.replace(/[^0-9]/g, '') : null;
  const whatsappUrl = cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(`Hello ${member.name}, I am reaching out regarding TEAM MR SAHIR.`)}`
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card Box */}
      <div className="relative w-full max-w-lg rounded-3xl p-[1px] bg-gradient-to-b from-amber-300 via-amber-500/60 to-yellow-900 shadow-2xl z-10 overflow-hidden">
        <div className="relative bg-neutral-950 p-6 sm:p-8 rounded-[23px] flex flex-col items-center text-center">
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close Modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-amber-500/40 transition-all"
          >
            <X size={18} />
          </button>

          {/* Top Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wider uppercase mb-4">
            <ShieldCheck size={14} className="text-amber-400" />
            <span>Verified Team Member</span>
          </div>

          {/* Member Avatar */}
          <div className="mb-4">
            <MemberAvatar
              name={member.name}
              category={member.category}
              size="lg"
              imageUrl={member.profileImage}
              proceduralConfig={member.proceduralAvatarConfig}
              isManager={isManager}
            />
          </div>

          {/* Member Name */}
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
            {member.name}
          </h3>

          {/* Position & Category Badge */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 tracking-wider uppercase">
              {member.position}
            </span>
            <span className="text-xs text-neutral-400 font-medium">
              • {member.roleBadge}
            </span>
          </div>

          {/* Description */}
          {member.description && (
            <p className="mt-4 text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans px-2">
              {member.description}
            </p>
          )}

          {/* Category Info Box */}
          <div className="mt-6 w-full p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 text-left text-xs space-y-2">
            <div className="flex justify-between items-center text-neutral-400">
              <span>Category:</span>
              <span className="text-amber-300 font-semibold">{member.category}</span>
            </div>
            <div className="flex justify-between items-center text-neutral-400">
              <span>Status:</span>
              <span className="text-emerald-400 font-semibold">Active Official Roster</span>
            </div>
            <div className="flex justify-between items-center text-neutral-400">
              <span>Organization:</span>
              <span className="text-white font-medium">TEAM MR SAHIR</span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 w-full flex flex-col gap-3">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full text-xs font-extrabold tracking-widest text-black bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 hover:from-emerald-300 hover:to-teal-400 transition-all shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2 uppercase"
              >
                <MessageSquare size={16} />
                <span>Contact via WhatsApp</span>
                <ExternalLink size={14} />
              </a>
            ) : (
              <a
                href="https://wa.me/447598921178"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full text-xs font-extrabold tracking-widest text-black bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 transition-all flex items-center justify-center gap-2 uppercase"
              >
                <MessageSquare size={16} />
                <span>Contact Manager (MR SAHIR)</span>
              </a>
            )}

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-full text-xs font-semibold tracking-wider text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 transition-colors uppercase"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
