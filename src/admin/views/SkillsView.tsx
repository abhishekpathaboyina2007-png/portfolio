import { FormEvent, useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory, SkillItem } from '../../types/portfolio';
import { SaveResult } from '../../hooks/usePortfolioStore';
import { ConfirmDialog } from '../../components/ConfirmDialog';

interface SkillsViewProps {
  skills: SkillItem[];
  onUpsert: (
    skill: Omit<SkillItem, 'id' | 'order'> & { id?: string; order?: number }
  ) => SaveResult;
  onDelete: (id: string) => SaveResult;
  onReorder: (orderedIds: string[]) => SaveResult;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function SkillsView({
  skills,
  onUpsert,
  onDelete,
  onReorder,
  onNotify,
}: SkillsViewProps) {
  const ordered = [...skills].sort((a, b) => a.order - b.order);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Artificial Intelligence');
  const [note, setNote] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<SkillItem | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setCategory('Artificial Intelligence');
    setNote('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onNotify('Please enter a skill or discipline name.', 'error');
      return;
    }
    const res = onUpsert({
      id: editingId ?? undefined,
      name: name.trim(),
      category,
      note: note.trim(),
    });
    if (res.ok) {
      onNotify(editingId ? 'Skill updated.' : 'Skill added.');
      resetForm();
    } else {
      onNotify(res.error ?? 'Could not save skill.', 'error');
    }
  };

  const startEdit = (skill: SkillItem) => {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setNote(skill.note);
  };

  const move = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= ordered.length) return;
    const ids = ordered.map((s) => s.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    onReorder(ids);
  };

  return (
    <div className="space-y-10 max-w-4xl">
      <div className="pb-6 hairline-b">
        <p className="font-mono-tech text-xs text-accent mb-2">Skills</p>
        <h1 className="font-display text-3xl md:text-4xl text-primary">
          Skills &amp; Disciplines
        </h1>
        <p className="mt-2 text-sm text-secondary">
          Organize genuine areas of focus without arbitrary progress bars or invented ratings.
        </p>
      </div>

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface hairline p-6 md:p-8 space-y-6"
      >
        <h2 className="text-sm font-medium text-primary">
          {editingId ? 'Edit Skill Entry' : 'Add New Skill'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs text-secondary mb-2">Skill / Topic</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Python, PyTorch, Interactive Web"
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-secondary mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategory)}
              className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
            >
              {SKILL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs text-secondary mb-2">
            Proficiency or Short Note
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Beginner–Intermediate, Intermediate, Learning"
            className="w-full bg-canvas border border-strong focus:border-accent px-4 py-3 text-sm text-primary focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingId ? 'Save Changes' : 'Add Skill'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2.5 text-xs text-secondary hover:text-primary border border-strong transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Skills List */}
      <div className="divide-subtle hairline-t hairline-b">
        {ordered.length === 0 ? (
          <p className="py-10 text-sm text-secondary">
            No skills added yet. Use the form above to build your index.
          </p>
        ) : (
          ordered.map((skill, idx) => (
            <div
              key={skill.id}
              className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-xs text-accent">{skill.category}</p>
                <p className="font-display text-xl text-primary mt-0.5">{skill.name}</p>
                {skill.note && (
                  <p className="text-xs text-secondary mt-1">{skill.note}</p>
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="p-2 hairline text-secondary hover:text-primary disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === ordered.length - 1}
                  aria-label="Move down"
                  className="p-2 hairline text-secondary hover:text-primary disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(skill)}
                  aria-label={`Edit ${skill.name}`}
                  className="p-2 hairline text-secondary hover:text-primary cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(skill)}
                  aria-label={`Delete ${skill.name}`}
                  className="p-2 hairline text-secondary hover:text-accent cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Skill?"
        message={`Remove "${deleteTarget?.name ?? ''}" from your portfolio skills index?`}
        confirmLabel="Delete"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDelete(deleteTarget.id);
            onNotify('Skill removed.');
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
