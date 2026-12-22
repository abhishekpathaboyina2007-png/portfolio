import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ProfileData, SiteSettings } from '../types/portfolio';
import { EDITORIAL_ASSETS } from '../utils/storage';
import { EditorialImage } from '../components/EditorialImage';
import { MagneticButton } from '../components/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  profile: ProfileData;
  settings: SiteSettings;
  onExplore: () => void;
  onContact: () => void;
}

export function HeroSection({
  profile,
  settings,
  onExplore,
  onContact,
}: HeroSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 md:pt-28 pb-10 overflow-x-clip bg-canvas editorial-grain"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center">
        {/* Top subtle chapter index */}
        <motion.div
          className="flex items-center justify-between gap-4 mb-8 md:mb-10"
          initial={reduced ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono-tech text-xs tracking-[0.14em] text-secondary">
            01 — {profile.title}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="hidden sm:inline text-xs text-secondary hover:text-accent transition-colors editorial-underline whitespace-nowrap shrink-0"
          >
            {profile.email}
          </a>
        </motion.div>

        {/* Asymmetrical Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <h1
                className="font-display text-[clamp(2.85rem,7.8vw,7.1rem)] leading-[0.94] tracking-[-0.025em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                <span className="block">{profile.firstLineName}</span>
                <span className="block italic text-accent mt-1">
                  {profile.secondLineName}
                </span>
              </h1>

              <div className="mt-8 md:mt-10 max-w-2xl">
                <p className="text-xl md:text-2xl font-medium tracking-tight text-primary leading-snug">
                  {settings.heroHeadline}
                </p>
                <p className="mt-4 text-base md:text-[17px] leading-[1.7] text-secondary max-w-[58ch]">
                  {settings.heroIntro}
                </p>
              </div>
            </div>

            <div className="mt-10 md:mt-12 flex flex-wrap items-center gap-6">
              <MagneticButton
                onClick={onExplore}
                className="inline-flex items-center gap-3 px-7 py-4 bg-accent text-sm font-medium tracking-wide hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{settings.ctaLabel || 'Explore My Work'}</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={onContact}
                className="editorial-underline text-sm text-primary hover:text-accent transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Conversation
              </button>
            </div>
          </div>

          {/* Right Layered Visual Composition (No visible owner buttons or fake portrait) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[440px] bg-surface hairline overflow-hidden group">
              {profile.profileImage ? (
                <>
                  <EditorialImage
                    src={profile.profileImage}
                    alt={`${profile.fullName} portrait`}
                    fallbackLabel={profile.secondLineName}
                    priority
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                    <span className="text-xs text-white/95">{profile.fullName}</span>
                    <span className="font-mono-tech text-[11px] text-white/75">Portrait</span>
                  </div>
                </>
              ) : (
                <>
                  <EditorialImage
                    src={EDITORIAL_ASSETS.heroSculpture}
                    alt="Abstract obsidian and vermilion architectural sculpture"
                    fallbackLabel="Studio"
                    priority
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                    <span className="font-display italic text-xl text-white/90">
                      {profile.title}
                    </span>
                    <span className="h-[1px] w-10 bg-accent mb-2" aria-hidden="true" />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue + Hairline Bar */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 mt-12 md:mt-16">
        <div className="pt-6 hairline-t flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-secondary">
            <span>{profile.availabilityNote}</span>
          </div>
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 text-xs text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Scroll</span>
            <motion.span
              animate={reduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-accent" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
