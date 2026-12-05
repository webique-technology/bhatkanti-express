interface SectionWaveProps {
  /** Color of the wave fill (should match the section being entered or exited) */
  fillClass: string;
  /** Optional background color behind the wave */
  bgClass?: string;
  /** Visual contour style */
  variant?: 'swell' | 'ridge' | 'curve' | 'double';
  /** Flip vertically for bottom/after transitions */
  flipY?: boolean;
  /** Flip horizontally for organic asymmetry */
  flipX?: boolean;
  className?: string;
}

export function SectionWave({
  fillClass,
  bgClass = 'bg-transparent',
  variant = 'swell',
  flipY = false,
  flipX = false,
  className = '',
}: SectionWaveProps) {
  const transformClass = [flipY ? 'rotate-180' : '', flipX ? '-scale-x-100' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${bgClass} ${className}`}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 lg:h-24 ${fillClass} ${transformClass}`}
      >
        {variant === 'swell' && (
          <path d="M0,64 C240,120 480,8 760,52 C1040,96 1260,18 1440,56 L1440,112 L0,112 Z" />
        )}

        {variant === 'ridge' && (
          <>
            <path
              opacity="0.22"
              d="M0,78 C220,24 440,92 700,44 C980,-6 1220,84 1440,38 L1440,112 L0,112 Z"
            />
            <path d="M0,88 C260,34 520,104 820,56 C1080,14 1280,78 1440,48 L1440,112 L0,112 Z" />
          </>
        )}

        {variant === 'curve' && (
          <path d="M0,18 C360,108 1080,108 1440,18 L1440,112 L0,112 Z" />
        )}

        {variant === 'double' && (
          <>
            <path
              opacity="0.28"
              d="M0,48 C320,110 620,6 960,64 C1180,100 1340,42 1440,34 L1440,112 L0,112 Z"
            />
            <path d="M0,76 C280,16 620,106 940,56 C1180,18 1340,68 1440,58 L1440,112 L0,112 Z" />
          </>
        )}
      </svg>
    </div>
  );
}
