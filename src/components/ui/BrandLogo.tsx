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
      {/* Architectural outer frame */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="14"
        className="fill-medical-900 stroke-champagne-500/55 transition-colors duration-300 dark:fill-obsidian-800 dark:stroke-champagne-400/55"
        strokeWidth="1.4"
      />
      {/* Subtle inner hairline border */}
      <rect
        x="7.5"
        y="7.5"
        width="49"
        height="49"
        rx="10"
        className="stroke-white/15 dark:stroke-white/10"
        strokeWidth="0.9"
      />

      {/* Minimal vertical surgical / Asclepius precision axis in champagne gold */}
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="50"
        className="stroke-champagne-400"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Top subtle medical cross / diamond finial */}
      <path
        d="M32 11.5L34.2 14L32 16.5L29.8 14L32 11.5Z"
        className="fill-champagne-400"
      />
      {/* Subtle curved Asclepius whisper along the center axis */}
      <path
        d="M29.4 23.5C33.8 25.2 34.4 29.2 32 31.8C29.6 34.4 30.2 38.4 34.4 40.2"
        className="stroke-champagne-400/75"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Refined serif monogram: B (left) & Y (right) */}
      <text
        x="21.5"
        y="39"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="24"
        fontWeight="600"
        className="fill-[#FAF9F6]"
      >
        B
      </text>
      <text
        x="43"
        y="39"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="24"
        fontWeight="600"
        className="fill-[#FAF9F6]"
      >
        Y
      </text>
    </svg>
  );
}
