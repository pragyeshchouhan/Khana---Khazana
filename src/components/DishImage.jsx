import { useEffect, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function DishImage({ src, alt, className = '', priority = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-black text-white p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#FFC107] text-black flex items-center justify-center mb-3 border-2 border-white">
          <UtensilsCrossed className="w-6 h-6" strokeWidth={2.2} />
        </div>
        <p className="text-sm font-semibold tracking-tight">{alt}</p>
        <p className="text-xs text-white/70 mt-1 break-all">
          Missing photo: {src || '/images/...'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover w-full h-full ${className}`}
    />
  );
}

