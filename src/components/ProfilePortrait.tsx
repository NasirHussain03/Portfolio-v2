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
          className={`flex h-full w-full items-center justify-center bg-[#A53DFF] font-display text-sm font-bold text-white ${className}`}
        >
          NH
        </div>
      );
    }

    return (
      <div
        aria-label={PROFILE.fullName}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5ECFF] to-[#E9D5FF] dark:from-[#231A38] dark:to-[#161A25] p-8 text-center ${className}`}
      >
        <span className="font-display text-4xl font-bold tracking-tight text-[#A53DFF]">
          NH
        </span>
        <span className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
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
