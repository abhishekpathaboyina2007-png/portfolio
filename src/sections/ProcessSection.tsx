import { ExperienceItem } from '../types/portfolio';
import { EDITORIAL_ASSETS } from '../utils/storage';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface ProcessSectionProps {
  showProcess: boolean;
  showExperience: boolean;
  experience: ExperienceItem[];
}

const STAGES = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'Listen closely to the problem, question assumptions, and map out what genuinely deserves to be built before writing a single line of code.',
  },
  {
    number: '02',
    title: 'EXPERIMENT',
    description:
      'Prototype quickly across algorithms, interaction patterns, and visual rhythms — treating curiosity and iteration as core creative tools.',
  },
  {
    number: '03',
    title: 'CREATE',
    description:
      'Shape the strongest concepts into structured software and expressive interfaces with clean architecture and disciplined visual hierarchy.',
  },
  {
    number: '04',
    title: 'REFINE',
    description:
      'Test responsiveness, motion cadence, contrast, and edge cases until every interaction feels effortless and intentional.',
  },
];

export function ProcessSection({
  showProcess,
  showExperience,
  experience,
}: ProcessSectionProps) {
  const orderedExperience = [...experience].sort((a, b) => a.order - b.order);

  if (!showProcess && (!showExperience || orderedExperience.length === 0)) {
    return null;
  }

  return (
    <section id="process" className="py-24 md:py-36 hairline-t bg-canvas-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {showProcess && (
          <>
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
                <div className="lg:col-span-7">
                  <span className="font-mono-tech text-xs tracking-[0.14em] text-accent block mb-5">
                    05 — Creative Process
                  </span>
                  <h2
                    className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.0] tracking-[-0.02em] text-primary"
                    style={{ textWrap: 'balance' }}
                  >
                    How Ideas Become Digital Form
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm md:text-base text-secondary leading-relaxed max-w-[42ch] lg:ml-auto">
                    A focused four-stage rhythm balancing analytical exploration with visual craft.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mb-14">
              <div className="aspect-[16/9] md:aspect-[21/8] w-full bg-surface hairline overflow-hidden">
                <EditorialImage
                  src={EDITORIAL_ASSETS.processStudy}
                  alt="Abstract layered dark smoked glass planes illuminated by a warm vermilion beam"
                  fallbackLabel="Process"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 hairline">
              {STAGES.map((stage, idx) => (
                <Reveal
                  key={stage.number}
                  delay={idx * 0.06}
                  className="bg-canvas-alt hover:bg-surface transition-colors p-8 md:p-9 flex flex-col justify-between min-h-[260px] hairline"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-5xl md:text-6xl leading-none text-accent tabular-nums">
                      {stage.number}
                    </span>
                    <span
                      className="h-[1px] w-8 mt-3"
                      style={{ backgroundColor: 'var(--border-strong)' }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-10">
                    <h3 className="text-sm tracking-[0.16em] font-semibold text-primary mb-3">
                      {stage.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-secondary">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {showExperience && orderedExperience.length > 0 && (
          <div className={showProcess ? 'mt-28 pt-20 hairline-t' : ''}>
            <Reveal>
              <span className="font-mono-tech text-xs tracking-[0.14em] text-accent block mb-4">
                Experience
              </span>
              <h3 className="font-display text-3xl md:text-5xl text-primary mb-12">
                Selected Timeline
              </h3>
            </Reveal>
            <div className="divide-subtle hairline-t hairline-b">
              {orderedExperience.map((item) => (
                <Reveal key={item.id}>
                  <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                    <div className="md:col-span-3 font-mono-tech text-xs text-secondary">
                      {item.period}
                    </div>
                    <div className="md:col-span-5">
                      <h4 className="font-display text-2xl text-primary">{item.role}</h4>
                      <p className="text-sm text-accent mt-1">
                        {item.organization}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                    </div>
                    <div className="md:col-span-4 text-sm leading-relaxed text-secondary">
                      {item.description}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
