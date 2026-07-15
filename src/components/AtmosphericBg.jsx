// Local, dependency-free "photo" placeholders — layered gradients + botanical
// silhouettes standing in for real photography. Swap for an <img> later by
// replacing the section's markup; the visual slot and sizing stay the same.
import './AtmosphericBg.css';

const PALETTES = {
  hero: { a: '#0d2b13', b: '#050805', glow: 'rgba(128,196,28,0.35)' },
  intro: { a: '#0f2415', b: '#050805', glow: 'rgba(165,214,90,0.3)' },
  morning: { a: '#1a2b12', b: '#071a0c', glow: 'rgba(197,214,90,0.32)' },
  afternoon: { a: '#123018', b: '#071a0c', glow: 'rgba(128,196,28,0.4)' },
  evening: { a: '#0c1a14', b: '#050805', glow: 'rgba(90,140,214,0.22)' },
  root: { a: '#122015', b: '#071a0c', glow: 'rgba(128,196,28,0.3)' },
  canopy: { a: '#0e2814', b: '#050805', glow: 'rgba(128,196,28,0.38)' },
  future: { a: '#101f13', b: '#050805', glow: 'rgba(165,214,90,0.34)' },
};

export default function AtmosphericBg({ variant = 'hero', className = '' }) {
  const p = PALETTES[variant] ?? PALETTES.hero;
  const uid = variant;

  return (
    <svg
      className={`atmos-bg ${className}`}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${uid}`} x1="0%" y1="0%" x2="60%" y2="100%">
          <stop offset="0%" stopColor={p.a} />
          <stop offset="100%" stopColor={p.b} />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="30%" cy="25%" r="60%">
          <stop offset="0%" stopColor={p.glow} />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id={`leaf-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.glow} stopOpacity="0.6" />
          <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="1000" fill={`url(#grad-${uid})`} />
      <rect width="1600" height="1000" fill={`url(#glow-${uid})`} />

      <g fill={`url(#leaf-${uid})`}>
        <ellipse cx="220" cy="760" rx="260" ry="200" />
        <ellipse cx="1300" cy="220" rx="300" ry="240" />
        <ellipse cx="980" cy="820" rx="220" ry="170" />
      </g>

      <g stroke="rgba(165,214,90,0.16)" strokeWidth="2" fill="none">
        <path d="M-50 900 C 300 800, 400 950, 700 850 S 1100 700, 1650 780" />
        <path d="M-50 300 C 250 250, 500 380, 820 300 S 1200 150, 1650 220" />
      </g>

      <rect width="1600" height="1000" fill="#000" opacity="0.18" />
    </svg>
  );
}
