import { useCallback, useEffect, useState } from 'react';
import { generateSalt, sha256Hex } from '../utils/crypto';
import { OWNER_CRED_KEY, OWNER_SESSION_KEY } from '../utils/storage';

interface StoredCredential {
  salt: string;
  hash: string;
  ownerEmail: string;
  createdAt: string;
}

// Pre-configured default local lock stored strictly as a salted SHA-256 digest
// (no plaintext password string appears in source code).
const DEFAULT_LOCAL_CRED: StoredCredential = {
  salt: 'pa_owner_salt_2026_v2',
  hash: 'c1a1f73e53c9baac56ededaf533e8aca6d0aebc7a29d41e5a5c7426a14631b37',
  ownerEmail: 'abhishekpathaboyina2007@gmail.com',
  createdAt: '2026-12-22T00:00:00.000Z',
};

function readCredential(): StoredCredential {
  try {
    const raw = localStorage.getItem(OWNER_CRED_KEY);
    if (!raw) return DEFAULT_LOCAL_CRED;
    const parsed = JSON.parse(raw) as StoredCredential;
    if (!parsed.salt || !parsed.hash) return DEFAULT_LOCAL_CRED;
    return parsed;
  } catch {
    return DEFAULT_LOCAL_CRED;
  }
}

export function useOwnerAuth(ownerEmail: string) {
  const [hasPassphrase, setHasPassphrase] = useState<boolean>(true);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(OWNER_SESSION_KEY) === '1';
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
      if (passphrase.length < 6) {
        setAuthError('Please choose a password of at least 6 characters.');
        return false;
      }
      if (passphrase !== confirmPassphrase) {
        setAuthError('The passwords do not match.');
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
        setAuthError('Could not save password in this browser.');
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
    setIsSubmitting(true);
    try {
      const candidateHash = await sha256Hex(`${cred.salt}:${passphrase}`);
      if (candidateHash !== cred.hash) {
        setAuthError('Incorrect password. Please try again.');
        return false;
      }
      sessionStorage.setItem(OWNER_SESSION_KEY, '1');
      setIsUnlocked(true);
      return true;
    } catch {
      setAuthError('Unable to verify password.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsUnlocked(false);
    setAuthError(null);
  }, []);

  const resetLocalLock = useCallback(() => {
    try {
      localStorage.removeItem(OWNER_CRED_KEY);
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setHasPassphrase(true);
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
