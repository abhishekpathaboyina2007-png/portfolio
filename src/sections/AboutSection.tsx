import { AboutData, ProfileData } from '../types/portfolio';
import { EDITORIAL_ASSETS } from '../utils/storage';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface AboutSectionProps {
  about: AboutData;
  profile: ProfileData;
}

export function AboutSection({ about, profile }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 md:py-36 hairline-t bg-canvas">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex items-center justify-between gap-4 mb-10 md:mb-14">
            <span className="font-mono-tech text-xs tracking-[0.14em] text-accent">
              02 — About
            </span>
            <span className="text-xs text-secondary">{profile.fullName}</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal>
              <h2
                className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                {about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-10 text-xl md:text-2xl leading-[1.48] text-primary max-w-[46ch]">
                {about.lead}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 space-y-5 text-base leading-[1.78] text-secondary max-w-[62ch]">
                {about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </Reveal>

            {about.philosophy && (
              <Reveal delay={0.22}>
                <blockquote className="mt-12 py-8 hairline-t hairline-b">
                  <p className="font-display italic text-xl md:text-2xl leading-relaxed text-primary max-w-[44ch]">
                    “{about.philosophy}”
                  </p>
                </blockquote>
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <Reveal delay={0.12} className="w-full">
              <div className="aspect-[4/3] w-full bg-surface hairline overflow-hidden">
                <EditorialImage
                  src={EDITORIAL_ASSETS.aboutForm}
                  alt="Abstract brushed black anodized metal and volcanic basalt architectural study"
                  fallbackLabel="Craft"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <h3 className="text-xs tracking-[0.12em] text-secondary mb-5">
                  Core Interests &amp; Focus
                </h3>
                <ul className="divide-subtle hairline-t hairline-b">
                  {about.interests.map((interest, idx) => (
                    <li
                      key={`${interest}-${idx}`}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm md:text-[15px] text-primary"
                    >
                      <span>{interest}</span>
                      <span className="font-mono-tech text-[11px] text-secondary">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="mt-24 md:mt-32 hairline-t hairline-b py-5 overflow-hidden bg-canvas-alt">
        <div className="animate-marquee flex items-center gap-12 text-xs md:text-sm tracking-[0.2em] uppercase text-secondary">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-12 pr-12">
              <span>Artificial Intelligence</span>
              <span className="text-accent" aria-hidden="true">·</span>
              <span>Creative Development</span>
              <span className="text-accent" aria-hidden="true">·</span>
              <span>Software Engineering</span>
              <span className="text-accent" aria-hidden="true">·</span>
              <span>Interactive Design</span>
              <span className="text-accent" aria-hidden="true">·</span>
              <span>Visual Exploration</span>
              <span className="text-accent" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
