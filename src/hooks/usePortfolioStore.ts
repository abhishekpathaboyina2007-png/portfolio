import { useCallback, useEffect, useState } from 'react';
import {
  AboutData,
  ContactMessage,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SiteSettings,
  SkillItem,
} from '../types/portfolio';
import { createId } from '../utils/crypto';
import {
  DEFAULT_PORTFOLIO_DATA,
  loadPortfolioData,
  savePortfolioData,
  STORAGE_KEY,
} from '../utils/storage';
import { applyThemeToDocument } from '../utils/themes';

export interface SaveResult {
  ok: boolean;
  error?: string;
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [storageError, setStorageError] = useState<string | null>(null);

  // Sync changes across open browser tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setData(loadPortfolioData());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Apply dynamic theme preset + dark/white color mode immediately
  useEffect(() => {
    applyThemeToDocument(
      data.settings.themePreset || 'vermilion',
      data.settings.colorMode || 'dark',
      data.settings.accentColor
    );
  }, [data.settings.themePreset, data.settings.colorMode, data.settings.accentColor]);

  const commit = useCallback((updater: (prev: PortfolioData) => PortfolioData): SaveResult => {
    let result: SaveResult = { ok: true };
    setData((prev) => {
      const next = updater(prev);
      const saved = savePortfolioData(next);
      result = saved;
      if (!saved.ok) {
        setStorageError(saved.error ?? 'Unable to persist data.');
        return prev;
      }
      setStorageError(null);
      return next;
    });
    return result;
  }, []);

  const appendActivity = (prev: PortfolioData, action: string, section: string) => {
    const entry = {
      id: createId('act'),
      action,
      section,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...prev.activity].slice(0, 25);
  };

  const updateProfile = useCallback(
    (profile: ProfileData) =>
      commit((prev) => ({
        ...prev,
        profile,
        activity: appendActivity(prev, 'Updated profile details', 'Profile'),
      })),
    [commit]
  );

  const updateAbout = useCallback(
    (about: AboutData) =>
      commit((prev) => ({
        ...prev,
        about,
        activity: appendActivity(prev, 'Updated About Me content', 'About'),
      })),
    [commit]
  );

  const updateSettings = useCallback(
    (settings: SiteSettings) =>
      commit((prev) => ({
        ...prev,
        settings,
        activity: appendActivity(prev, 'Updated website settings', 'Settings'),
      })),
    [commit]
  );

  const upsertSkill = useCallback(
    (skill: Omit<SkillItem, 'id' | 'order'> & { id?: string; order?: number }) =>
      commit((prev) => {
        if (skill.id) {
          return {
            ...prev,
            skills: prev.skills.map((s) =>
              s.id === skill.id ? { ...s, ...skill, id: s.id, order: s.order } : s
            ),
            activity: appendActivity(prev, `Edited skill "${skill.name}"`, 'Skills'),
          };
        }
        const nextOrder = prev.skills.length
          ? Math.max(...prev.skills.map((s) => s.order)) + 1
          : 0;
        const created: SkillItem = {
          id: createId('sk'),
          name: skill.name,
          category: skill.category,
          note: skill.note,
          order: nextOrder,
        };
        return {
          ...prev,
          skills: [...prev.skills, created],
          activity: appendActivity(prev, `Added skill "${created.name}"`, 'Skills'),
        };
      }),
    [commit]
  );

  const deleteSkill = useCallback(
    (id: string) =>
      commit((prev) => {
        const target = prev.skills.find((s) => s.id === id);
        return {
          ...prev,
          skills: prev.skills
            .filter((s) => s.id !== id)
            .map((s, idx) => ({ ...s, order: idx })),
          activity: appendActivity(
            prev,
            `Removed skill "${target?.name ?? 'item'}"`,
            'Skills'
          ),
        };
      }),
    [commit]
  );

