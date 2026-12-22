import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

function resolveImageSrc(src: string): string {
  if (src.startsWith('/src/assets/')) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base}${src.replace(/^\//, '')}`;
  }
  return src;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Visual Frame',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveImageSrc(src);

  if (!resolvedSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-end justify-between bg-surface p-6 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
        <span className="relative font-display text-2xl text-primary tracking-tight">
          {fallbackLabel}
        </span>
        <span
          className="relative block h-[1px] w-12 bg-accent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
