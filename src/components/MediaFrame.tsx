import { useState } from 'react';
import { Home } from 'lucide-react';
import type { ImageCrop } from '../types';

interface MediaFrameProps {
  crop: ImageCrop;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function MediaFrame({ crop, className = '', imgClassName = '', priority = false }: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDE6DA] text-[#8B735B] p-4 text-center ${className}`}
        role="img"
        aria-label={crop.alt}
      >
        <Home className="w-7 h-7 stroke-[1.25] mb-2 opacity-70" aria-hidden="true" />
        <span className="font-serif text-sm text-[#292929]/80 line-clamp-2">{crop.alt}</span>
      </div>
    );
  }

  const transformStyle =
    crop.scale && crop.scale !== 1
      ? {
          objectPosition: crop.position ?? '50% 50%',
          transform: `scale(${crop.scale})`,
          transformOrigin: crop.position ?? '50% 50%',
        }
      : {
          objectPosition: crop.position ?? '50% 50%',
        };

  return (
    <div className={`relative overflow-hidden bg-[#ECE5D9] ${className}`}>
      <img
        src={crop.src}
        alt={crop.alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        style={transformStyle}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
