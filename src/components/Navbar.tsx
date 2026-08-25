import React, { useState, useEffect } from 'react';
import { Menu, X, Crown, Shield, Phone, Users, Network } from 'lucide-react';
import { logoEmblemImage } from '../data/teamData';

interface NavbarProps {
  onOpenJoin: () => void;
  onOpenContact: () => void;
  onOpen3DStudio?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoin, onOpenContact, onOpen3DStudio }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'MANAGER', href: '#manager' },
    { name: 'ASSISTANTS', href: '#assistants' },
    { name: 'ADMINS', href: '#admins' },
    { name: 'COIN SELLERS', href: '#coin-sellers' },
    { name: 'ORGANIZATION', href: '#organization' },
    { name: 'NETWORK', href: '#network' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-full px-5 py-2.5 transition-all duration-300 flex items-center justify-between border ${
          isScrolled
            ? 'bg-neutral-950/90 backdrop-blur-md border-amber-500/30 shadow-2xl shadow-black/80'
            : 'bg-neutral-900/40 backdrop-blur-sm border-amber-500/20'
        }`}
      >
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full overflow-hidden p-[1px] bg-gradient-to-r from-amber-300 via-amber-500 to-yellow-700 shadow-md">
            <img
              src={logoEmblemImage}
              alt="Team Mr Sahir Crest"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-serif font-extrabold text-base md:text-lg tracking-[0.2em] text-white group-hover:text-[#D4AF37] transition-colors">
            TEAM <span className="gold-gradient-text">MR SAHIR</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold tracking-widest text-neutral-300 hover:text-amber-300 transition-colors py-1 uppercase"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          {onOpen3DStudio && (
            <button
              onClick={onOpen3DStudio}
              className="px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider text-amber-300 bg-amber-500/10 border border-amber-500/40 hover:bg-amber-500/20 transition-all uppercase flex items-center gap-1.5"
            >
              <Crown size={12} className="text-amber-400 animate-pulse" />
              <span>3D Busts</span>
            </button>
          )}
          <button
            onClick={onOpenContact}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider text-neutral-300 bg-neutral-900 border border-neutral-800 hover:text-white transition-all uppercase"
          >
            Contact
          </button>
          <button
            onClick={onOpenJoin}
            className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider text-black bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 hover:from-amber-100 hover:to-yellow-400 shadow-md shadow-amber-500/20 transition-all uppercase"
          >
            Join Team
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="xl:hidden p-2 rounded-lg bg-neutral-900 border border-amber-500/30 text-amber-300 hover:text-white transition-colors"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-4 top-16 z-50 p-6 rounded-2xl bg-neutral-950/98 border border-amber-500/40 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold tracking-wider text-neutral-200 hover:text-amber-300 py-2 border-b border-neutral-900 uppercase"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-bold tracking-widest text-amber-300 bg-amber-500/10 border border-amber-500/30 text-center uppercase"
              >
                Contact Team
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenJoin();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-extrabold tracking-widest text-black bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 text-center uppercase shadow-lg shadow-amber-500/20"
              >
                Join Team MR SAHIR
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
