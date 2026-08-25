import React, { useState } from 'react';
import { MemberCategory, Procedural3DAvatarConfig } from '../types';
import { RoleFrame } from './RoleFrame';
import { ProceduralAvatarBust } from './ProceduralAvatarBust';

interface MemberAvatarProps {
  name: string;
  category: MemberCategory;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  imageUrl?: string;
  proceduralConfig?: Procedural3DAvatarConfig;
  isManager?: boolean;
  roleTitle?: string;
  forceProcedural?: boolean;
}

export const MemberAvatar: React.FC<MemberAvatarProps> = ({
  name,
  category,
  size = 'md',
  imageUrl,
  proceduralConfig,
  isManager = false,
  roleTitle,
  forceProcedural = false,
}) => {
  const [imgError, setImgError] = useState(false);

  // Size dimensions
  const dimensions = {
    sm: 'w-12 h-12 text-sm',
    md: 'w-20 h-20 text-xl',
    lg: 'w-28 h-28 text-3xl',
    xl: 'w-36 h-36 md:w-44 md:h-44 text-4xl',
  }[size];

  const shouldRenderProcedural = forceProcedural || !imageUrl || imgError;

  return (
    <RoleFrame category={category} size={size} isManager={isManager} roleTitle={roleTitle}>
      {/* Inner Avatar Container (never obscured by frame) */}
      <div className={`relative ${dimensions} rounded-full overflow-hidden bg-neutral-950 flex items-center justify-center border border-[#D4AF37]/50 shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]`}>
        {shouldRenderProcedural ? (
          <ProceduralAvatarBust
            config={proceduralConfig}
            category={category}
            name={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
      </div>
    </RoleFrame>
  );
};


