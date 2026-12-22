import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  Layers,
  Link2,
  LogOut,
  Mail,
  Menu,
  Moon,
  Settings,
  Sun,
  User,
  FileText,
  X,
} from 'lucide-react';
import {
  AboutData,
  DashboardTab,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SiteSettings,
  SkillItem,
} from '../types/portfolio';
import { SaveResult } from '../hooks/usePortfolioStore';
import { OverviewView } from './views/OverviewView';
import { ProfileView } from './views/ProfileView';
import { AboutView } from './views/AboutView';
import { SkillsView } from './views/SkillsView';
import { ProjectsView } from './views/ProjectsView';
import { ExperienceView } from './views/ExperienceView';
import { SocialLinksView } from './views/SocialLinksView';
import { MessagesView } from './views/MessagesView';
import { SettingsView } from './views/SettingsView';

interface OwnerDashboardProps {
  data: PortfolioData;
  onUpdateProfile: (profile: ProfileData) => SaveResult;
  onUpdateAbout: (about: AboutData) => SaveResult;
  onUpdateSettings: (settings: SiteSettings) => SaveResult;
  onUpsertSkill: (
    skill: Omit<SkillItem, 'id' | 'order'> & { id?: string; order?: number }
  ) => SaveResult;
  onDeleteSkill: (id: string) => SaveResult;
  onReorderSkills: (orderedIds: string[]) => SaveResult;
  onUpsertProject: (
    project: Omit<ProjectItem, 'id' | 'order' | 'createdAt' | 'updatedAt'> & {
      id?: string;
      order?: number;
    }
  ) => SaveResult;
  onDeleteProject: (id: string) => SaveResult;
  onToggleProjectPublished: (id: string) => SaveResult;
  onToggleProjectFeatured: (id: string) => SaveResult;
  onReorderProjects: (orderedIds: string[]) => SaveResult;
  onUpsertExperience: (
    item: Omit<ExperienceItem, 'id' | 'order'> & { id?: string; order?: number }
  ) => SaveResult;
  onDeleteExperience: (id: string) => SaveResult;
  onToggleMessageRead: (id: string) => SaveResult;
  onDeleteMessage: (id: string) => SaveResult;
  onImport: (incoming: Partial<PortfolioData>) => SaveResult;
  onResetAll: () => SaveResult;
  onViewPublic: () => void;
  onReplayIntro: () => void;
  onLogout: () => void;
}

const SIDEBAR_ITEMS: Array<{
  id: DashboardTab;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'about', label: 'About Me', icon: FileText },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'socials', label: 'Social Links', icon: Link2 },
  { id: 'messages', label: 'Messages', icon: Mail },
  { id: 'settings', label: 'Themes & Settings', icon: Settings },
];

