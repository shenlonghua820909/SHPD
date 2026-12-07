import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-container to-surface-variant text-primary p-4 text-center ${className}`}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="mb-1.5 opacity-70">
          <rect x="3" y="5" width="26" height="22" rx="2" stroke="#072457" strokeWidth="1.8" />
          <line x1="11" y1="5" x2="11" y2="27" stroke="#072457" strokeWidth="1.4" />
          <path d="M15 20L18.5 13L22 20" stroke="#B5893B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-label text-label-md text-on-surface-variant line-clamp-2 max-w-[16ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
