interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${sizeMap[size]} shrink-0 ${className}`}
    >
      {/* Architectural outer seal */}
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="14"
        className="fill-medical-900 stroke-champagne-500/60 transition-colors duration-300 dark:fill-obsidian-800 dark:stroke-champagne-400/60"
        strokeWidth="1.4"
      />
      {/* Inner hairline frame */}
      <rect
        x="7"
        y="7"
        width="50"
        height="50"
        rx="10"
        className="stroke-white/15 dark:stroke-white/10"
        strokeWidth="0.85"
      />

      {/* Vertical Rod of Asclepius staff behind center S */}
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="50.5"
        className="stroke-champagne-400/55"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Top finial diamond */}
      <path
        d="M32 11L34.1 13.5L32 16L29.9 13.5L32 11Z"
        className="fill-champagne-400"
      />

      {/* Flanking B & Y in warm ivory */}
      <text
        x="17"
        y="38.5"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="19.5"
        fontWeight="600"
        className="fill-[#FAF9F6]"
      >
        B
      </text>
      <text
        x="47"
        y="38.5"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="19.5"
        fontWeight="600"
        className="fill-[#FAF9F6]"
      >
        Y
      </text>

      {/* Center S in champagne gold, evoking the serpent around the vertical staff */}
      <text
        x="32"
        y="40.5"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="25"
        fontWeight="700"
        strokeWidth="2.4"
        paintOrder="stroke"
        className="fill-champagne-400 stroke-medical-900 transition-colors duration-300 dark:stroke-obsidian-800"
      >
        S
      </text>
    </svg>
  );
}
