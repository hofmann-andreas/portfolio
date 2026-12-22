import { ReactNode } from "react";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" fill="currentColor">
      {children}
    </svg>
  );
}

/** A small shop page. */
export function InterfaceArt() {
  return (
    <Art>
      <rect x="18" y="18" width="164" height="20" rx="6" opacity="0.3" />
      <circle cx="30" cy="28" r="4" />
      <rect x="134" y="24" width="38" height="8" rx="4" opacity="0.7" />
      <rect x="18" y="48" width="164" height="56" rx="8" opacity="0.18" />
      <rect x="32" y="62" width="70" height="8" rx="4" />
      <rect x="32" y="76" width="46" height="6" rx="3" opacity="0.6" />
      {[18, 76, 134].map((x) => (
        <g key={x}>
          <rect x={x} y="114" width="48" height="44" rx="8" opacity="0.3" />
          <rect x={x} y="165" width="34" height="6" rx="3" opacity="0.8" />
          <rect x={x} y="176" width="22" height="6" rx="3" opacity="0.5" />
        </g>
      ))}
    </Art>
  );
}

/** The 2FA code of the hero's pass. */
export function LoginArt() {
  return (
    <Art>
      {["1", "6", "4", "6", "5", "8"].map((digit, index) => (
        <g key={index} transform={`translate(${16 + index * 28 + (index > 2 ? 4 : 0)} 82)`}>
          <rect width="24" height="38" rx="6" opacity="0.2" />
          <text x="12" y="27" textAnchor="middle" fontSize="22" className="font-mono">
            {digit}
          </text>
        </g>
      ))}
      <rect x="16" y="142" width="168" height="5" rx="2.5" opacity="0.25" />
      <rect x="16" y="142" width="112" height="5" rx="2.5" />
    </Art>
  );
}

/** A passed test run. */
export function TestsArt() {
  return (
    <Art>
      {[112, 84, 124, 70].map((width, index) => (
        <g key={index} transform={`translate(20 ${24 + index * 41})`}>
          <circle cx="14" cy="14" r="14" opacity="0.22" />
          <path
            d="M8 14.5l4.2 4.2L20.5 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="40" y="10" width={width} height="8" rx="4" opacity="0.6" />
        </g>
      ))}
    </Art>
  );
}

/** Three frontends on their way to production. */
export function ReleasesArt() {
  return (
    <Art>
      {[46, 100, 154].map((y) => (
        <g key={y}>
          <rect x="30" y={y - 1.5} width="126" height="3" opacity="0.4" />
          <circle cx="30" cy={y} r="8" opacity="0.6" />
          <circle cx="84" cy={y} r="8" opacity="0.6" />
          <rect x="128" y={y - 18} width="48" height="36" rx="8" opacity="0.25" />
          <path
            d={`M152 ${y + 9}v-17m-7 7l7-7 7 7`}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </Art>
  );
}
