import { useCallback, useState } from 'react';
import { usePortfolioStore } from './hooks/usePortfolioStore';
import { useRoute } from './hooks/useRoute';
import { INTRO_SESSION_KEY } from './utils/storage';
import { PortfolioPage } from './pages/PortfolioPage';
import { OwnerPage } from './pages/OwnerPage';

function hasSeenIntroThisSession(): boolean {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const { route, navigate } = useRoute();
  const store = usePortfolioStore();
  const [showIntro, setShowIntro] = useState<boolean>(() => !hasSeenIntroThisSession());

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem(INTRO_SESSION_KEY);
    } catch {
      // Ignore storage access errors
    }
    navigate('/');
    setShowIntro(true);
  }, [navigate]);

  if (route === '/owner') {
    return (
      <OwnerPage
        data={store.data}
        onUpdateProfile={store.updateProfile}
        onUpdateAbout={store.updateAbout}
        onUpdateSettings={store.updateSettings}
        onUpsertSkill={store.upsertSkill}
        onDeleteSkill={store.deleteSkill}
        onReorderSkills={store.reorderSkills}
        onUpsertProject={store.upsertProject}
        onDeleteProject={store.deleteProject}
        onToggleProjectPublished={store.toggleProjectPublished}
        onToggleProjectFeatured={store.toggleProjectFeatured}
        onReorderProjects={store.reorderProjects}
        onUpsertExperience={store.upsertExperience}
        onDeleteExperience={store.deleteExperience}
        onToggleMessageRead={store.toggleMessageRead}
        onDeleteMessage={store.deleteMessage}
        onImport={store.importData}
        onResetAll={store.resetAllData}
        onViewPublic={() => navigate('/')}
        onReplayIntro={handleReplayIntro}
      />
    );
  }

  return (
    <PortfolioPage
      data={store.data}
      showIntro={showIntro}
      onIntroComplete={handleIntroComplete}
      onReplayIntro={handleReplayIntro}
      onOpenOwner={() => navigate('/owner')}
      onSubmitMessage={store.addMessage}
    />
  );
}
