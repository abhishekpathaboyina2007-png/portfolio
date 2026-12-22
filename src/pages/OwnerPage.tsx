import { useOwnerAuth } from '../hooks/useOwnerAuth';
import {
  AboutData,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SiteSettings,
  SkillItem,
} from '../types/portfolio';
import { SaveResult } from '../hooks/usePortfolioStore';
import { OwnerAuthScreen } from '../admin/OwnerAuthScreen';
import { OwnerDashboard } from '../admin/OwnerDashboard';

interface OwnerPageProps {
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
}

export function OwnerPage(props: OwnerPageProps) {
  const auth = useOwnerAuth(props.data.profile.email);
  const colorMode = props.data.settings.colorMode || 'dark';

  const handleToggleMode = () => {
    props.onUpdateSettings({
      ...props.data.settings,
      colorMode: colorMode === 'dark' ? 'light' : 'dark',
    });
  };

  if (!auth.isUnlocked) {
    return (
      <OwnerAuthScreen
        ownerEmail={props.data.profile.email}
        hasPassphrase={auth.hasPassphrase}
        authError={auth.authError}
        isSubmitting={auth.isSubmitting}
        colorMode={colorMode}
        onToggleColorMode={handleToggleMode}
        onSetup={auth.setupPassphrase}
        onUnlock={auth.unlock}
        onResetLock={auth.resetLocalLock}
        onBackHome={props.onViewPublic}
      />
    );
  }

  return (
    <OwnerDashboard
      data={props.data}
      onUpdateProfile={props.onUpdateProfile}
      onUpdateAbout={props.onUpdateAbout}
      onUpdateSettings={props.onUpdateSettings}
      onUpsertSkill={props.onUpsertSkill}
      onDeleteSkill={props.onDeleteSkill}
      onReorderSkills={props.onReorderSkills}
      onUpsertProject={props.onUpsertProject}
      onDeleteProject={props.onDeleteProject}
      onToggleProjectPublished={props.onToggleProjectPublished}
      onToggleProjectFeatured={props.onToggleProjectFeatured}
      onReorderProjects={props.onReorderProjects}
      onUpsertExperience={props.onUpsertExperience}
      onDeleteExperience={props.onDeleteExperience}
      onToggleMessageRead={props.onToggleMessageRead}
      onDeleteMessage={props.onDeleteMessage}
      onImport={props.onImport}
      onResetAll={props.onResetAll}
      onViewPublic={props.onViewPublic}
      onReplayIntro={props.onReplayIntro}
      onLogout={auth.logout}
    />
  );
}
