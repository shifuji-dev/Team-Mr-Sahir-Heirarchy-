import React from 'react';
import { Procedural3DAvatarConfig, MemberCategory } from '../types';
import { getDefaultAvatarConfigForRole } from '../utils/proceduralAvatarGenerator';

interface ProceduralAvatarBustProps {
  config?: Procedural3DAvatarConfig;
  category: MemberCategory;
  name: string;
  className?: string;
}

export const ProceduralAvatarBust: React.FC<ProceduralAvatarBustProps> = ({
  config,
  category,
  name,
  className = 'w-full h-full',
}) => {
  const activeConfig = config || getDefaultAvatarConfigForRole(category, name);
  const { gender, skinTone, hairStyle, hairColor, suitColor, lapelAccent } = activeConfig;

  // Generate deterministic ID for SVG gradients
  const instanceId = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} select-none transform-gpu transition-transform duration-500 hover:scale-105`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Background Luxury Dark Metallic Gradient */}
        <radialGradient id={`bgGrad_${instanceId}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1A1813" />
          <stop offset="60%" stopColor="#0B0B09" />
          <stop offset="100%" stopColor="#040404" />
        </radialGradient>

        {/* Gold Rim Light Glow */}
        <radialGradient id={`goldRim_${instanceId}`} cx="50%" cy="20%" r="50%">
          <stop offset="0%" stopColor="#F5E0A3" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>

        {/* 3D Skin Gradient */}
        <linearGradient id={`skinGrad_${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3E0" stopOpacity="0.4" />
          <stop offset="30%" stopColor={skinTone} />
          <stop offset="100%" stopColor="#7A4D27" />
        </linearGradient>

        {/* Neck Shadow Gradient */}
        <linearGradient id={`neckShadow_${instanceId}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </linearGradient>

        {/* Hair Specular Gradient */}
        <linearGradient id={`hairGrad_${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#555555" />
          <stop offset="35%" stopColor={hairColor} />
          <stop offset="100%" stopColor="#0A0A0A" />
        </linearGradient>

        {/* Luxury Suit Metallic Gradient */}
        <linearGradient id={`suitGrad_${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A2A2A" />
          <stop offset="50%" stopColor={suitColor} />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>

        {/* Polished Gold Lapel Accent Gradient */}
        <linearGradient id={`goldLapel_${instanceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="40%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6400" />
        </linearGradient>

        {/* Soft Drop Shadow for 3D Depth */}
        <filter id={`dropShadow_${instanceId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* 1. Background Sphere Canvas */}
      <circle cx="100" cy="100" r="98" fill={`url(#bgGrad_${instanceId})`} />
      <circle cx="100" cy="100" r="98" fill={`url(#goldRim_${instanceId})`} />

      {/* 2. Bespoke Luxury Suit & Torso */}
      <g filter={`url(#dropShadow_${instanceId})`}>
        {/* Main Torso Jacket */}
        <path
          d="M 28,200 Q 50,135 100,130 Q 150,135 172,200 Z"
          fill={`url(#suitGrad_${instanceId})`}
        />

        {/* Inner Shirt Collar */}
        <polygon points="80,130 100,158 120,130 110,125 90,125" fill="#FAFAFA" />

        {/* Silk Black Tie */}
        <polygon points="96,132 104,132 106,170 100,180 94,170" fill="#0A0A0A" />

        {/* Polished Gold Lapels (Left & Right) */}
        <path d="M 38,190 L 82,130 L 92,142 L 55,200 Z" fill={`url(#goldLapel_${instanceId})`} />
        <path d="M 162,190 L 118,130 L 108,142 L 145,200 Z" fill={`url(#goldLapel_${instanceId})`} />

        {/* Gold Lapel Crest Pin */}
        {lapelAccent === 'gold-crown' && (
          <path d="M 68,162 L 72,156 L 76,162 L 80,156 L 82,166 L 66,166 Z" fill="#FFF2B2" />
        )}
        {lapelAccent === 'gold-star' && (
          <polygon points="74,156 76,161 81,161 77,164 78,169 74,166 70,169 71,164 67,161 72,161" fill="#FFF2B2" />
        )}
        {lapelAccent === 'gold-shield' && (
          <path d="M 70,156 L 78,156 L 78,164 Q 74,168 70,164 Z" fill="#FFF2B2" />
        )}
        {lapelAccent === 'gold-coin' && (
          <circle cx="74" cy="162" r="5" fill="#FFF2B2" stroke="#8A6400" strokeWidth="1" />
        )}
      </g>

      {/* 3. Neck & Chin Structure */}
      <g filter={`url(#dropShadow_${instanceId})`}>
        {/* Neck Base */}
        <path d="M 82,100 L 118,100 L 114,134 L 86,134 Z" fill={`url(#skinGrad_${instanceId})`} />
        {/* Neck Shadow under Chin */}
        <path d="M 82,100 Q 100,118 118,100 L 114,112 Q 100,126 86,112 Z" fill={`url(#neckShadow_${instanceId})`} />
      </g>

      {/* 4. Head, Jawline, & Ears */}
      <g filter={`url(#dropShadow_${instanceId})`}>
        {/* Left & Right Ears */}
        <ellipse cx="64" cy="80" rx="6" ry="10" fill={skinTone} />
        <ellipse cx="136" cy="80" rx="6" ry="10" fill={skinTone} />

        {/* Main Face Contour (Sculpted 3D Jaw) */}
        <path
          d="M 68,60 C 68,40 132,40 132,60 C 132,88 120,110 100,110 C 80,110 68,88 68,60 Z"
          fill={`url(#skinGrad_${instanceId})`}
        />

        {/* 3D Specular Nose Bridge & Cheek Highlights */}
        <path d="M 98,72 L 102,72 L 104,86 Q 100,90 96,86 Z" fill="#FFFFFF" opacity="0.25" />
        <ellipse cx="80" cy="74" rx="8" ry="4" fill="#FFFFFF" opacity="0.12" />
        <ellipse cx="120" cy="74" rx="8" ry="4" fill="#FFFFFF" opacity="0.12" />

        {/* Eyes & Eyebrows */}
        {/* Brows */}
        <path d="M 76,64 Q 85,60 92,65" stroke={hairColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M 124,64 Q 115,60 108,65" stroke={hairColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Eye Sockets & Pupils */}
        <ellipse cx="84" cy="70" rx="6" ry="4" fill="#FAFAFA" />
        <ellipse cx="116" cy="70" rx="6" ry="4" fill="#FAFAFA" />
        <circle cx="84" cy="70" r="3" fill="#1A1110" />
        <circle cx="116" cy="70" r="3" fill="#1A1110" />
        {/* Eye Catchlight (White Catch Sparkle) */}
        <circle cx="85" cy="69" r="1" fill="#FFFFFF" />
        <circle cx="117" cy="69" r="1" fill="#FFFFFF" />

        {/* Lips / Confident Mouth */}
        <path d="M 88,96 Q 100,102 112,96" stroke="#9E5D4B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* 5. Hair Styles (Male & Female Variations) */}
      <g filter={`url(#dropShadow_${instanceId})`}>
        {gender === 'female' ? (
          <>
            {/* Female Elegant Haircut / Waves */}
            <path
              d="M 60,65 C 55,30 80,20 100,20 C 120,20 145,30 140,65 C 145,85 142,110 138,125 C 132,110 132,65 125,50 C 110,40 90,40 75,50 C 68,65 68,110 62,125 C 58,110 55,85 60,65 Z"
              fill={`url(#hairGrad_${instanceId})`}
            />
            {/* Front Bang Sweep */}
            <path d="M 72,42 C 85,32 115,35 128,48 C 112,42 88,40 72,42 Z" fill="#666666" opacity="0.4" />
          </>
        ) : hairStyle === 'executive-sidepart' ? (
          <>
            {/* Executive Molded Side Part */}
            <path
              d="M 64,55 C 62,32 82,22 100,22 C 122,22 138,32 136,55 C 132,42 120,32 100,32 C 82,32 68,40 64,55 Z"
              fill={`url(#hairGrad_${instanceId})`}
            />
            <path d="M 66,50 Q 100,24 134,48 Q 100,34 66,50 Z" fill="#888888" opacity="0.3" />
          </>
        ) : (
          <>
            {/* Sleek Fade / Short Crop */}
            <path
              d="M 65,58 C 65,34 80,24 100,24 C 120,24 135,34 135,58 C 130,46 118,36 100,36 C 82,36 70,46 65,58 Z"
              fill={`url(#hairGrad_${instanceId})`}
            />
          </>
        )}
      </g>
    </svg>
  );
};
