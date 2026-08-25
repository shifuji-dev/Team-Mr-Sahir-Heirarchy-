import React, { useState } from 'react';
import { HIERARCHY_LEVELS } from '../data/teamData';
import { HierarchyLevel, TeamMember } from '../types';
import { Crown, Shield, Users, Mic, TrendingUp, ChevronDown, ChevronRight, Info } from 'lucide-react';

interface OrganizationHierarchyProps {
  onSelectMember: (member: TeamMember) => void;
}

export const OrganizationHierarchy: React.FC<OrganizationHierarchyProps> = ({ onSelectMember }) => {
  const [selectedLevel, setSelectedLevel] = useState<HierarchyLevel>(HIERARCHY_LEVELS[0]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown size={20} className="text-amber-400" />;
      case 'Shield':
        return <Shield size={20} className="text-amber-300" />;
      case 'TrendingUp':
        return <TrendingUp size={20} className="text-amber-300" />;
      case 'Users':
        return <Users size={20} className="text-amber-300" />;
      case 'Mic':
        return <Mic size={20} className="text-amber-300" />;
      default:
        return <Shield size={20} className="text-amber-300" />;
    }
  };

  return (
    <section id="organization" className="py-16 md:py-24 relative overflow-hidden bg-neutral-950/60 border-y border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
            <span>HIERARCHICAL STRUCTURE</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-white tracking-tight">
            OUR ORGANIZATION
          </h2>
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-xl mx-auto">
            The structured leadership flow driving coordination across all administrative and operational levels.
          </p>
        </div>

        {/* Hierarchy Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Level Flow Selector Track (Left / Mobile Top) */}
          <div className="lg:col-span-5 flex flex-col gap-3 relative">
            {HIERARCHY_LEVELS.map((lvl, index) => {
              const isSelected = selectedLevel.id === lvl.id;
              const isLast = index === HIERARCHY_LEVELS.length - 1;

              return (
                <div key={lvl.id} className="relative flex flex-col items-center w-full">
                  {/* Level Node Card */}
                  <button
                    onClick={() => setSelectedLevel(lvl)}
                    className={`w-full p-4 md:p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-950/80 via-neutral-900 to-neutral-950 border-amber-400/80 shadow-lg shadow-amber-500/20 scale-[1.02]'
                        : 'bg-neutral-900/60 border-neutral-800 hover:border-amber-500/40 hover:bg-neutral-900'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl border ${
                        isSelected 
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300' 
                          : 'bg-neutral-800/80 border-neutral-700 text-neutral-400 group-hover:text-amber-300'
                      }`}>
                        {getIcon(lvl.iconName)}
                      </div>
                      <div>
                        <h4 className="text-base md:text-lg font-serif font-bold text-white group-hover:text-amber-200">
                          {lvl.title}
                        </h4>
                        <span className="text-xs text-amber-400/80 font-medium">
                          {lvl.countInfo}
                        </span>
                      </div>
                    </div>

                    <ChevronRight size={20} className={`text-amber-400 transform transition-transform ${isSelected ? 'translate-x-1' : 'opacity-40 group-hover:opacity-100'}`} />
                  </button>

                  {/* Flow Arrow Line to next level */}
                  {!isLast && (
                    <div className="h-5 w-[2px] bg-gradient-to-b from-amber-500/60 to-neutral-800 my-1 flex items-center justify-center">
                      <ChevronDown size={12} className="text-amber-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Detailed Level Panel (Right / Desktop Main) */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 metallic-card border border-amber-500/30 backdrop-blur-xl shadow-2xl relative min-h-[380px] flex flex-col justify-between">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              {/* Header Info */}
              <div className="flex items-center gap-3 border-b border-neutral-800 pb-4 mb-6">
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30">
                  {getIcon(selectedLevel.iconName)}
                </div>
                <div>
                  <span className="text-xs text-amber-400 font-bold tracking-widest uppercase">
                    ORGANIZATIONAL LEVEL {selectedLevel.order}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">
                    {selectedLevel.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm md:text-base text-neutral-300 leading-relaxed font-sans mb-6">
                {selectedLevel.description}
              </p>

              {/* Members List in this Level */}
              <div>
                <h5 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  Members & Roster in this Level:
                </h5>

                {selectedLevel.members.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedLevel.members.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => onSelectMember(m)}
                        className="p-3 rounded-xl bg-neutral-950 border border-amber-500/20 hover:border-amber-400/60 flex items-center justify-between text-left transition-all hover:scale-[1.02]"
                      >
                        <div>
                          <span className="text-sm font-serif font-bold text-white">
                            {m.name}
                          </span>
                          <span className="block text-[11px] text-amber-400/80 font-medium">
                            {m.position}
                          </span>
                        </div>
                        <span className="text-xs text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30 uppercase">
                          View
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-start gap-3">
                    <Info size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-neutral-200">
                        Active Organizational Tier
                      </span>
                      <p className="text-xs text-neutral-400 mt-1">
                        This level represents team members within this organizational tier. Individual profiles can be added dynamically as team onboarding progresses.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Summary */}
            <div className="mt-8 pt-4 border-t border-neutral-800 text-xs text-neutral-500 flex items-center justify-between">
              <span>TEAM MR SAHIR • STRUCTURE</span>
              <span className="text-amber-400 font-semibold">{selectedLevel.countInfo}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
