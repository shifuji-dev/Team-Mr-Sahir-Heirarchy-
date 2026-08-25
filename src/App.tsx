import React, { useState } from 'react';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManagerSection } from './components/ManagerSection';
import { CarouselSystem } from './components/CarouselSystem';
import { OrganizationHierarchy } from './components/OrganizationHierarchy';
import { TeamNetwork } from './components/TeamNetwork';
import { JoinSection } from './components/JoinSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MemberDetailModal } from './components/MemberDetailModal';
import { JoinModal } from './components/JoinModal';
import { ProceduralAvatarStudioModal } from './components/ProceduralAvatarStudioModal';

import {
  ASSISTANTS_MEMBERS,
  ADMINS_MEMBERS,
  COIN_SELLERS_MEMBERS,
} from './data/teamData';
import { TeamMember } from './types';

export default function App() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [is3DStudioOpen, setIs3DStudioOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-100 font-sans selection:bg-[#D4AF37] selection:text-black overflow-x-hidden relative dot-pattern">
      {/* Background Animated Particle Canvas */}
      <ParticleCanvas />

      {/* Floating Navigation Bar */}
      <Navbar
        onOpenJoin={() => setIsJoinModalOpen(true)}
        onOpenContact={() => scrollToSection('contact')}
        onOpen3DStudio={() => setIs3DStudioOpen(true)}
      />

      <main className="relative z-10">
        {/* 1. HERO SECTION */}
        <HeroSection
          onMeetTeam={() => scrollToSection('manager')}
          onOurOrganization={() => scrollToSection('organization')}
        />

        {/* 2. MANAGER SECTION */}
        <ManagerSection onSelectMember={(m) => setSelectedMember(m)} />

        {/* 3. OUR ASSISTANTS CAROUSEL */}
        <div id="assistants">
          <CarouselSystem
            title="OUR ASSISTANTS"
            subtitle="Executive support team coordinating daily managerial operations and team communication."
            members={ASSISTANTS_MEMBERS}
            onSelectMember={(m) => setSelectedMember(m)}
          />
        </div>

        {/* 4. OUR ADMINS CAROUSEL */}
        <div id="admins" className="bg-neutral-950/80 py-4 border-y border-neutral-900">
          <CarouselSystem
            title="OUR ADMINS"
            subtitle="Senior administration overseeing network protocol, operational discipline, and host moderation."
            members={ADMINS_MEMBERS}
            onSelectMember={(m) => setSelectedMember(m)}
          />
        </div>

        {/* 5. COIN SELLERS CAROUSEL */}
        <div id="coin-sellers">
          <CarouselSystem
            title="COIN SELLERS"
            subtitle="Official verified merchant partners managing secure digital asset transactions and distribution."
            members={COIN_SELLERS_MEMBERS}
            onSelectMember={(m) => setSelectedMember(m)}
          />
        </div>

        {/* 6. OUR ORGANIZATION (HIERARCHY) */}
        <OrganizationHierarchy
          onSelectMember={(m) => setSelectedMember(m)}
        />

        {/* 7. TEAM NETWORK */}
        <TeamNetwork />

        {/* 8. JOIN TEAM */}
        <JoinSection
          onOpenJoinModal={() => setIsJoinModalOpen(true)}
          onOpenContact={() => scrollToSection('contact')}
        />

        {/* 9. CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* 10. FOOTER */}
      <Footer />

      {/* Member Detail Dialog Modal */}
      <MemberDetailModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />

      {/* Join Application Modal */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />

      {/* 3D Character Studio Modal */}
      <ProceduralAvatarStudioModal
        isOpen={is3DStudioOpen}
        onClose={() => setIs3DStudioOpen(false)}
      />
    </div>
  );
}
