import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TeamMember } from '../types';
import { MemberCard } from './MemberCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselSystemProps {
  title: string;
  subtitle?: string;
  members: TeamMember[];
  onSelectMember: (member: TeamMember) => void;
  autoPlayInterval?: number;
}

export const CarouselSystem: React.FC<CarouselSystemProps> = ({
  title,
  subtitle,
  members,
  onSelectMember,
  autoPlayInterval = 5000,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Check reduced motion
  const prefersReducedMotion = useRef(false);
  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % members.length);
  }, [members.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + members.length) % members.length);
  }, [members.length]);

  // Autoplay
  useEffect(() => {
    if (isPaused || members.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPaused, members.length, autoPlayInterval, handleNext]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 40;
    const isRightSwipe = distance < -40;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
    setTimeout(() => setIsPaused(false), 3000);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!carouselRef.current) return;
      const rect = carouselRef.current.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!isVisible) return;

      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  if (members.length === 0) return null;

  return (
    <section
      ref={carouselRef}
      className="py-12 md:py-20 relative overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-8 md:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
          <span>TEAM SECTION</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-white tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      {/* Main Carousel Display */}
      <div
        className="relative max-w-6xl mx-auto px-4 touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Carousel Inner Cards Track */}
        <div className="relative min-h-[420px] md:min-h-[460px] flex items-center justify-center">
          {members.map((member, index) => {
            // Calculate relative index position
            let offset = index - activeIndex;
            if (offset < -Math.floor(members.length / 2)) {
              offset += members.length;
            } else if (offset > Math.floor(members.length / 2)) {
              offset -= members.length;
            }

            const isCenter = offset === 0;
            const isPrev = offset === -1 || (activeIndex === 0 && index === members.length - 1);
            const isNext = offset === 1 || (activeIndex === members.length - 1 && index === 0);

            // Compute styling transforms
            let translateX = '0%';
            let scale = 1;
            let opacity = 1;
            let zIndex = 10;
            let blur = 'none';

            if (isCenter) {
              translateX = '0%';
              scale = 1.05;
              opacity = 1;
              zIndex = 30;
            } else if (isPrev) {
              translateX = '-70%';
              scale = 0.85;
              opacity = 0.65;
              zIndex = 20;
              blur = 'blur(1px)';
            } else if (isNext) {
              translateX = '70%';
              scale = 0.85;
              opacity = 0.65;
              zIndex = 20;
              blur = 'blur(1px)';
            } else {
              translateX = offset < 0 ? '-130%' : '130%';
              scale = 0.7;
              opacity = 0;
              zIndex = 10;
              blur = 'blur(4px)';
            }

            return (
              <div
                key={member.id}
                className="absolute top-0 w-full max-w-xs md:max-w-sm transition-all duration-500 ease-out"
                style={{
                  transform: prefersReducedMotion.current
                    ? 'none'
                    : `translateX(${translateX}) scale(${scale})`,
                  opacity,
                  zIndex,
                  filter: blur,
                  pointerEvents: isCenter ? 'auto' : 'none',
                }}
              >
                <MemberCard
                  member={member}
                  onSelect={onSelectMember}
                  isCenter={isCenter}
                />
              </div>
            );
          })}
        </div>

        {/* Carousel Navigation Arrow Controls */}
        <button
          onClick={handlePrev}
          aria-label="Previous Team Member"
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-neutral-900/80 border border-amber-500/40 text-amber-300 hover:text-white hover:bg-amber-500/20 transition-all shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          aria-label="Next Team Member"
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-neutral-900/80 border border-amber-500/40 text-amber-300 hover:text-white hover:bg-amber-500/20 transition-all shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <ChevronRight size={24} />
        </button>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {members.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => {
                setActiveIndex(idx);
                setIsPaused(true);
              }}
              aria-label={`Go to ${m.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-8 bg-amber-400 shadow-[0_0_10px_rgba(212,175,55,0.6)]'
                  : 'w-2 bg-neutral-700 hover:bg-neutral-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
