import { SkillItem } from '../types/portfolio';
import { Reveal } from '../components/Reveal';

interface SkillsSectionProps {
  skills: SkillItem[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const ordered = [...skills].sort((a, b) => a.order - b.order);

  const groups = ordered.reduce<Array<{ category: string; items: SkillItem[] }>>(
    (acc, skill) => {
      const existing = acc.find((g) => g.category === skill.category);
      if (existing) {
        existing.items.push(skill);
      } else {
        acc.push({ category: skill.category, items: [skill] });
      }
      return acc;
    },
    []
  );

  return (
    <section id="skills" className="py-24 md:py-36 bg-canvas">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 hairline-b">
            <div className="lg:col-span-7">
              <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-accent block mb-4">
                03 — Skills &amp; Disciplines
              </span>
              <h2
                className="font-display text-[clamp(2.3rem,4.8vw,4.3rem)] leading-[1.03] tracking-[-0.02em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                Where Technical Craft Meets Visual Curiosity
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base leading-relaxed text-secondary max-w-[44ch] lg:ml-auto">
                A transparent index of technical foundations and tools I work with, paired with self-reported proficiency levels.
              </p>
            </div>
          </div>
        </Reveal>

        {ordered.length === 0 ? (
          <Reveal className="py-20 text-center">
            <p className="font-display text-3xl text-primary">
              Disciplines will be curated here soon.
            </p>
          </Reveal>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {groups.map((group, groupIndex) => (
              <Reveal key={group.category} delay={groupIndex * 0.05}>
                <div className="pro-card p-8 md:p-10 h-full flex flex-col">
                  <div className="flex items-center justify-between gap-4 pb-5 hairline-b">
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-accent">
                      {group.category}
                    </h3>
                    <span className="font-display text-2xl text-muted tabular-nums">
                      {String(groupIndex + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="divide-subtle flex-1">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                      >
                        <span className="font-display text-xl md:text-2xl text-primary leading-tight">
                          {item.name}
                        </span>
                        {item.note && (
                          <span className="font-mono-tech text-xs text-secondary whitespace-nowrap shrink-0">
                            {item.note}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
