import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { sanitizeExternalUrl } from '../utils/validation';
import { EditorialImage } from './EditorialImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const images = project
    ? [project.coverImage, ...project.galleryImages].filter((src) => Boolean(src?.trim()))
    : [];
  const activeImage = images[imageIndex] ?? '';
  const safeProjectUrl = project ? sanitizeExternalUrl(project.projectUrl) : '';
  const safeGithubUrl = project ? sanitizeExternalUrl(project.githubUrl) : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="min-h-full max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-16">
            <motion.div
              className="bg-surface hairline p-6 md:p-12"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-8 hairline-b">
                <div className="flex flex-wrap items-center gap-3 text-xs tracking-wide text-secondary">
                  <span>{project.category || 'Project'}</span>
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
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center gap-2 text-xs text-secondary hover:text-accent transition-colors px-2 py-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-8 md:py-10">
                <h2
                  id="project-modal-title"
                  className="font-display text-4xl md:text-6xl leading-[1.02] text-primary"
                  style={{ textWrap: 'balance' }}
                >
                  {project.title}
                </h2>
                {project.summary && (
                  <p className="mt-5 max-w-3xl text-lg leading-relaxed text-secondary">
                    {project.summary}
                  </p>
                )}
              </div>

              {images.length > 0 && (
                <div className="relative mb-10">
                  <div className="aspect-[16/9] w-full bg-canvas-alt overflow-hidden hairline">
                    <EditorialImage
                      src={activeImage}
                      alt={`${project.title} visual ${imageIndex + 1}`}
                      fallbackLabel={project.title}
                      className="w-full h-full"
                    />
                  </div>
                  {images.length > 1 && (
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span className="font-mono-tech text-xs text-secondary">
                        {String(imageIndex + 1).padStart(2, '0')} /{' '}
                        {String(images.length).padStart(2, '0')}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setImageIndex((prev) => (prev - 1 + images.length) % images.length)
                          }
                          aria-label="Previous image"
                          className="p-2.5 border border-strong hover:border-accent text-primary transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageIndex((prev) => (prev + 1) % images.length)}
                          aria-label="Next image"
                          className="p-2.5 border border-strong hover:border-accent text-primary transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 hairline-t">
                <div className="lg:col-span-8">
                  <h3 className="text-xs text-secondary mb-4">Overview</h3>
                  <div className="space-y-4 text-base leading-[1.75] text-primary whitespace-pre-line max-w-[68ch]">
                    {project.description || project.summary}
                  </div>
                </div>
                <div className="lg:col-span-4 space-y-8">
                  {project.technologies.length > 0 && (
                    <div>
                      <h3 className="text-xs text-secondary mb-3">Technologies</h3>
                      <p className="text-sm leading-relaxed text-primary">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  )}

                  {(safeProjectUrl || safeGithubUrl) && (
                    <div className="flex flex-col items-start gap-3 pt-4 hairline-t">
                      {safeProjectUrl && (
                        <a
                          href={safeProjectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                        >
                          <span>Visit Project</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      {safeGithubUrl && (
                        <a
                          href={safeGithubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors editorial-underline whitespace-nowrap shrink-0"
                        >
                          <span>View Source on GitHub</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
