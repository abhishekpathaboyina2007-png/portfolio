import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const published = useMemo(
    () =>
      projects
        .filter((p) => p.published)
        .sort((a, b) => {
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return a.order - b.order;
        }),
    [projects]
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(published.map((p) => p.category.trim()).filter(Boolean))
    );
    return unique.length > 0 ? ['All', ...unique] : [];
  }, [published]);

  const filtered =
    selectedCategory === 'All'
      ? published
      : published.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 md:py-36 hairline-t bg-canvas">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 hairline-b">
            <div>
              <span className="font-mono-tech text-xs tracking-[0.14em] text-accent block mb-5">
                04 — Selected Work
              </span>
              <h2
                className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                Projects &amp; Experiments
              </h2>
            </div>

            {categories.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 bg-surface p-1 hairline"
              >
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-accent font-medium'
                          : 'text-secondary hover:text-primary'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        {published.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="py-20 md:py-28 px-6 md:px-14 bg-surface hairline mt-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8">
                  <h3
                    className="font-display text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.02] tracking-[-0.02em] text-primary"
                    style={{ textWrap: 'balance' }}
                  >
                    GOOD IDEAS ARE TAKING SHAPE.
                  </h3>
                  <p className="mt-5 text-base md:text-lg text-secondary max-w-[46ch] leading-relaxed">
                    New experiments and projects are coming soon.
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right">
                  <div className="inline-flex flex-col items-start lg:items-end gap-2">
                    <span className="h-[1px] w-16 bg-accent" aria-hidden="true" />
                    <span className="font-mono-tech text-xs text-secondary">
                      00 Published Works
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {filtered.map((project, idx) => {
              const isWide = idx === 0 && project.featured && filtered.length >= 2;
              return (
                <Reveal
                  key={project.id}
                  delay={Math.min(idx * 0.06, 0.24)}
                  className={isWide ? 'md:col-span-2' : ''}
                >
                  <article
                    data-cursor="interactive"
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open project details for ${project.title}`}
                    className="group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  >
                    <div
                      className={`w-full overflow-hidden bg-surface hairline ${
                        isWide ? 'aspect-[21/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <EditorialImage
                        src={project.coverImage}
                        alt={project.title}
                        fallbackLabel={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      />
                    </div>

                    <div className="pt-6 pb-4 hairline-b flex items-start justify-between gap-6">
                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
                          <span>{project.category || 'Experiment'}</span>
                          {project.year && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono-tech">{project.year}</span>
                            </>
                          )}
                          {project.featured && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-accent">Featured</span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display text-2xl md:text-4xl text-primary group-hover:text-accent transition-colors leading-tight">
                          {project.title}
                        </h3>
                        {project.summary && (
                          <p className="text-sm md:text-[15px] text-secondary leading-relaxed max-w-2xl line-clamp-2">
                            {project.summary}
                          </p>
                        )}
                        {project.technologies.length > 0 && (
                          <p className="text-xs text-muted pt-1">
                            {project.technologies.join(' · ')}
                          </p>
                        )}
                      </div>

                      <span className="p-2.5 border border-subtle group-hover:border-accent group-hover:bg-accent text-primary transition-colors shrink-0 mt-1">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
