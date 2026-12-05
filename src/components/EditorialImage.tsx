import { useState } from 'react';
import { BrandMark } from './HeritageIcons';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  caption?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  caption,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div className={`relative overflow-hidden bg-paper-100 ${aspectClass} ${className}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-paper-100 to-paper-200 text-ink-700">
            <BrandMark className="w-10 h-10 text-sahyadri-800 opacity-75" />
            <span className="text-xs font-medium max-w-xs">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-ink-500 leading-relaxed">{caption}</figcaption>
      )}
    </figure>
  );
}
