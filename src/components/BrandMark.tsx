interface BrandMarkProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function BrandMark({ variant = 'dark', size = 'md' }: BrandMarkProps) {
  const isLight = variant === 'light';
  const dim = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  const textSize = size === 'sm' ? 'text-[15px]' : 'text-[17px]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dim} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="28"
          height="28"
          rx="7"
          fill={isLight ? '#FFFFFF' : '#0F172A'}
        />
        <rect
          x="7"
          y="7"
          width="10"
          height="2.2"
          rx="1.1"
          fill={isLight ? '#0F172A' : '#FFFFFF'}
          fillOpacity="0.92"
        />
        <rect
          x="7"
          y="12"
          width="7.5"
          height="2.2"
          rx="1.1"
          fill={isLight ? '#0F172A' : '#FFFFFF'}
          fillOpacity="0.55"
        />
        <rect
          x="7"
          y="17"
          width="5"
          height="2.2"
          rx="1.1"
          fill={isLight ? '#0F172A' : '#FFFFFF'}
          fillOpacity="0.4"
        />
        <circle
          cx="17.5"
          cy="16.5"
          r="4.25"
          stroke={isLight ? '#0F172A' : '#10B981'}
          strokeWidth="2"
        />
        <line
          x1="20.6"
          y1="19.6"
          x2="23"
          y2="22"
          stroke={isLight ? '#0F172A' : '#10B981'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`${textSize} font-semibold tracking-tight ${
          isLight ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        ClauseLens
      </span>
    </span>
  );
}
