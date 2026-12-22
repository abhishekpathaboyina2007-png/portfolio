import { FormEvent, useState } from 'react';
import { ArrowLeft, KeyRound, Lock, Moon, ShieldAlert, Sun } from 'lucide-react';
import { ColorMode } from '../types/portfolio';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface OwnerAuthScreenProps {
  ownerEmail: string;
  hasPassphrase: boolean;
  authError: string | null;
  isSubmitting: boolean;
  colorMode: ColorMode;
  onToggleColorMode: () => void;
  onSetup: (passphrase: string, confirm: string) => Promise<boolean>;
  onUnlock: (passphrase: string) => Promise<boolean>;
  onResetLock: () => void;
  onBackHome: () => void;
}

export function OwnerAuthScreen({
  ownerEmail,
  hasPassphrase,
  authError,
  isSubmitting,
  colorMode,
  onToggleColorMode,
  onSetup,
  onUnlock,
  onResetLock,
  onBackHome,
}: OwnerAuthScreenProps) {
  const [passphrase, setPassphrase] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (hasPassphrase) {
      await onUnlock(passphrase);
    } else {
      await onSetup(passphrase, confirm);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-primary flex flex-col justify-between px-6 py-10">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs text-secondary hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleColorMode}
            aria-label={colorMode === 'dark' ? 'Switch to white mode' : 'Switch to dark mode'}
            className="p-2 border border-subtle text-secondary hover:text-accent hover:border-accent transition-colors cursor-pointer"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <span className="font-mono-tech text-xs text-secondary">/owner</span>
        </div>
      </div>

      <div className="max-w-md w-full mx-auto my-12">
        <div className="bg-surface hairline p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 border border-subtle text-accent">
              {hasPassphrase ? (
                <Lock className="w-4 h-4" />
              ) : (
                <KeyRound className="w-4 h-4" />
              )}
            </span>
            <span className="text-xs tracking-[0.14em] uppercase text-secondary">
              Owner Studio
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl text-primary leading-tight">
            {hasPassphrase ? 'Unlock Workspace' : 'Create Local Access'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            {hasPassphrase
              ? `Enter your local passphrase to manage portfolio content for ${ownerEmail}.`
              : `No hardcoded password is stored in this app. Create a local passphrase (min. 8 characters) to lock your owner dashboard on this device.`}
          </p>

          <div className="mt-6 p-4 bg-canvas-alt hairline flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-accent mt-0.5 shrink-0" />
            <p className="text-xs leading-relaxed text-secondary">
              <span className="text-primary font-medium">Browser-local mode:</span> Edits and your passphrase hash are stored only in this browser.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="owner-passphrase"
                className="block text-xs text-secondary mb-2"
              >
                {hasPassphrase ? 'Workspace Passphrase' : 'New Passphrase'}
              </label>
              <input
                id="owner-passphrase"
                type="password"
                autoComplete={hasPassphrase ? 'current-password' : 'new-password'}
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="At least 8 characters"
                required
                className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:opacity-45 focus:outline-none transition-colors"
              />
            </div>

            {!hasPassphrase && (
              <div>
                <label
                  htmlFor="owner-passphrase-confirm"
                  className="block text-xs text-secondary mb-2"
                >
                  Confirm Passphrase
                </label>
                <input
                  id="owner-passphrase-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter passphrase"
                  required
                  className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:opacity-45 focus:outline-none transition-colors"
                />
              </div>
            )}

            {authError && <p className="text-xs text-accent">{authError}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-accent text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
            >
              {isSubmitting
                ? 'Verifying...'
                : hasPassphrase
                  ? 'Unlock Owner Studio'
                  : 'Create Passphrase & Enter'}
            </button>
          </form>

          {hasPassphrase && (
            <div className="mt-6 pt-6 hairline-t flex items-center justify-between text-xs text-secondary">
              <span>Forgot local passphrase?</span>
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="text-primary hover:text-accent transition-colors underline cursor-pointer"
              >
                Reset local lock
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-secondary">
        Authorized owner profile: {ownerEmail}
      </p>

      <ConfirmDialog
        open={showResetConfirm}
        title="Reset Local Passphrase?"
        message="This removes only the local lock on this browser so you can set a new passphrase. Your saved portfolio content and messages will remain intact."
        confirmLabel="Reset Lock"
        destructive
        onCancel={() => setShowResetConfirm(false)}
        onConfirm={() => {
          setShowResetConfirm(false);
          setPassphrase('');
          setConfirm('');
          onResetLock();
        }}
      />
    </div>
  );
}
