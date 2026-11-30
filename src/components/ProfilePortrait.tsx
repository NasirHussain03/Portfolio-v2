import { useState } from 'react';
import { PROFILE, PROFILE_IMAGE_PATH } from '../data/portfolioData';

interface ProfilePortraitProps {
  variant?: 'hero' | 'avatar';
  className?: string;
}

export function ProfilePortrait({
  variant = 'hero',
  className = '',
}: ProfilePortraitProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (variant === 'avatar') {
      return (
        <div
          aria-label={PROFILE.fullName}
          className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-400 via-pink-500 to-purple-600 font-display text-sm font-bold text-white ${className}`}
        >
          NH
        </div>
      );
    }

    return (
      <div
        aria-label={PROFILE.fullName}
        className={`flex h-full w-full flex-col items-center justify-center bg-[#0E1528] p-8 text-center ${className}`}
      >
        <span className="font-display text-4xl font-extrabold tracking-tight gradient-text-primary">
          NH
        </span>
        <span className="mt-2 text-xs font-medium text-slate-300">
          {PROFILE.fullName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={PROFILE_IMAGE_PATH}
      alt={`Portrait of ${PROFILE.fullName}, ${PROFILE.title}`}
      referrerPolicy="no-referrer"
      loading={variant === 'hero' ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover object-top ${className}`}
    />
  );
}
