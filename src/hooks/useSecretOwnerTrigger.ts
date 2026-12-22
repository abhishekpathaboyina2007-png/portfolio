import { useCallback, useEffect, useRef } from 'react';

const SECRET_COMMANDS = ['owner', 'abhishek', '/owner'];

/**
 * Hidden owner command listener (zero visible buttons on public pages):
 * - Keyboard shortcut: Ctrl+Shift+O (or Cmd+Shift+O)
 * - Typed secret command anywhere outside form inputs: "owner", "abhishek", or "/owner"
 * - Triple-tap helper for mobile/mouse on brand wordmark or footer copyright
 */
export function useSecretOwnerTrigger(onTrigger: () => void) {
  const bufferRef = useRef('');
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'o') {
        event.preventDefault();
        onTrigger();
        return;
      }

      const active = document.activeElement as HTMLElement | null;
      const isTypingField =
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable);

      if (isTypingField || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key.length === 1) {
        const next = (bufferRef.current + event.key.toLowerCase()).slice(-14);
        bufferRef.current = next;
        if (SECRET_COMMANDS.some((cmd) => next.endsWith(cmd))) {
          bufferRef.current = '';
          onTrigger();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onTrigger]);

  const registerSecretTap = useCallback(() => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current);
    }
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      onTrigger();
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 900);
  }, [onTrigger]);

  return { registerSecretTap };
}
