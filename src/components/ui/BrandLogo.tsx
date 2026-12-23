interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'h-9 w-11',
  md: 'h-11 w-14',
  lg: 'h-14 w-16',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 72 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${sizeMap[size]} shrink-0 ${className}`}
    >
      {/* Top & bottom vertical precision axis (pure transparent gap around S) */}
      <line
        x1="36"
        y1="9"
        x2="36"
        y2="16.5"
        className="stroke-champagne-500/80 dark:stroke-champagne-400/80"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <line
        x1="36"
        y1="41.5"
        x2="36"
        y2="50"
        className="stroke-champagne-500/80 dark:stroke-champagne-400/80"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Top diamond finial */}
      <path
        d="M36 4.5L38.4 7.2L36 9.9L33.6 7.2L36 4.5Z"
        className="fill-champagne-600 dark:fill-champagne-400"
      />

      {/* Flanking B & Y (pure transparent background) */}
      <text
        x="17"
        y="36.5"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="26"
        fontWeight="600"
        className="fill-medical-950 transition-colors duration-300 dark:fill-[#F4F2EC]"
      >
        B
      </text>
      <text
        x="55"
        y="36.5"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="26"
        fontWeight="600"
        className="fill-medical-950 transition-colors duration-300 dark:fill-[#F4F2EC]"
      >
        Y
      </text>

      {/* Center champagne-gold S */}
      <text
        x="36"
        y="39"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="33"
        fontWeight="700"
        className="fill-champagne-600 transition-colors duration-300 dark:fill-champagne-400"
      >
        S
      </text>
    </svg>
  );
}
