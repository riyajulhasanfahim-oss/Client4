import { useState } from 'react';
import { SHOWROOM_INFO } from '../data/showroomData';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  ring?: 'dark' | 'light' | 'crimson';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-xs',
  lg: 'w-12 h-12 text-sm',
  xl: 'w-24 h-24 sm:w-28 sm:h-28 text-2xl',
};

const RING_CLASSES: Record<NonNullable<BrandLogoProps['ring']>, string> = {
  dark: 'ring-1 ring-white/20',
  light: 'ring-1 ring-[#111317]/15',
  crimson: 'ring-2 ring-[#9E1B24]/80',
};

export function BrandLogo({
  size = 'md',
  ring = 'dark',
  className = '',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden bg-black shrink-0 select-none ${SIZE_CLASSES[size]} ${RING_CLASSES[ring]} ${className}`}
    >
      {!failed ? (
        <img
          src={SHOWROOM_INFO.logoImage}
          alt="Classic Autos BD monogram logo"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          // Slightly scale up to cleanly crop the white corners outside the black circular emblem
          className="w-full h-full object-cover scale-[1.09]"
        />
      ) : (
        <span className="font-display font-bold tracking-tight text-white">CA</span>
      )}
    </span>
  );
}
