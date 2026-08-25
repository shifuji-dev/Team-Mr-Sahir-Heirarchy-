import React, { useState } from 'react';
import { X, Send, Sparkles, UserPlus, ShieldCheck, MessageSquare } from 'lucide-react';
import { MemberCategory } from '../types';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose }) => {
  const [applicantName, setApplicantName] = useState('');
  const [roleInterest, setRoleInterest] = useState<MemberCategory>('Host');
  const [experience, setExperience] = useState('');
  const [location, setLocation] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `*JOIN TEAM MR SAHIR APPLICATION*\n` +
      `*Name:* ${applicantName || 'Not provided'}\n` +
      `*Role Interest:* ${roleInterest}\n` +
      `*Location/Region:* ${location || 'Not provided'}\n` +
      `*Background/Experience:* ${experience || 'Interested in joining TEAM MR SAHIR.'}\n\n` +
      `Sent via Official TEAM MR SAHIR Website.`;

    const cleanNumber = '447598921178';
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-3xl p-[1px] bg-gradient-to-b from-amber-300 via-amber-500/50 to-yellow-900 shadow-2xl z-10 overflow-hidden">
        <div className="relative bg-neutral-950 p-6 sm:p-8 rounded-[23px] text-left">
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close Modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-all"
          >
            <X size={18} />
          </button>

          {/* Header */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wider uppercase mb-3 w-fit">
            <UserPlus size={14} className="text-amber-400" />
            <span>Official Application</span>
          </div>

          <h3 className="text-2xl font-serif font-bold text-white">
            JOIN TEAM MR SAHIR
          </h3>
          <p className="text-xs text-neutral-400 mt-1 mb-6 font-sans">
            Submit your details to apply for active team slots across Business Development, Agency Management, or Broadcasting.
          </p>

          {/* Application Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-neutral-300 font-semibold mb-1 uppercase tracking-wider">
                Full Name / Alias *
              </label>
              <input
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1 uppercase tracking-wider">
                  Target Role Tier *
                </label>
                <select
                  value={roleInterest}
                  onChange={(e) => setRoleInterest(e.target.value as MemberCategory)}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Host">Host / Talent</option>
                  <option value="Agent">Agent / Scout</option>
                  <option value="BD">Business Developer (BD)</option>
                  <option value="Admin">Administrator</option>
                  <option value="Coin Seller">Coin Seller Partner</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1 uppercase tracking-wider">
                  Location / Region
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. UK / Pakistan / Global"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 font-semibold mb-1 uppercase tracking-wider">
                Experience & Message
              </label>
              <textarea
                rows={3}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="Briefly describe your agency background, platform experience, or goals..."
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-full text-xs font-extrabold tracking-widest text-black bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 hover:from-white hover:to-amber-300 transition-all shadow-xl shadow-amber-500/20 uppercase flex items-center justify-center gap-2"
              >
                <MessageSquare size={16} />
                <span>Submit Application to WhatsApp (+44 7598 921178)</span>
              </button>
              <span className="block text-[10px] text-center text-neutral-500 mt-2">
                Directly connects to MR SAHIR's verified WhatsApp contact.
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
