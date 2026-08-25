import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { MANAGER_MEMBER } from '../data/teamData';
import { MemberAvatar } from './MemberAvatar';
import { Crown, ShieldCheck, MessageSquare, Phone, Sparkles, ExternalLink } from 'lucide-react';
import { TeamMember } from '../types';

interface ManagerSectionProps {
  onSelectMember: (member: TeamMember) => void;
}

export const ManagerSection: React.FC<ManagerSectionProps> = ({ onSelectMember }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (width === 0 || height === 0) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="manager" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
            <Crown size={14} className="text-amber-400" />
            <span>EXECUTIVE LEADERSHIP</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-white tracking-tight">
            TEAM MANAGER
          </h2>
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-lg mx-auto">
            The central leadership guiding the vision, policy, and expansion of TEAM MR SAHIR.
          </p>
        </div>

        {/* Manager Large Showcase Card */}
        <motion.div
          className="relative rounded-3xl p-[1px] bg-gradient-to-b from-[#D4AF37] via-[#F5E0A3]/50 to-[#B8860B] gold-glow max-w-3xl mx-auto transition-all duration-300 perspective-1000 cursor-pointer"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => onSelectMember(MANAGER_MEMBER)}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Animated Gold Aura Outline */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#D4AF37]/40 via-[#F5E0A3]/30 to-[#B8860B]/40 blur-md opacity-75 animate-pulse pointer-events-none" />

          {/* Main Card Surface */}
          <div className="relative rounded-[23px] metallic-card p-6 sm:p-10 backdrop-blur-xl flex flex-col md:flex-row items-center gap-8 text-center md:text-left overflow-hidden">
            {/* Top Right Verified Badge */}
            <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold tracking-wider uppercase">
              <ShieldCheck size={14} className="text-[#D4AF37]" />
              <span>Verified Manager</span>
            </div>

            {/* Avatar Column */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <MemberAvatar
                name={MANAGER_MEMBER.name}
                category="Manager"
                size="xl"
                imageUrl={MANAGER_MEMBER.profileImage}
                isManager={true}
              />
              <span className="mt-3 text-xs font-serif tracking-widest text-amber-400/90 uppercase font-semibold">
                HEAD OF TEAM
              </span>
            </div>

            {/* Info Column */}
            <div className="flex-1 flex flex-col items-center md:items-start">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-white tracking-wide">
                {MANAGER_MEMBER.name}
              </h3>
              
              <div className="mt-2 flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-600 text-black uppercase tracking-widest shadow-md">
                  {MANAGER_MEMBER.position}
                </span>
                <span className="text-xs text-amber-300 font-medium">
                  {MANAGER_MEMBER.roleBadge}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
                {MANAGER_MEMBER.description}
              </p>

              {/* Verified Contact Info & CTA */}
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3 w-full">
                {MANAGER_MEMBER.verifiedWhatsApp && (
                  <a
                    href={`https://wa.me/${MANAGER_MEMBER.verifiedWhatsApp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full text-xs font-bold tracking-widest text-black bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-600 hover:from-emerald-300 hover:to-teal-500 transition-all shadow-lg shadow-emerald-900/30 flex items-center gap-2 uppercase"
                  >
                    <MessageSquare size={16} />
                    <span>WhatsApp: {MANAGER_MEMBER.verifiedWhatsApp}</span>
                  </a>
                )}

                <button
                  onClick={() => onSelectMember(MANAGER_MEMBER)}
                  className="px-6 py-3 rounded-full text-xs font-bold tracking-widest text-amber-300 bg-neutral-900 border border-amber-500/40 hover:bg-amber-500/20 transition-all flex items-center gap-2 uppercase"
                >
                  <Sparkles size={16} className="text-amber-400" />
                  <span>Full Profile</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
