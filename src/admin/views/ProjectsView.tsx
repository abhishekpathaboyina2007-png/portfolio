import { ChangeEvent, FormEvent, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { processImageUpload } from '../../utils/media';
import { SaveResult } from '../../hooks/usePortfolioStore';
import { EditorialImage } from '../../components/EditorialImage';
import { ConfirmDialog } from '../../components/ConfirmDialog';

interface ProjectsViewProps {
  projects: ProjectItem[];
  onUpsert: (
    project: Omit<ProjectItem, 'id' | 'order' | 'createdAt' | 'updatedAt'> & {
      id?: string;
      order?: number;
    }
  ) => SaveResult;
  onDelete: (id: string) => SaveResult;
  onTogglePublished: (id: string) => SaveResult;
  onToggleFeatured: (id: string) => SaveResult;
  onReorder: (orderedIds: string[]) => SaveResult;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

const EMPTY_FORM = {
  title: '',
  category: 'AI & Systems',
  summary: '',
  description: '',
  coverImage: '',
  galleryImages: [] as string[],
  technologiesText: '',
  projectUrl: '',
  githubUrl: '',
  year: String(new Date().getFullYear()),
  featured: false,
  published: true,
};

export function ProjectsView({
  projects,
  onUpsert,
  onDelete,
  onTogglePublished,
  onToggleFeatured,
  onReorder,
  onNotify,
}: ProjectsViewProps) {
  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (project: ProjectItem) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      category: project.category,
      summary: project.summary,
      description: project.description,
      coverImage: project.coverImage,
      galleryImages: [...project.galleryImages],
      technologiesText: project.technologies.join(', '),
      projectUrl: project.projectUrl,
      githubUrl: project.githubUrl,
      year: project.year,
      featured: project.featured,
      published: project.published,
    });
    setFormOpen(true);
  };

  const handleCoverUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    const result = await processImageUpload(file, 1280, 0.82);
    setUploading(false);
    if (!result.ok || !result.dataUrl) {
      onNotify(result.error ?? 'Image upload failed.', 'error');
      return;
    }
    setForm((p) => ({ ...p, coverImage: result.dataUrl! }));
    onNotify('Cover image attached.');
  };

  const handleGalleryUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;
    setUploading(true);
    const added: string[] = [];
    for (const file of files.slice(0, 6)) {
      const res = await processImageUpload(file, 1100, 0.78);
      if (res.ok && res.dataUrl) {
        added.push(res.dataUrl);
      } else if (res.error) {
        onNotify(res.error, 'error');
      }
    }
    setUploading(false);
    if (added.length > 0) {
      setForm((p) => ({ ...p, galleryImages: [...p.galleryImages, ...added].slice(0, 8) }));
      onNotify(`${added.length} gallery image${added.length > 1 ? 's' : ''} added.`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      onNotify('Please enter a project title.', 'error');
      return;
    }
    const technologies = form.technologiesText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const res = onUpsert({
      id: editingId ?? undefined,
      title: form.title.trim(),
      category: form.category.trim() || 'Project',
      summary: form.summary.trim(),
      description: form.description.trim(),
      coverImage: form.coverImage,
      galleryImages: form.galleryImages,
      technologies,
      projectUrl: form.projectUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      year: form.year.trim(),
      featured: form.featured,
      published: form.published,
    });

    if (res.ok) {
      onNotify(
        editingId
          ? 'Project updated.'
          : form.published
            ? 'Project created and published.'
            : 'Project saved as draft.'
      );
      setFormOpen(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
    } else {
      onNotify(res.error ?? 'Could not save project.', 'error');
    }
  };

  const move = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= ordered.length) return;
    const ids = ordered.map((p) => p.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    onReorder(ids);
  };

  return (
    <div className="space-y-10 max-w-5xl">
      <div className="pb-6 hairline-b flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs text-accent mb-2">Projects</p>
          <h1 className="font-display text-3xl md:text-4xl text-primary">
            Project Management
          </h1>
          <p className="mt-2 text-sm text-secondary">
            Draft projects stay strictly private. Only published items appear on your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Create / Edit Project Drawer */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-strong p-6 md:p-9 space-y-7"
        >
          <div className="flex items-center justify-between pb-4 hairline-b">
            <h2 className="font-display text-2xl text-primary">
              {editingId ? 'Edit Project' : 'Create Project'}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close project editor"
              className="p-2 text-secondary hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs text-secondary mb-2">Project Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="Enter project title"
                required
                className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-2">Year</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                placeholder="2026"
                className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-secondary mb-2">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                placeholder="e.g., AI & Systems, Web Experience"
                className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-2">
                Technologies (comma separated)
              </label>
              <input
                type="text"
                value={form.technologiesText}
                onChange={(e) =>
                  setForm((p) => ({ ...p, technologiesText: e.target.value }))
                }
                placeholder="Python, React, TypeScript"
                className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-secondary mb-2">Short Summary</label>
            <input
              type="text"
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              placeholder="One concise sentence shown on project cards"
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-secondary mb-2">Full Description</label>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Describe the problem, process, and outcome..."
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none resize-y"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-secondary mb-2">
                Live Project URL (optional)
              </label>
              <input
                type="url"
                value={form.projectUrl}
                onChange={(e) => setForm((p) => ({ ...p, projectUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-2">
                GitHub Repository URL (optional)
              </label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
                placeholder="https://github.com/..."
                className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Cover & Gallery Uploads */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 hairline-t">
            <div className="space-y-3">
              <p className="text-xs text-secondary">Cover Image</p>
              <div className="aspect-[16/10] bg-canvas hairline overflow-hidden">
                <EditorialImage
                  src={form.coverImage}
                  alt="Cover preview"
                  fallbackLabel="No Cover"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-strong hover:border-accent text-primary cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'Processing...' : 'Upload Cover'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleCoverUpload}
                    className="sr-only"
                  />
                </label>
                {form.coverImage && (
                  <button
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, coverImage: '' }))}
                    className="text-xs text-secondary hover:text-accent cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-secondary">
                Gallery Images ({form.galleryImages.length}/8)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {form.galleryImages.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square bg-canvas hairline overflow-hidden"
                  >
                    <img
                      src={src}
                      alt={`Gallery ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          galleryImages: p.galleryImages.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Remove gallery image"
                      className="absolute top-1 right-1 p-1 bg-black/80 text-primary hover:text-accent cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <label className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-strong hover:border-accent text-primary cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Add Gallery Images</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleGalleryUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-8 pt-4 hairline-t">
            <label className="inline-flex items-center gap-2.5 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                className="accent-[var(--accent)] w-4 h-4"
              />
              <span>Publish publicly</span>
            </label>
            <label className="inline-flex items-center gap-2.5 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                className="accent-[var(--accent)] w-4 h-4"
              />
              <span>Feature as lead project</span>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              {editingId ? 'Save Project' : 'Create Project'}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-5 py-3 border border-strong text-xs text-secondary hover:text-primary cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Projects List */}
      {ordered.length === 0 ? (
        <div className="py-16 px-8 hairline bg-surface text-center">
          <p className="font-display text-2xl text-primary">No projects yet</p>
          <p className="mt-2 text-sm text-secondary">
            The public portfolio displays the empty editorial state until you publish your first real work.
          </p>
        </div>
      ) : (
        <div className="divide-subtle hairline-t hairline-b">
          {ordered.map((project, idx) => (
            <div
              key={project.id}
              className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="flex items-center gap-5 min-w-0">
                <div className="w-24 aspect-[4/3] bg-canvas-alt hairline overflow-hidden shrink-0">
                  <EditorialImage
                    src={project.coverImage}
                    alt={project.title}
                    fallbackLabel="Work"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className={project.published ? 'text-primary' : 'text-accent'}>
                      {project.published ? 'Published' : 'Draft'}
                    </span>
                    {project.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-accent">Featured</span>
                      </>
                    )}
                  </div>
                  <p className="font-display text-2xl text-primary truncate mt-0.5">
                    {project.title}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move project up"
                  className="p-2 hairline text-secondary hover:text-primary disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === ordered.length - 1}
                  aria-label="Move project down"
                  className="p-2 hairline text-secondary hover:text-primary disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFeatured(project.id)}
                  aria-label="Toggle featured"
                  title="Toggle featured"
                  className={`p-2 hairline cursor-pointer ${
                    project.featured ? 'text-accent' : 'text-secondary hover:text-primary'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onTogglePublished(project.id)}
                  aria-label={project.published ? 'Unpublish project' : 'Publish project'}
                  title={project.published ? 'Unpublish' : 'Publish'}
                  className="p-2 hairline text-secondary hover:text-primary cursor-pointer"
                >
                  {project.published ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(project)}
                  aria-label="Edit project"
                  className="p-2 hairline text-secondary hover:text-primary cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(project)}
                  aria-label="Delete project"
                  className="p-2 hairline text-secondary hover:text-accent cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project?"
        message={`Permanently delete "${deleteTarget?.title ?? ''}" and its images from your workspace?`}
        confirmLabel="Delete Project"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify('Project deleted.');
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
