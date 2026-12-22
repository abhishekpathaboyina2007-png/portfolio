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
    <section id="skills" className="py-24 md:py-36 bg-canvas-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 hairline-b">
            <div className="lg:col-span-7">
              <span className="font-mono-tech text-xs tracking-[0.14em] text-accent block mb-5">
                03 — Skills &amp; Disciplines
              </span>
              <h2
                className="font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.0] tracking-[-0.02em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                Where Technical Craft Meets Visual Curiosity
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base leading-relaxed text-secondary max-w-[44ch] lg:ml-auto">
                A living index of areas I study, practice, and build within — curated without artificial skill scores.
              </p>
            </div>
          </div>
        </Reveal>

        {ordered.length === 0 ? (
          <Reveal className="py-20 text-center">
            <p className="font-display text-2xl text-primary">
              Disciplines will be curated here soon.
            </p>
          </Reveal>
        ) : (
          <div className="divide-subtle">
            {groups.map((group, groupIndex) => (
              <Reveal key={group.category} delay={groupIndex * 0.05}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 md:py-12">
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-accent">
                      {String(groupIndex + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg md:text-xl font-medium text-primary tracking-tight">
                      {group.category}
                    </h3>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
                      >
                        <span className="font-display text-2xl md:text-3xl text-primary group-hover:text-accent transition-colors">
                          {item.name}
                        </span>
                        {item.note && (
                          <p className="text-sm text-secondary sm:max-w-sm sm:text-right leading-relaxed">
                            {item.note}
                          </p>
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
