import { useCallback, useEffect, useState } from 'react';
import { generateSalt, sha256Hex } from '../utils/crypto';
import { OWNER_CRED_KEY, OWNER_SESSION_KEY } from '../utils/storage';

interface StoredCredential {
  salt: string;
  hash: string;
  ownerEmail: string;
  createdAt: string;
}

function readCredential(): StoredCredential | null {
  try {
    const raw = localStorage.getItem(OWNER_CRED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredCredential;
    if (!parsed.salt || !parsed.hash) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function useOwnerAuth(ownerEmail: string) {
  const [hasPassphrase, setHasPassphrase] = useState<boolean>(() => Boolean(readCredential()));
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return Boolean(readCredential()) && sessionStorage.getItem(OWNER_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setHasPassphrase(Boolean(readCredential()));
  }, []);

  const setupPassphrase = useCallback(
    async (passphrase: string, confirmPassphrase: string): Promise<boolean> => {
      setAuthError(null);
      if (passphrase.length < 8) {
        setAuthError('Please choose a passphrase of at least 8 characters.');
        return false;
      }
      if (passphrase !== confirmPassphrase) {
        setAuthError('The passphrases do not match.');
        return false;
      }
      setIsSubmitting(true);
      try {
        const salt = generateSalt();
        const hash = await sha256Hex(`${salt}:${passphrase}`);
        const cred: StoredCredential = {
          salt,
          hash,
          ownerEmail,
          createdAt: new Date().toISOString(),
        };
        localStorage.setItem(OWNER_CRED_KEY, JSON.stringify(cred));
        sessionStorage.setItem(OWNER_SESSION_KEY, '1');
        setHasPassphrase(true);
        setIsUnlocked(true);
        return true;
      } catch {
        setAuthError('Could not save workspace lock in this browser.');
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [ownerEmail]
  );

  const unlock = useCallback(async (passphrase: string): Promise<boolean> => {
    setAuthError(null);
    const cred = readCredential();
    if (!cred) {
      setHasPassphrase(false);
      setAuthError('No workspace passphrase has been created yet.');
      return false;
    }
    setIsSubmitting(true);
    try {
      const candidateHash = await sha256Hex(`${cred.salt}:${passphrase}`);
      if (candidateHash !== cred.hash) {
        setAuthError('Incorrect passphrase. Please try again.');
        return false;
      }
      sessionStorage.setItem(OWNER_SESSION_KEY, '1');
      setIsUnlocked(true);
      return true;
    } catch {
      setAuthError('Unable to verify passphrase.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore storage access errors
    }
    setIsUnlocked(false);
    setAuthError(null);
  }, []);

  const resetLocalLock = useCallback(() => {
    try {
      localStorage.removeItem(OWNER_CRED_KEY);
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore storage access errors
    }
    setHasPassphrase(false);
    setIsUnlocked(false);
    setAuthError(null);
  }, []);

  return {
    hasPassphrase,
    isUnlocked,
    authError,
    isSubmitting,
    setAuthError,
    setupPassphrase,
    unlock,
    logout,
    resetLocalLock,
  };
}
