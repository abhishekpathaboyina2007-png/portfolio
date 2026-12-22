export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) && trimmed.length <= 254;
}

export function isSafeUrl(url: string): boolean {
  if (!url || !url.trim()) return true;
  const trimmed = url.trim();
  if (trimmed.startsWith('data:image/')) {
    return /^data:image\/(png|jpeg|jpg|webp|gif);base64,/.test(trimmed);
  }
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return '';
}

export function sanitizeText(value: string, maxLength = 2000): string {
  return value.trim().slice(0, maxLength);
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;
}

export function validateContactForm(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (input.name.trim().length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  } else if (input.subject.trim().length > 160) {
    errors.subject = 'Subject must be 160 characters or fewer.';
  }

  if (!input.message.trim()) {
    errors.message = 'Please share a brief message.';
  } else if (input.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  } else if (input.message.trim().length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
