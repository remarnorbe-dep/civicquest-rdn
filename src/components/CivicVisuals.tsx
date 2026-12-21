import type { ReactNode } from 'react';

interface RankCrestBadgeProps {
  name: string;
  level: number;
}

export function RankCrestBadge({ name, level }: RankCrestBadgeProps) {
  const initial = (name || '?').trim().charAt(0).toUpperCase();

  // Evolves crest palette by player level
  const tier =
    level >= 30
      ? { stroke: '#38bdf8', glow: 'rgba(56, 189, 248, 0.35)', bg1: '#0f2942', bg2: '#0b1930', accent: '#7dd3fc' }
      : level >= 20
      ? { stroke: '#f59e0b', glow: 'rgba(245, 158, 11, 0.35)', bg1: '#2e2212', bg2: '#18141a', accent: '#fbbf24' }
      : level >= 10
      ? { stroke: '#cbd5e1', glow: 'rgba(203, 213, 225, 0.25)', bg1: '#1e293b', bg2: '#0f172a', accent: '#e2e8f0' }
      : { stroke: '#d97706', glow: 'rgba(217, 119, 6, 0.25)', bg1: '#241b16', bg2: '#141724', accent: '#fdba74' };

  return (
    <div
      className="rank-crest-wrap"
      style={{ filter: `drop-shadow(0 0 8px ${tier.glow})` }}
      aria-hidden="true"
    >
      <svg width="46" height="50" viewBox="0 0 46 50" fill="none">
        <defs>
          <linearGradient id={`crestBg-${level}`} x1="0" y1="0" x2="46" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={tier.bg1} />
            <stop offset="100%" stopColor={tier.bg2} />
          </linearGradient>
        </defs>
        <path
          d="M23 2L42 9.5V24.5C42 36.2 33.8 44.8 23 48C12.2 44.8 4 36.2 4 24.5V9.5L23 2Z"
          fill={`url(#crestBg-${level})`}
          stroke={tier.stroke}
          strokeWidth="2.2"
        />
        <path
          d="M23 6.5L38 12.2V24.2C38 33.4 31.6 40.4 23 43.2C14.4 40.4 8 33.4 8 24.2V12.2L23 6.5Z"
          stroke={tier.accent}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <text
          x="23"
          y="29"
          textAnchor="middle"
          fill="#f8fafc"
          fontSize="18"
          fontWeight="800"
          fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        >
          {initial}
        </text>
      </svg>
    </div>
  );
}

interface NationSkylineBannerProps {
  nationScore: number;
}

