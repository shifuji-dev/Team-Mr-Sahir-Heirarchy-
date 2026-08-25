import React from 'react';
import { Crown, Shield, Award, Sparkles, Star, ShieldCheck } from 'lucide-react';
import { MemberCategory } from '../types';

interface RoleFrameProps {
  category: MemberCategory;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isManager?: boolean;
  roleTitle?: string;
  children: React.ReactNode;
}

export const RoleFrame: React.FC<RoleFrameProps> = ({
  category,
  size = 'md',
  isManager = false,
  roleTitle,
  children,
}) => {
  const displayRole = roleTitle || (isManager ? 'MANAGER' : category.toUpperCase());

  // Sizing definitions for outer frame wrapper, badges, and offset paddings
  const frameSizes = {
    sm: {
      padding: 'p-1.5 pb-2.5',
      crownSize: 12,
      badgeSize: 14,
      badgeOffset: '-top-2.5',
      bottomBadgeOffset: '-bottom-2',
      orbitSize: 'w-1.5 h-1.5',
      strokeWidth: 1.5,
      roleTextSize: 'text-[6px] sm:text-[7px] px-1.5 py-[1px]',
    },
    md: {
      padding: 'p-2.5 pb-3.5',
      crownSize: 15,
      badgeSize: 18,
      badgeOffset: '-top-3',
      bottomBadgeOffset: '-bottom-2.5',
      orbitSize: 'w-2 h-2',
      strokeWidth: 2,
      roleTextSize: 'text-[8px] sm:text-[9px] px-2 py-0.5',
    },
    lg: {
      padding: 'p-3.5 pb-4.5',
      crownSize: 18,
      badgeSize: 22,
      badgeOffset: '-top-3.5',
      bottomBadgeOffset: '-bottom-3',
      orbitSize: 'w-2.5 h-2.5',
      strokeWidth: 2,
      roleTextSize: 'text-[9px] sm:text-[10px] px-2.5 py-0.5',
    },
    xl: {
      padding: 'p-4 md:p-5 pb-5 md:pb-6',
      crownSize: 24,
      badgeSize: 28,
      badgeOffset: '-top-4.5',
      bottomBadgeOffset: '-bottom-3.5',
      orbitSize: 'w-3 h-3',
      strokeWidth: 2.5,
      roleTextSize: 'text-[10px] sm:text-[11px] px-3 py-1',
    },
  }[size];

  // Specific Frame per Category
  if (isManager || category === 'Manager') {
    return (
      <div className="relative inline-block flex-shrink-0 group">
        {/* Outer Pulsing Golden Aura Glow */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#D4AF37]/40 via-[#F5E0A3]/25 to-[#B8860B]/40 blur-md animate-pulse-glow pointer-events-none" />

        {/* Outer Rotating Conic Metallic Gold Gradient Ring */}
        <div className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,#D4AF37,#1A1A1A,#F5E0A3,#B8860B,#1A1A1A,#D4AF37)] animate-spin-slow opacity-90 p-[2px]">
          <div className="w-full h-full rounded-full bg-[#050505]" />
        </div>

        {/* Counter-rotating SVG Milled Gold Dash Ring */}
        <div className="absolute -inset-1.5 pointer-events-none animate-spin-reverse opacity-80">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="url(#managerGoldGrad)"
              strokeWidth={frameSizes.strokeWidth}
              strokeDasharray="4 8 2 6"
              className="animate-shimmer-dash"
            />
            <defs>
              <linearGradient id="managerGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#F5E0A3" />
                <stop offset="100%" stopColor="#B8860B" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Orbiting Bright Golden Light Particle */}
        <div className="absolute inset-0 pointer-events-none animate-orbit z-10">
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 ${frameSizes.orbitSize} rounded-full bg-[#F5E0A3] shadow-[0_0_10px_#D4AF37]`}>
            <div className="w-full h-full rounded-full bg-white animate-ping opacity-75" />
          </div>
        </div>

        {/* Top Center Royal Imperial Crown Crest Badge */}
        <div className={`absolute ${frameSizes.badgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center p-1 sm:p-1.5 rounded-full bg-[#0D0D0D] border border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)] group-hover:scale-110 transition-transform`}>
          <Crown size={frameSizes.crownSize} className="text-[#F5E0A3] fill-[#D4AF37]/30 animate-pulse" />
        </div>

        {/* Bottom Center Role Plate */}
        <div className={`absolute ${frameSizes.bottomBadgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center ${frameSizes.roleTextSize} rounded-full bg-[#080808] border border-[#D4AF37] text-[#F5E0A3] font-extrabold tracking-widest uppercase shadow-[0_0_12px_rgba(212,175,55,0.5)] whitespace-nowrap`}>
          <span>{displayRole}</span>
        </div>

        {/* Inner Profile Content Container */}
        <div className={`relative z-10 ${frameSizes.padding}`}>
          {children}
        </div>
      </div>
    );
  }

  if (category === 'Assistant') {
    return (
      <div className="relative inline-block flex-shrink-0 group">
        {/* Outer Glow Halo */}
        <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-200/20 to-amber-700/20 blur-sm animate-pulse-glow pointer-events-none" />

        {/* Rotating Geometric Octagon Metallic Frame */}
        <div className="absolute -inset-1 pointer-events-none animate-spin-slow">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <polygon
              points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30"
              fill="none"
              stroke="url(#assistantGrad)"
              strokeWidth={frameSizes.strokeWidth}
              strokeDasharray="6 4"
            />
            <defs>
              <linearGradient id="assistantGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#996515" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Corner Metallic Gold Brackets (4 Cardinal Points) */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#D4AF37] rounded-tl z-10" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#D4AF37] rounded-tr z-10" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#D4AF37] rounded-bl z-10" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#D4AF37] rounded-br z-10" />

        {/* Top Center Executive Star Badge */}
        <div className={`absolute ${frameSizes.badgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center p-1 rounded-full bg-[#0D0D0D] border border-[#D4AF37]/80 shadow-[0_0_8px_rgba(212,175,55,0.4)] group-hover:rotate-12 transition-transform`}>
          <Award size={frameSizes.crownSize} className="text-[#F5E0A3]" />
        </div>

        {/* Bottom Center Role Plate */}
        <div className={`absolute ${frameSizes.bottomBadgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center ${frameSizes.roleTextSize} rounded-full bg-[#080808] border border-[#D4AF37]/80 text-[#F5E0A3] font-bold tracking-wider uppercase shadow-[0_0_8px_rgba(212,175,55,0.3)] whitespace-nowrap`}>
          <span>{displayRole}</span>
        </div>

        {/* Inner Profile Content Container */}
        <div className={`relative z-10 ${frameSizes.padding}`}>
          {children}
        </div>
      </div>
    );
  }

  if (category === 'Coin Seller') {
    return (
      <div className="relative inline-block flex-shrink-0 group">
        {/* Outer Golden Asset Radiance */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-amber-400/30 via-yellow-300/30 to-amber-600/30 blur-md animate-pulse-glow pointer-events-none" />

        {/* Milled Gold Coin Edge Ring (Spinning Gear / Serrated Dash) */}
        <div className="absolute -inset-1 pointer-events-none animate-spin-slow">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="url(#coinSellerGrad)"
              strokeWidth={frameSizes.strokeWidth * 1.3}
              strokeDasharray="2 3"
            />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
            <defs>
              <linearGradient id="coinSellerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5E0A3" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8A6400" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Orbiting Golden Coin Particle */}
        <div className="absolute inset-0 pointer-events-none animate-orbit z-10">
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 ${frameSizes.orbitSize} rounded-full bg-[#F5E0A3] shadow-[0_0_8px_#D4AF37]`}>
            <div className="w-full h-full rounded-full bg-[#D4AF37] animate-ping opacity-75" />
          </div>
        </div>

        {/* Top Center Sparkling Asset Badge */}
        <div className={`absolute ${frameSizes.badgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center p-1 rounded-full bg-[#0D0D0D] border border-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.5)] group-hover:scale-110 transition-transform`}>
          <Sparkles size={frameSizes.crownSize} className="text-[#F5E0A3] animate-pulse" />
        </div>

        {/* Bottom Center Role Plate */}
        <div className={`absolute ${frameSizes.bottomBadgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center ${frameSizes.roleTextSize} rounded-full bg-[#080808] border border-[#D4AF37] text-[#F5E0A3] font-bold tracking-wider uppercase shadow-[0_0_10px_rgba(212,175,55,0.4)] whitespace-nowrap`}>
          <span>{displayRole}</span>
        </div>

        {/* Inner Profile Content Container */}
        <div className={`relative z-10 ${frameSizes.padding}`}>
          {children}
        </div>
      </div>
    );
  }

  // Admin Frame (default)
  return (
    <div className="relative inline-block flex-shrink-0 group">
      {/* Outer Guardian Shield Glow */}
      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-400/20 to-amber-700/20 blur-sm animate-pulse-glow pointer-events-none" />

      {/* Dual Ring Shield Perimeter */}
      <div className="absolute -inset-1 pointer-events-none animate-spin-slow">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="47"
            fill="none"
            stroke="url(#adminShieldGrad)"
            strokeWidth={frameSizes.strokeWidth}
            strokeDasharray="12 6 4 6"
          />
          <defs>
            <linearGradient id="adminShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="#F5E0A3" />
              <stop offset="100%" stopColor="#B8860B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute -inset-1 pointer-events-none animate-spin-reverse opacity-60">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="0.8"
            strokeDasharray="2 8"
          />
        </svg>
      </div>

      {/* Top Center Shield Crest Badge */}
      <div className={`absolute ${frameSizes.badgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center p-1 rounded-full bg-[#0D0D0D] border border-[#D4AF37]/90 shadow-[0_0_8px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform`}>
        <ShieldCheck size={frameSizes.crownSize} className="text-[#F5E0A3]" />
      </div>

      {/* Bottom Center Role Plate */}
      <div className={`absolute ${frameSizes.bottomBadgeOffset} left-1/2 -translate-x-1/2 z-20 flex items-center justify-center ${frameSizes.roleTextSize} rounded-full bg-[#080808] border border-[#D4AF37]/80 text-[#F5E0A3] font-bold tracking-wider uppercase shadow-[0_0_8px_rgba(212,175,55,0.3)] whitespace-nowrap`}>
        <span>{displayRole}</span>
      </div>

      {/* Inner Profile Content Container */}
      <div className={`relative z-10 ${frameSizes.padding}`}>
        {children}
      </div>
    </div>
  );
};
