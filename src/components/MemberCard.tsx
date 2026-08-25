import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { TeamMember } from '../types';
import { MemberAvatar } from './MemberAvatar';
import { ShieldCheck, ChevronRight, Sparkles } from 'lucide-react';

interface MemberCardProps {
  member: TeamMember;
  onSelect?: (member: TeamMember) => void;
  isCenter?: boolean;
}

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  onSelect,
  isCenter = true,
}) => {
  // Motion values for smooth 3D tilt reacting dynamically to mouse movement
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth physics spring for organic 3D card tilt
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (width === 0 || height === 0) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isManager = member.category === 'Manager';

  return (
    <motion.div
      className="group relative w-full max-w-sm mx-auto cursor-pointer select-none perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect && onSelect(member)}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Outer Glow Frame */}
      <div
        className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-b ${
          isManager
            ? 'from-amber-300 via-amber-500/80 to-yellow-800 opacity-90 shadow-[0_0_25px_rgba(212,175,55,0.3)]'
            : isCenter
            ? 'from-amber-400/70 via-neutral-700 to-amber-900/50 opacity-70 group-hover:opacity-100 group-hover:from-amber-300'
            : 'from-amber-500/30 via-neutral-800 to-amber-950/30 opacity-40'
        } transition-all duration-300 rounded-2xl blur-[1px]`}
      />

      {/* Main Metallic Card Surface */}
      <div className="relative rounded-2xl metallic-card p-6 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col items-center text-center group-hover:border-[#D4AF37]/60 group-hover:gold-glow transition-all transform-gpu">
        {/* Dynamic Reflective Light Highlight */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.15),transparent_60%)]" />

        {/* Top Gold Corner Accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent pointer-events-none" />
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[10px] font-semibold text-[#D4AF37] uppercase tracking-widest">
          <ShieldCheck size={12} className="text-[#D4AF37]" />
          <span>Verified</span>
        </div>

        {/* Avatar */}
        <div className="mt-2 mb-4 transform-gpu transition-transform duration-300 group-hover:scale-105">
          <MemberAvatar
            name={member.name}
            category={member.category}
            size={isManager ? 'lg' : 'md'}
            imageUrl={member.profileImage}
            proceduralConfig={member.proceduralAvatarConfig}
            isManager={isManager}
          />
        </div>

        {/* Member Name */}
        <h3 className="text-xl md:text-2xl font-serif font-bold text-white tracking-wide group-hover:text-amber-200 transition-colors">
          {member.name}
        </h3>

        {/* Position & Role Badge */}
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 tracking-wider uppercase">
            {member.position}
          </span>
          <span className="text-xs text-neutral-400 font-medium">
            • {member.roleBadge}
          </span>
        </div>

        {/* Short Description */}
        {member.description && (
          <p className="mt-3 text-xs md:text-sm text-neutral-300/80 line-clamp-2 leading-relaxed px-2 font-sans">
            {member.description}
          </p>
        )}

        {/* Action Button */}
        <div className="mt-5 w-full pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:text-amber-300 transition-colors">
          <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
            <Sparkles size={13} className="text-amber-400" />
            <span>View Profile</span>
          </span>
          <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};
