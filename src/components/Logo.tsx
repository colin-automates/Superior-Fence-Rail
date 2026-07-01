export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  const ink = light ? "#F5F1E8" : "#1c1815";
  const accent = "#a3401f";

  return (
    <svg
      viewBox="0 0 340 64"
      className={className}
      role="img"
      aria-label="Superior Fence & Rail"
    >
      {/* fence icon mark */}
      <g>
        <rect x="0" y="18" width="4" height="34" fill={accent} />
        <rect x="10" y="10" width="4" height="42" fill={accent} />
        <rect x="20" y="18" width="4" height="34" fill={accent} />
        <rect x="30" y="10" width="4" height="42" fill={accent} />
        <rect x="40" y="18" width="4" height="34" fill={accent} />
        <rect x="0" y="24" width="44" height="4" fill={ink} />
        <rect x="0" y="40" width="44" height="4" fill={ink} />
        {/* post caps */}
        <polygon points="8,10 16,10 12,4" fill={ink} />
        <polygon points="28,10 36,10 32,4" fill={ink} />
      </g>

      {/* wordmark */}
      <text
        x="58"
        y="30"
        fontFamily="var(--font-oswald), sans-serif"
        fontWeight="600"
        fontSize="24"
        letterSpacing="0.5"
        fill={ink}
      >
        SUPERIOR
      </text>
      <text
        x="58"
        y="52"
        fontFamily="var(--font-oswald), sans-serif"
        fontWeight="500"
        fontSize="18"
        letterSpacing="3"
        fill={accent}
      >
        FENCE &amp; RAIL
      </text>
    </svg>
  );
}
