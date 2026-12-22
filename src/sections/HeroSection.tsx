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
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 md:pt-32 pb-10 bg-canvas"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center">
        {/* Top chapter line */}
        <motion.div
          className="flex items-center justify-between gap-4 mb-10 md:mb-12 pb-5 hairline-b"
          initial={reduced ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-accent">
            01 — {profile.title}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="hidden sm:inline text-xs font-medium text-secondary hover:text-accent transition-colors editorial-underline whitespace-nowrap shrink-0"
          >
            {profile.email}
          </a>
        </motion.div>

        {/* Asymmetrical Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <h1
                className="font-display text-[clamp(3.1rem,8.4vw,7.4rem)] leading-[0.98] tracking-[-0.025em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                <span className="block">{profile.firstLineName}</span>
                <span className="block italic text-accent mt-1">
                  {profile.secondLineName}
                </span>
              </h1>

              <div className="mt-9 md:mt-11 max-w-2xl">
                <p className="text-xl md:text-2xl font-medium tracking-[-0.015em] text-primary leading-snug">
                  {settings.heroHeadline}
                </p>
                <p className="mt-4 text-base md:text-[17px] leading-[1.72] text-secondary max-w-[58ch]">
                  {settings.heroIntro}
                </p>
              </div>
            </div>

            <div className="mt-10 md:mt-14 flex flex-wrap items-center gap-7">
              <MagneticButton
                onClick={onExplore}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-accent text-sm font-medium tracking-wide hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{settings.ctaLabel || 'Explore My Work'}</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={onContact}
                className="editorial-underline text-sm font-medium text-primary hover:text-accent transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start a Conversation
              </button>
            </div>
          </div>

          {/* Right Framed Architectural Artwork */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] bg-canvas-alt border border-subtle overflow-hidden group">
              {profile.profileImage ? (
                <>
                  <EditorialImage
                    src={profile.profileImage}
                    alt={`${profile.fullName} portrait`}
                    fallbackLabel={profile.secondLineName}
                    priority
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                    <span className="text-xs font-medium tracking-wide text-white">
                      {profile.fullName}
                    </span>
                    <span className="font-mono-tech text-[11px] text-white/80">
                      Portrait
                    </span>
                  </div>
                </>
              ) : (
                <EditorialImage
                  src={EDITORIAL_ASSETS.heroSculpture}
                  alt="Minimalist white sculptural architecture bathed in natural daylight"
                  fallbackLabel="Architecture"
                  priority
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              )}
            </div>
            <div className="flex items-center justify-between pt-3 text-[11px] font-mono-tech text-muted">
              <span>{profile.fullName}</span>
              <span>Portfolio</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 mt-12 md:mt-16">
        <div className="pt-6 hairline-t flex items-center justify-between gap-4">
          <p className="text-xs text-secondary">{profile.availabilityNote}</p>
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 text-xs font-medium text-secondary hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Scroll</span>
            <motion.span
              animate={reduced ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-accent" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
