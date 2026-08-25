import React from 'react';
import { NETWORK_NODES } from '../data/teamData';
import { NetworkNode } from '../types';
import { Network, Crown, Shield, Users, ArrowDown, Activity } from 'lucide-react';

export const TeamNetwork: React.FC = () => {
  return (
    <section id="network" className="py-16 md:py-24 relative overflow-hidden">
      {/* Subtle Network Pattern Overlay */}
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
            <Network size={14} className="text-amber-400" />
            <span>CONNECTED DIGITAL ECOSYSTEM</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-white tracking-tight">
            TEAM NETWORK
          </h2>
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-xl mx-auto">
            A synchronized digital network linking core executive leadership down to active broadcast talent.
          </p>
        </div>

        {/* Connected Node Graph Visualizer */}
        <div className="relative max-w-2xl mx-auto metallic-card rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-2xl backdrop-blur-xl">
          {/* Central Connecting Vertical Beam */}
          <div className="absolute left-1/2 top-12 bottom-12 w-[2px] -translate-x-1/2 bg-gradient-to-b from-amber-300 via-amber-500/50 to-amber-900/30 z-0" />

          {/* Network Nodes */}
          <div className="relative z-10 flex flex-col items-center gap-8 md:gap-10">
            {NETWORK_NODES.map((node, index) => {
              const isManager = node.category === 'Manager';

              return (
                <div key={node.id} className="relative flex flex-col items-center w-full max-w-md group">
                  {/* Node Card */}
                  <div
                    className={`w-full p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between shadow-xl ${
                      isManager
                        ? 'bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border-amber-400 shadow-amber-500/20 scale-[1.03]'
                        : 'bg-neutral-900/90 border-amber-500/30 hover:border-amber-400/80 hover:bg-neutral-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Status Pulse Indicator */}
                      <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/15 border border-amber-500/40">
                        <Activity size={16} className="text-amber-400 animate-pulse" />
                      </div>

                      <div>
                        <h4 className="text-base sm:text-lg font-serif font-bold text-white group-hover:text-amber-200">
                          {node.label}
                        </h4>
                        <span className="text-xs text-amber-400/80 font-medium">
                          {node.role}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/10 border border-amber-500/30 text-amber-300">
                        {node.category} TIER
                      </span>
                    </div>
                  </div>

                  {/* Animated Connecting Node Beam */}
                  {index < NETWORK_NODES.length - 1 && (
                    <div className="my-2 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-neutral-950 border border-amber-500/50 flex items-center justify-center text-amber-400 z-10 shadow-md">
                        <ArrowDown size={12} className="animate-bounce" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-4 border-t border-neutral-800 text-center">
            <span className="text-xs text-neutral-400 font-sans">
              Synchronized Organization Architecture • Modular Node Slots Ready for Expansion
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
