import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  showFallbackLabel?: boolean;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackClassName = 'bg-gradient-to-br from-emerald-deep via-obsidian-card to-obsidian',
  showFallbackLabel = false,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 text-champagne/80 p-4 text-center ${fallbackClassName} ${className}`}
      >
        <Leaf className="w-8 h-8 opacity-75" aria-hidden="true" />
        {showFallbackLabel && (
          <span className="text-xs font-semibold text-ivory/80 max-w-[180px] line-clamp-2">{alt}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
