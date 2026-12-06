interface LogoProps {
  variant?: 'light' | 'dark';
  showMark?: boolean;
}

export function Logo({ variant = 'dark', showMark = true }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#212825]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {showMark && (
        <svg
          width="32"
          height="32"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            width="64"
            height="64"
            rx="6"
            fill={variant === 'light' ? '#2C3531' : '#212825'}
          />
          <path d="M12 45L24 19L35 35L43 24L52 45H12Z" fill="#D6BE9C" />
          <path d="M24 19L35 35L28 45H12L24 19Z" fill="#FFFFFF" fillOpacity="0.92" />
          <path d="M35 35L43 24L52 45H32L35 35Z" fill="#C76B39" />
          <rect x="10" y="48" width="44" height="4" fill="#C76B39" />
          <rect x="10" y="54" width="44" height="2" fill="#D6BE9C" fillOpacity="0.7" />
        </svg>
      )}
      <span
        className={`font-[Montserrat] text-lg font-extrabold tracking-[0.08em] ${textColor} whitespace-nowrap shrink-0`}
      >
        LANDROCKS
      </span>
    </span>
  );
}