export function NationSkylineBanner({ nationScore }: NationSkylineBannerProps) {
  const stage =
    nationScore >= 1500
      ? { tier: 4, label: 'Green Civic City', color: '#34d399' }
      : nationScore >= 1000
      ? { tier: 3, label: 'Civic Plaza & School', color: '#38bdf8' }
      : nationScore >= 500
      ? { tier: 2, label: 'Growing Town', color: '#60a5fa' }
      : { tier: 1, label: 'Barangay Beginnings', color: '#fbbf24' };

  return (
    <div className="nation-skyline-wrap" aria-label={`Nation Stage: ${stage.label}`}>
      <svg viewBox="0 0 360 72" preserveAspectRatio="xMidYMax slice" className="nation-skyline-svg">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f1d38" />
            <stop offset="100%" stopColor="#16294a" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="68%" r="45%">
            <stop offset="0%" stopColor={stage.color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={stage.color} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="360" height="72" fill="url(#skyGrad)" />
        <rect width="360" height="72" fill="url(#sunGlow)" />

        {/* Distant rolling hills */}
        <path d="M0 58 Q70 36 140 54 T290 48 T360 56 L360 72 L0 72 Z" fill="#10213d" />

        {/* Tier 1: Barangay Hall & Homes */}
        <rect x="28" y="49" width="22" height="17" rx="1.5" fill="#1e3a5f" />
        <polygon points="24,50 39,40 54,50" fill="#2c4f7c" />
        <rect x="58" y="53" width="16" height="13" rx="1" fill="#1a3354" />
        <polygon points="56,54 66,47 76,54" fill="#264770" />
        <rect x="292" y="51" width="20" height="15" rx="1.5" fill="#1e3a5f" />
        <polygon points="289,52 302,43 315,52" fill="#2c4f7c" />

        {/* Tier 2+: Mid-rise community buildings */}
        {stage.tier >= 2 && (
          <g fill="#223f68">
            <rect x="88" y="38" width="22" height="28" rx="1.5" />
            <rect x="92" y="42" width="4" height="4" fill="#38bdf8" fillOpacity="0.65" />
            <rect x="100" y="42" width="4" height="4" fill="#38bdf8" fillOpacity="0.45" />
            <rect x="92" y="50" width="4" height="4" fill="#fbbf24" fillOpacity="0.5" />
            <rect x="248" y="40" width="26" height="26" rx="1.5" />
            <rect x="253" y="45" width="4" height="4" fill="#38bdf8" fillOpacity="0.6" />
            <rect x="261" y="45" width="4" height="4" fill="#38bdf8" fillOpacity="0.6" />
            <rect x="253" y="53" width="4" height="4" fill="#34d399" fillOpacity="0.5" />
          </g>
        )}

        {/* Tier 3+: Central Civic Hall & Dome */}
        {stage.tier >= 3 && (
          <g>
            <rect x="148" y="34" width="64" height="32" rx="2" fill="#254673" />
            <path d="M162 34 A18 16 0 0 1 198 34 Z" fill="#38bdf8" fillOpacity="0.7" />
            <rect x="179" y="13" width="2" height="8" fill="#fbbf24" />
            <polygon points="181,13 191,16 181,19" fill="#fbbf24" />
            <rect x="158" y="43" width="7" height="10" rx="1" fill="#7dd3fc" fillOpacity="0.45" />
            <rect x="176" y="43" width="8" height="14" rx="1" fill="#fbbf24" fillOpacity="0.55" />
            <rect x="195" y="43" width="7" height="10" rx="1" fill="#7dd3fc" fillOpacity="0.45" />
          </g>
        )}

        {/* Tier 4: Eco Towers & Trees */}
        {stage.tier >= 4 && (
          <g>
            <rect x="118" y="24" width="20" height="42" rx="2" fill="#1e4b6e" />
            <rect x="122" y="29" width="12" height="2" fill="#34d399" fillOpacity="0.75" />
            <rect x="122" y="35" width="12" height="2" fill="#7dd3fc" fillOpacity="0.55" />
            <rect x="222" y="26" width="18" height="40" rx="2" fill="#1e4b6e" />
            <rect x="226" y="31" width="10" height="2" fill="#34d399" fillOpacity="0.75" />
            <rect x="226" y="37" width="10" height="2" fill="#7dd3fc" fillOpacity="0.55" />
          </g>
        )}

        {/* Foreground ground & civic trees */}
        <rect x="0" y="64" width="360" height="8" fill="#0d1b33" />
        <circle cx="80" cy="61" r="5" fill="#10b981" fillOpacity="0.7" />
        <circle cx="282" cy="60" r="5.5" fill="#10b981" fillOpacity="0.7" />
        <circle cx="326" cy="61" r="4.5" fill="#34d399" fillOpacity="0.6" />
        <circle cx="14" cy="61" r="4.5" fill="#34d399" fillOpacity="0.55" />
      </svg>

      <span className="nation-stage-chip" style={{ color: stage.color }}>
        Stage {stage.tier}: {stage.label}
      </span>
    </div>
  );
}

interface TileProgressRingProps {
  progress: number; // 0 to 1
  color: string;
  children: ReactNode;
}

export function TileProgressRing({ progress, color, children }: TileProgressRingProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const size = 40;
  const stroke = 2.6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped);

  return (
    <span className="tile-ring-wrap" style={{ width: size, height: size }}>
      <svg className="tile-ring-svg" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.18)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.35s ease' }}
        />
      </svg>
      <span className="tile-ring-inner">{children}</span>
    </span>
  );
}