  const reorderSkills = useCallback(
    (orderedIds: string[]) =>
      commit((prev) => {
        const map = new Map(prev.skills.map((s) => [s.id, s]));
        const next = orderedIds
          .map((id, index) => {
            const item = map.get(id);
            return item ? { ...item, order: index } : null;
          })
          .filter((item): item is SkillItem => item !== null);
        return {
          ...prev,
          skills: next,
          activity: appendActivity(prev, 'Reordered skills list', 'Skills'),
        };
      }),
    [commit]
  );

  const upsertProject = useCallback(
    (
      project: Omit<ProjectItem, 'id' | 'order' | 'createdAt' | 'updatedAt'> & {
        id?: string;
        order?: number;
      }
    ) =>
      commit((prev) => {
        const now = new Date().toISOString();
        if (project.id) {
          return {
            ...prev,
            projects: prev.projects.map((p) =>
              p.id === project.id
                ? {
                    ...p,
                    ...project,
                    id: p.id,
                    order: project.order ?? p.order,
                    updatedAt: now,
                  }
                : p
            ),
            activity: appendActivity(prev, `Updated project "${project.title}"`, 'Projects'),
          };
        }
        const nextOrder = prev.projects.length
          ? Math.max(...prev.projects.map((p) => p.order)) + 1
          : 0;
        const created: ProjectItem = {
          ...project,
          id: createId('proj'),
          order: nextOrder,
          createdAt: now,
          updatedAt: now,
        };
        return {
          ...prev,
          projects: [...prev.projects, created],
          activity: appendActivity(
            prev,
            `Created project "${created.title}" (${created.published ? 'Published' : 'Draft'})`,
            'Projects'
          ),
        };
      }),
    [commit]
  );

  const deleteProject = useCallback(
    (id: string) =>
      commit((prev) => {
        const target = prev.projects.find((p) => p.id === id);
        return {
          ...prev,
          projects: prev.projects
            .filter((p) => p.id !== id)
            .map((p, idx) => ({ ...p, order: idx })),
          activity: appendActivity(
            prev,
            `Deleted project "${target?.title ?? 'item'}"`,
            'Projects'
          ),
        };
      }),
    [commit]
  );

  const toggleProjectPublished = useCallback(
    (id: string) =>
      commit((prev) => {
        const target = prev.projects.find((p) => p.id === id);
        if (!target) return prev;
        const nextPublished = !target.published;
        return {
          ...prev,
          projects: prev.projects.map((p) =>
            p.id === id
              ? { ...p, published: nextPublished, updatedAt: new Date().toISOString() }
              : p
          ),
          activity: appendActivity(
            prev,
            `${nextPublished ? 'Published' : 'Unpublished'} "${target.title}"`,
            'Projects'
          ),
        };
      }),
    [commit]
  );

  const toggleProjectFeatured = useCallback(
    (id: string) =>
      commit((prev) => {
        const target = prev.projects.find((p) => p.id === id);
        if (!target) return prev;
        return {
          ...prev,
          projects: prev.projects.map((p) =>
            p.id === id
              ? { ...p, featured: !p.featured, updatedAt: new Date().toISOString() }
              : p
          ),
          activity: appendActivity(
            prev,
            `${!target.featured ? 'Featured' : 'Unfeatured'} "${target.title}"`,
            'Projects'
          ),
        };
      }),
    [commit]
  );

  const reorderProjects = useCallback(
    (orderedIds: string[]) =>
      commit((prev) => {
        const map = new Map(prev.projects.map((p) => [p.id, p]));
        const next = orderedIds
          .map((id, index) => {
            const item = map.get(id);
            return item ? { ...item, order: index } : null;
          })
          .filter((item): item is ProjectItem => item !== null);
        return {
          ...prev,
          projects: next,
          activity: appendActivity(prev, 'Reordered projects', 'Projects'),
        };
      }),
    [commit]
  );