export function OwnerDashboard(props: OwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'error' } | null>(
    null
  );

  const unreadCount = props.data.messages.filter((m) => !m.read).length;
  const colorMode = props.data.settings.colorMode || 'dark';

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const notify = (msg: string, tone: 'success' | 'error' = 'success') => {
    setToast({ msg, tone });
  };

  const toggleColorMode = () => {
    const nextMode = colorMode === 'dark' ? 'light' : 'dark';
    props.onUpdateSettings({
      ...props.data.settings,
      colorMode: nextMode,
    });
    notify(`Switched to ${nextMode === 'dark' ? 'Dark Mode' : 'White Mode'}.`);
  };

  const selectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderNavContent = () => (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="px-6 py-7 hairline-b flex items-start justify-between gap-2">
          <div>
            <p className="font-display text-2xl text-primary">
              Abhishek<span className="text-accent">.</span>
            </p>
            <p className="text-[11px] tracking-[0.14em] uppercase text-secondary mt-1">
              Owner Studio · Local
            </p>
          </div>
          <button
            type="button"
            onClick={toggleColorMode}
            aria-label={colorMode === 'dark' ? 'Switch to white mode' : 'Switch to dark mode'}
            title={colorMode === 'dark' ? 'White Mode' : 'Dark Mode'}
            className="p-2 border border-subtle text-secondary hover:text-accent hover:border-accent transition-colors cursor-pointer"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <nav className="py-5 px-3 space-y-0.5" aria-label="Dashboard navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-accent font-medium'
                    : 'text-secondary hover:text-primary hover:bg-surface-elevated'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'messages' && unreadCount > 0 && (
                  <span
                    className={`font-mono-tech text-[11px] ${
                      active ? 'text-accent-contrast' : 'text-accent'
                    }`}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 hairline-t space-y-1">
        <button
          type="button"
          onClick={props.onViewPublic}
          className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-primary hover:text-accent transition-colors cursor-pointer"
        >
          <span>View Public Site</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={props.onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-secondary hover:text-primary transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-primary flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-canvas-alt hairline-r sticky top-0 h-screen">
        {renderNavContent()}
      </aside>

      {/* Mobile Top Bar */}
      <div
        className="lg:hidden fixed top-0 inset-x-0 z-40 h-16 backdrop-blur-md hairline-b px-5 flex items-center justify-between"
        style={{ backgroundColor: 'var(--nav-bg)' }}
      >
        <span className="font-display text-xl text-primary">
          Abhishek<span className="text-accent">.</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleColorMode}
            aria-label="Toggle color mode"
            className="p-2 border border-subtle text-secondary hover:text-accent"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle dashboard navigation"
            className="p-2 text-primary hover:text-accent"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/70 pt-16"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-canvas-alt hairline-r overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {renderNavContent()}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 pt-24 lg:pt-12 pb-20 px-6 md:px-12 lg:px-14">
        {activeTab === 'overview' && (
          <OverviewView
            data={props.data}
            onNavigateTab={selectTab}
            onViewPublic={props.onViewPublic}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileView
            profile={props.data.profile}
            onSave={props.onUpdateProfile}
            onNotify={notify}
          />
        )}
        {activeTab === 'about' && (
          <AboutView
            about={props.data.about}
            onSave={props.onUpdateAbout}
            onNotify={notify}
          />
        )}
        {activeTab === 'skills' && (
          <SkillsView
            skills={props.data.skills}
            onUpsert={props.onUpsertSkill}
            onDelete={props.onDeleteSkill}
            onReorder={props.onReorderSkills}
            onNotify={notify}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsView
            projects={props.data.projects}
            onUpsert={props.onUpsertProject}
            onDelete={props.onDeleteProject}
            onTogglePublished={props.onToggleProjectPublished}
            onToggleFeatured={props.onToggleProjectFeatured}
            onReorder={props.onReorderProjects}
            onNotify={notify}
          />
        )}
        {activeTab === 'experience' && (
          <ExperienceView
            experience={props.data.experience}
            onUpsert={props.onUpsertExperience}
            onDelete={props.onDeleteExperience}
            onNotify={notify}
          />
        )}
        {activeTab === 'socials' && (
          <SocialLinksView
            profile={props.data.profile}
            settings={props.data.settings}
            onSaveProfile={props.onUpdateProfile}
            onSaveSettings={props.onUpdateSettings}
            onNotify={notify}
          />
        )}
        {activeTab === 'messages' && (
          <MessagesView
            messages={props.data.messages}
            onToggleRead={props.onToggleMessageRead}
            onDelete={props.onDeleteMessage}
            onNotify={notify}
          />
        )}
        {activeTab === 'settings' && (
          <SettingsView
            data={props.data}
            onSaveSettings={props.onUpdateSettings}
            onImport={props.onImport}
            onResetAll={props.onResetAll}
            onReplayIntro={props.onReplayIntro}
            onNotify={notify}
          />
        )}
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-[130] px-5 py-3 text-xs font-medium border bg-surface text-primary ${
            toast.tone === 'error' ? 'border-accent' : 'border-strong'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
