interface LogoProps {
  size?: number;
  showWord?: boolean;
  variant?: "dark" | "light";
}

/**
 * The Qalam mark — a stylized pen stroke with a terracotta ink dot.
 * Pairs with the wordmark "qalam" for the inline brand.
 */
export function Logo({ size = 32, showWord = true, variant = "dark" }: LogoProps) {
  const ink = variant === "dark" ? "#0B0B09" : "#FAF8F4";
  const stroke = variant === "dark" ? "#0B0B09" : "#FAF8F4";

  return (
    <div className="inline-flex items-center gap-2 select-none" style={{ direction: "ltr" }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Pen stroke as a slanted blade */}
        <path
          d="M9 23.5 L18 9 L20.2 10.3 L11.2 24.8 Z"
          fill={stroke}
        />
        {/* Ink dot — terracotta */}
        <circle cx="20.5" cy="8.5" r="2.6" fill="#C84323" />
        {/* Optional baseline */}
        <line x1="6" y1="27.5" x2="22" y2="27.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
      </svg>
      {showWord && (
        <span
          className="font-display text-[1.45rem] leading-none tracking-tight"
          style={{ color: ink }}
        >
          qalam
          <span style={{ color: "#C84323" }}>.</span>
        </span>
      )}
    </div>
  );
}