  const upsertExperience = useCallback(
    (item: Omit<ExperienceItem, 'id' | 'order'> & { id?: string; order?: number }) =>
      commit((prev) => {
        if (item.id) {
          return {
            ...prev,
            experience: prev.experience.map((e) =>
              e.id === item.id ? { ...e, ...item, id: e.id, order: e.order } : e
            ),
            activity: appendActivity(
              prev,
              `Updated experience "${item.role}"`,
              'Experience'
            ),
          };
        }
        const nextOrder = prev.experience.length
          ? Math.max(...prev.experience.map((e) => e.order)) + 1
          : 0;
        const created: ExperienceItem = {
          id: createId('exp'),
          role: item.role,
          organization: item.organization,
          period: item.period,
          description: item.description,
          location: item.location,
          order: nextOrder,
        };
        return {
          ...prev,
          experience: [...prev.experience, created],
          activity: appendActivity(prev, `Added experience "${created.role}"`, 'Experience'),
        };
      }),
    [commit]
  );

  const deleteExperience = useCallback(
    (id: string) =>
      commit((prev) => {
        const target = prev.experience.find((e) => e.id === id);
        return {
          ...prev,
          experience: prev.experience
            .filter((e) => e.id !== id)
            .map((e, idx) => ({ ...e, order: idx })),
          activity: appendActivity(
            prev,
            `Removed experience "${target?.role ?? 'item'}"`,
            'Experience'
          ),
        };
      }),
    [commit]
  );

  const addMessage = useCallback(
    (msg: Omit<ContactMessage, 'id' | 'read' | 'createdAt'>) =>
      commit((prev) => {
        const created: ContactMessage = {
          id: createId('msg'),
          ...msg,
          read: false,
          createdAt: new Date().toISOString(),
        };
        return {
          ...prev,
          messages: [created, ...prev.messages].slice(0, 100),
          activity: appendActivity(prev, `New inquiry from ${created.name}`, 'Messages'),
        };
      }),
    [commit]
  );

  const toggleMessageRead = useCallback(
    (id: string) =>
      commit((prev) => ({
        ...prev,
        messages: prev.messages.map((m) => (m.id === id ? { ...m, read: !m.read } : m)),
      })),
    [commit]
  );

  const deleteMessage = useCallback(
    (id: string) =>
      commit((prev) => ({
        ...prev,
        messages: prev.messages.filter((m) => m.id !== id),
        activity: appendActivity(prev, 'Deleted a contact message', 'Messages'),
      })),
    [commit]
  );

  const importData = useCallback(
    (incoming: Partial<PortfolioData>) =>
      commit(() => ({
        profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(incoming.profile ?? {}) },
        about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(incoming.about ?? {}) },
        skills: Array.isArray(incoming.skills)
          ? incoming.skills
          : DEFAULT_PORTFOLIO_DATA.skills,
        projects: Array.isArray(incoming.projects) ? incoming.projects : [],
        experience: Array.isArray(incoming.experience) ? incoming.experience : [],
        settings: { ...DEFAULT_PORTFOLIO_DATA.settings, ...(incoming.settings ?? {}) },
        messages: Array.isArray(incoming.messages) ? incoming.messages : [],
        activity: [
          {
            id: createId('act'),
            action: 'Imported portfolio backup',
            section: 'Settings',
            timestamp: new Date().toISOString(),
          },
          ...(Array.isArray(incoming.activity) ? incoming.activity.slice(0, 24) : []),
        ],
      })),
    [commit]
  );

  const resetAllData = useCallback(
    () => commit(() => DEFAULT_PORTFOLIO_DATA),
    [commit]
  );

  return {
    data,
    storageError,
    updateProfile,
    updateAbout,
    updateSettings,
    upsertSkill,
    deleteSkill,
    reorderSkills,
    upsertProject,
    deleteProject,
    toggleProjectPublished,
    toggleProjectFeatured,
    reorderProjects,
    upsertExperience,
    deleteExperience,
    addMessage,
    toggleMessageRead,
    deleteMessage,
    importData,
    resetAllData,
  };
}
