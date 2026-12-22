import { FormEvent, useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldAlert } from 'lucide-react';
import { ConfirmDialog } from '../components/ConfirmDialog';

interface OwnerAuthScreenProps {
  ownerEmail: string;
  hasPassphrase: boolean;
  authError: string | null;
  isSubmitting: boolean;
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
          className="inline-flex items-center gap-2 text-xs text-secondary hover:text-accent transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>

        <span className="font-mono-tech text-xs text-muted">/owner</span>
      </div>

      <div className="max-w-md w-full mx-auto my-12">
        <div className="bg-surface border border-subtle p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2.5 border border-subtle text-accent bg-canvas-alt">
              {hasPassphrase ? (
                <Lock className="w-4 h-4" />
              ) : (
                <KeyRound className="w-4 h-4" />
              )}
            </span>
            <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-secondary">
              Owner Studio
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl text-primary leading-tight">
            {hasPassphrase ? 'Sign In' : 'Set New Password'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            {hasPassphrase
              ? `Enter the owner password to manage portfolio content for ${ownerEmail}.`
              : 'Create a new local password (at least 6 characters) to lock Owner Studio on this browser.'}
          </p>

          <div className="mt-6 p-4 bg-canvas-alt border border-subtle flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-accent mt-0.5 shrink-0" />
            <p className="text-xs leading-relaxed text-secondary">
              <span className="text-primary font-medium">Browser-local lock:</span> Stored as a salted hash in this browser without a backend server.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="owner-passphrase"
                className="block text-xs font-medium text-secondary mb-2"
              >
                {hasPassphrase ? 'Password' : 'New Password'}
              </label>
              <input
                id="owner-passphrase"
                type="password"
                autoComplete={hasPassphrase ? 'current-password' : 'new-password'}
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder={hasPassphrase ? 'Enter password' : 'At least 6 characters'}
                required
                className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:text-muted focus:outline-none transition-colors"
              />
            </div>

            {!hasPassphrase && (
              <div>
                <label
                  htmlFor="owner-passphrase-confirm"
                  className="block text-xs font-medium text-secondary mb-2"
                >
                  Confirm Password
                </label>
                <input
                  id="owner-passphrase-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter password"
                  required
                  className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:text-muted focus:outline-none transition-colors"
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
                  : 'Save Password & Enter'}
            </button>
          </form>

          {hasPassphrase && (
            <div className="mt-6 pt-6 hairline-t flex items-center justify-between text-xs text-secondary">
              <span>Want to change password?</span>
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

      <p className="text-center text-xs text-muted">
        Authorized owner profile: {ownerEmail}
      </p>

      <ConfirmDialog
        open={showResetConfirm}
        title="Reset Local Password?"
        message="This clears only the password lock in this browser so you can set a new one. Your saved portfolio content and messages will remain intact."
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
