import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Noor-e-Dua',
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#065F46] via-[#043F2E] to-[#022C22] text-white/90 ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="h-20 w-20 text-white/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <polygon points="60,10 110,60 60,110 10,60" />
          <rect x="24.6" y="24.6" width="70.8" height="70.8" />
          <circle cx="60" cy="60" r="18" />
        </svg>
        <span className="mt-3 font-display text-lg tracking-wide text-white/80">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
