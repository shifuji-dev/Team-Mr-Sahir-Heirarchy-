import React, { useState } from 'react';
import { MemberCategory, Procedural3DAvatarConfig, TeamMember } from '../types';
import { MemberAvatar } from './MemberAvatar';
import { ProceduralAvatarBust } from './ProceduralAvatarBust';
import { X, Sparkles, RefreshCw, Layers, ShieldCheck, Check } from 'lucide-react';
import { ALL_VERIFIED_MEMBERS } from '../data/teamData';

interface ProceduralAvatarStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProceduralAvatarStudioModal: React.FC<ProceduralAvatarStudioModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember>(ALL_VERIFIED_MEMBERS[0]);
  const [customConfig, setCustomConfig] = useState<Procedural3DAvatarConfig>(
    selectedMember.proceduralAvatarConfig || {
      gender: 'male',
      skinTone: '#E0AC69',
      hairStyle: 'executive-sidepart',
      hairColor: '#1A1110',
      suitColor: '#0A0A0A',
      lapelAccent: 'gold-crown',
      backgroundTheme: 'royal-gold',
      expression: 'authoritative',
    }
  );

  if (!isOpen) return null;

  const handleMemberChange = (m: TeamMember) => {
    setSelectedMember(m);
    if (m.proceduralAvatarConfig) {
      setCustomConfig(m.proceduralAvatarConfig);
    }
  };

  const handleRandomize = () => {
    const skinTones = ['#E0AC69', '#F3C590', '#D1A374', '#C68B59', '#E8B98A'];
    const hairStyles: Procedural3DAvatarConfig['hairStyle'][] = [
      'executive-sidepart',
      'sleek-fade',
      'female-waves',
      'female-chic',
      'sharp-crop',
    ];
    const suitColors = ['#0A0A0A', '#121212', '#1A1815', '#0E0F12', '#161616'];
    const accents: Procedural3DAvatarConfig['lapelAccent'][] = [
      'gold-crown',
      'gold-star',
      'gold-shield',
      'gold-coin',
    ];

    setCustomConfig({
      gender: customConfig.gender === 'male' ? 'female' : 'male',
      skinTone: skinTones[Math.floor(Math.random() * skinTones.length)],
      hairStyle: hairStyles[Math.floor(Math.random() * hairStyles.length)],
      hairColor: '#1A1110',
      suitColor: suitColors[Math.floor(Math.random() * suitColors.length)],
      lapelAccent: accents[Math.floor(Math.random() * accents.length)],
      backgroundTheme: 'royal-gold',
      expression: 'executive',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Studio Card */}
      <div className="relative w-full max-w-3xl rounded-3xl p-[1px] bg-gradient-to-b from-amber-300 via-amber-500/80 to-yellow-900 shadow-2xl z-10 my-8">
        <div className="relative bg-neutral-950 p-6 sm:p-8 rounded-[23px] flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-300">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  3D Bust Character Studio
                </h3>
                <p className="text-xs text-neutral-400">
                  Procedural character generator & animated role frame previewer
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-amber-500/40"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left Preview Stage */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-neutral-900/90 border border-amber-500/30 relative">
              <div className="mb-2">
                <MemberAvatar
                  name={selectedMember.name}
                  category={selectedMember.category}
                  size="xl"
                  proceduralConfig={customConfig}
                  isManager={selectedMember.category === 'Manager'}
                  forceProcedural={true}
                />
              </div>

              <div className="mt-4 text-center">
                <span className="text-xs font-serif font-bold text-white block">
                  {selectedMember.name}
                </span>
                <span className="text-[11px] text-amber-400 font-semibold uppercase">
                  {selectedMember.position} • {selectedMember.roleBadge}
                </span>
              </div>

              <button
                onClick={handleRandomize}
                className="mt-4 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-400/50 text-amber-300 text-xs font-bold tracking-wider uppercase hover:bg-amber-500/30 transition-all flex items-center gap-2"
              >
                <RefreshCw size={14} />
                <span>Generate Random Bust</span>
              </button>
            </div>

            {/* Right Controls Panel */}
            <div className="md:col-span-7 space-y-4 text-left text-xs">
              {/* Member Selector */}
              <div>
                <label className="block text-neutral-400 font-bold uppercase mb-2">
                  Select Team Member:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ALL_VERIFIED_MEMBERS.map((m) => {
                    const isSel = selectedMember.id === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => handleMemberChange(m)}
                        className={`p-2 rounded-xl border text-left transition-all ${
                          isSel
                            ? 'bg-amber-500/20 border-amber-400 text-white font-bold'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-amber-500/40'
                        }`}
                      >
                        <span className="block truncate text-[11px]">{m.name}</span>
                        <span className="block text-[9px] text-amber-400/80">{m.category}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Skin Tone Selector */}
              <div>
                <label className="block text-neutral-400 font-bold uppercase mb-2">
                  Procedural Skin Tone:
                </label>
                <div className="flex gap-3">
                  {['#E0AC69', '#F3C590', '#D1A374', '#C68B59', '#E8B98A'].map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setCustomConfig({ ...customConfig, skinTone: tone })}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        customConfig.skinTone === tone
                          ? 'border-amber-400 scale-110 shadow-[0_0_8px_#D4AF37]'
                          : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: tone }}
                    />
                  ))}
                </div>
              </div>

              {/* Gender/Hair Style Toggle */}
              <div>
                <label className="block text-neutral-400 font-bold uppercase mb-2">
                  Gender & Hairstyle Model:
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setCustomConfig({
                        ...customConfig,
                        gender: 'male',
                        hairStyle: 'executive-sidepart',
                      })
                    }
                    className={`px-3 py-1.5 rounded-lg border uppercase text-[10px] font-bold ${
                      customConfig.gender === 'male'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Male Executive
                  </button>
                  <button
                    onClick={() =>
                      setCustomConfig({
                        ...customConfig,
                        gender: 'female',
                        hairStyle: 'female-waves',
                      })
                    }
                    className={`px-3 py-1.5 rounded-lg border uppercase text-[10px] font-bold ${
                      customConfig.gender === 'female'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    Female Executive
                  </button>
                </div>
              </div>

              {/* Lapel Crest Pin */}
              <div>
                <label className="block text-neutral-400 font-bold uppercase mb-2">
                  Role Insignia Pin:
                </label>
                <div className="flex gap-2">
                  {(['gold-crown', 'gold-star', 'gold-shield', 'gold-coin'] as const).map((pin) => (
                    <button
                      key={pin}
                      onClick={() => setCustomConfig({ ...customConfig, lapelAccent: pin })}
                      className={`px-2.5 py-1 rounded-lg border uppercase text-[10px] font-bold ${
                        customConfig.lapelAccent === pin
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                      }`}
                    >
                      {pin.replace('gold-', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="border-t border-neutral-800 pt-4 flex items-center justify-between text-xs text-neutral-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-amber-400" />
              <span>SVG Stroke Metallic Animation Active</span>
            </span>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 text-black font-extrabold uppercase text-xs hover:scale-105 transition-transform"
            >
              Done Previewing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
