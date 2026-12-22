import { ArrowUpRight } from 'lucide-react';
import { ProfileData, SiteSettings } from '../types/portfolio';
import { sanitizeExternalUrl } from '../utils/validation';

interface FooterProps {
  profile: ProfileData;
  settings: SiteSettings;
  onNavigateSection: (sectionId: string) => void;
  onCopyrightSecretTap: () => void;
  onReplayIntro: () => void;
}

export function Footer({
  profile,
  settings,
  onNavigateSection,
  onCopyrightSecretTap,
  onReplayIntro,
}: FooterProps) {
  const year = new Date().getFullYear();
  const safeGithub = sanitizeExternalUrl(profile.githubUrl);

  return (
    <footer className="hairline-t bg-footer py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 hairline-b">
          <div className="md:col-span-6">
            <h2 className="font-display text-3xl md:text-5xl text-primary tracking-tight">
              {profile.fullName}
            </h2>
            <p className="mt-3 text-xs tracking-[0.16em] uppercase text-accent">
              {profile.title}
            </p>
            {settings.footerTagline && (
              <p className="mt-4 text-sm text-secondary max-w-md">
                {settings.footerTagline}
              </p>
            )}
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs text-secondary mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-primary">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'skills', label: 'Skills' },
                { id: 'projects', label: 'Projects' },
                { id: 'process', label: 'Process' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs text-secondary mb-4">Connect</h3>
            <ul className="space-y-2.5 text-sm text-primary">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-accent transition-colors break-all"
                >
                  {profile.email}
                </a>
              </li>
              {safeGithub && (
                <li>
                  <a
                    href={safeGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="text-xs text-secondary hover:text-primary transition-colors cursor-pointer"
                >
                  Replay Opening Animation
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Owner link completely hidden — triple-clicking copyright secretly opens /owner */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-secondary">
          <p
            onClick={onCopyrightSecretTap}
            className="select-none cursor-default"
          >
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <p className="text-muted">Designed with editorial restraint</p>
        </div>
      </div>
    </footer>
  );
}
