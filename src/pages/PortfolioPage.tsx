import { useCallback, useState } from 'react';
import { ColorMode, PortfolioData, ProjectItem } from '../types/portfolio';
import { SaveResult } from '../hooks/usePortfolioStore';
import { useSecretOwnerTrigger } from '../hooks/useSecretOwnerTrigger';
import { IntroAnimation } from '../components/IntroAnimation';
import { Navbar } from '../components/Navbar';
import { CustomCursor } from '../components/CustomCursor';
import { ProjectModal } from '../components/ProjectModal';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ProcessSection } from '../sections/ProcessSection';
import { ContactSection } from '../sections/ContactSection';
import { Footer } from '../sections/Footer';

interface PortfolioPageProps {
  data: PortfolioData;
  showIntro: boolean;
  onIntroComplete: () => void;
  onReplayIntro: () => void;
  onOpenOwner: () => void;
  onToggleColorMode: () => void;
  colorMode: ColorMode;
  onSubmitMessage: (msg: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => SaveResult;
}

export function PortfolioPage({
  data,
  showIntro,
  onIntroComplete,
  onReplayIntro,
  onOpenOwner,
  onToggleColorMode,
  colorMode,
  onSubmitMessage,
}: PortfolioPageProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { registerSecretTap } = useSecretOwnerTrigger(onOpenOwner);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (!data.settings.isPubliclyVisible) {
    return (
      <div className="min-h-screen bg-canvas text-primary flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono-tech text-xs text-accent mb-4">Private Preview</p>
        <h1
          onClick={registerSecretTap}
          className="font-display text-4xl md:text-6xl text-primary select-none"
        >
          Temporarily Offline
        </h1>
        <p className="mt-4 text-sm text-secondary max-w-md">
          This portfolio is currently set to private. Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-primary relative">
      <CustomCursor />

      <IntroAnimation
        visible={showIntro}
        firstLine={data.profile.firstLineName}
        secondLine={data.profile.secondLineName}
        title={data.profile.title}
        onComplete={onIntroComplete}
      />

      <Navbar
        colorMode={colorMode}
        onToggleColorMode={onToggleColorMode}
        onNavigateSection={scrollToSection}
        onBrandSecretTap={registerSecretTap}
      />

      <main>
        <HeroSection
          profile={data.profile}
          settings={data.settings}
          onExplore={() => scrollToSection('projects')}
          onContact={() => scrollToSection('contact')}
        />

        <AboutSection about={data.about} profile={data.profile} />

        <SkillsSection skills={data.skills} />

        <ProjectsSection
          projects={data.projects}
          onSelectProject={setSelectedProject}
        />

        <ProcessSection
          showProcess={data.settings.showProcessSection}
          showExperience={data.settings.showExperienceSection}
          experience={data.experience}
        />

        <ContactSection
          profile={data.profile}
          settings={data.settings}
          onSubmitMessage={onSubmitMessage}
        />
      </main>

      <Footer
        profile={data.profile}
        settings={data.settings}
        onNavigateSection={scrollToSection}
        onCopyrightSecretTap={registerSecretTap}
        onReplayIntro={onReplayIntro}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
