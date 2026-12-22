// src/components/CivicQuestSplash.tsx
// Configured from CivicQuest Splash Studio (bounce=0.40, assets=civic)
import { useEffect, useState } from 'react';

export interface CivicQuestSplashProps {
  logoSrc?: string; // e.g. '/civicquest-emblem.png'
  onComplete: () => void;
}

const ORBITS = [
  { enterMs: 0,   start: { x: -118, y: -96 },  end: { x: -120, y: -162 }, rot: -5, icon: '🇵🇭', label: 'Soberanya' },
  { enterMs: 140, start: { x: -96,  y: 78 },   end: { x: -166, y: 120 },  rot: 4,  icon: '⚖️', label: 'Integrity' },
  { enterMs: 220, start: { x: 112,  y: -18 },  end: { x: 168,  y: -26 },  rot: -4, icon: '🤝', label: 'Malasakit' },
  { enterMs: 280, start: { x: 96,   y: -175 }, end: { x: 118,  y: -214 }, rot: 5,  icon: '🧭', label: 'Foresight' },
  { enterMs: 320, start: { x: 108,  y: 126 },  end: { x: 134,  y: 188 },  rot: -4, icon: '🗳️', label: 'Pagboto' },
  { enterMs: 390, start: { x: -12,  y: 198 },  end: { x: -12,  y: 238 },  rot: 2,  icon: '🏛️', label: 'Lipunan' },
  { enterMs: 460, start: { x: -18,  y: -248 }, end: { x: -18,  y: -268 }, rot: -2, icon: '🏠', label: 'Bayan' },
];

const DURATION = 1800;

export function CivicQuestSplash({
  logoSrc = '/civicquest-emblem.png',
  onComplete,
}: CivicQuestSplashProps) {
  const [elapsed, setElapsed] = useState(0);
  const [scale, setScale] = useState(() =>
    typeof window !== 'undefined' ? Math.min(1, window.innerWidth / 430) : 1
  );

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const onResize = () => setScale(Math.min(1, window.innerWidth / 430));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (reduced) {
      setElapsed(DURATION);
      return;
    }
    let start: number | null = null;
    let raf = 0;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const t = Math.min(DURATION, ts - start);
      setElapsed(t);
      if (t < DURATION) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  const spring = (t: number, b = 0.4) =>
    t <= 0
      ? 0
      : t >= 1
      ? 1
      : 1 - Math.exp(-(7.5 - b * 3.8) * t) * Math.cos((1.6 + b * 2.2) * Math.PI * t);
  const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

  const part = reduced ? 1 : spring(clamp01((elapsed - 630) / 520));
  const blockT = reduced ? 1 : clamp01((elapsed - 620) / 360);
  const legalT = reduced ? 1 : clamp01((elapsed - 1350) / 330);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to CivicQuest by RDN"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #122037 0%, #0E1629 52%, #0A1120 100%)',
        color: '#f8fafc',
      }}
    >
      {/* Subtle radial glow behind center emblem */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56,127,245,0.22) 0%, rgba(14,22,41,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Orbiting civic badges */}
      {ORBITS.map((o) => {
        const enter = reduced ? 1 : clamp01((elapsed - o.enterMs) / 280);
        const x = (o.start.x + (o.end.x - o.start.x) * part) * scale;
        const y = (o.start.y + (o.end.y - o.start.y) * part) * scale;
        const itemScale = 0.55 + 0.45 * spring(enter, 0.36);

        return (
          <div
            key={o.label}
            aria-hidden="true"
            style={{
              pointerEvents: 'none',
              position: 'absolute',
              left: '50%',
              top: '50%',
              marginLeft: -32,
              marginTop: -32,
              width: 64,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: easeOut(enter),
              transform: `translate3d(${x}px, ${y}px, 0) rotate(${o.rot * part}deg) scale(${itemScale})`,
              willChange: 'transform, opacity',
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 16,
                border: '1px solid rgba(251, 191, 36, 0.35)',
                backgroundColor: 'rgba(20, 34, 61, 0.9)',
                fontSize: 24,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.35), 0 8px 10px -6px rgba(0, 0, 0, 0.25)',
              }}
            >
              {o.icon}
            </div>
            <span
              style={{
                marginTop: 4,
                fontSize: 9,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#cbd5e1',
                whiteSpace: 'nowrap',
              }}
            >
              {o.label}
            </span>
          </div>
        );
      })}

      {/* Center Emblem */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          marginLeft: -84,
          marginTop: -84,
          width: 168,
          height: 168,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 26,
          border: '2px solid rgba(251, 191, 36, 0.55)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: 8,
          boxShadow: '0 14px 34px -4px rgba(39, 101, 236, 0.48)',
          transform: `translate3d(0, ${-114 * part * scale}px, 0) scale(${1 - 0.06 * part})`,
          willChange: 'transform',
        }}
      >
        <img
          src={logoSrc}
          alt="CivicQuest by RDN"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      {/* Title & CTA block */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '52%',
          width: '86%',
          maxWidth: 300,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          opacity: easeOut(blockT),
          transform: `translate(-50%, calc(-20% + ${24 * (1 - spring(blockT, 0.28))}px))`,
          willChange: 'transform, opacity',
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 500, color: '#cbd5e1' }}>
          Welcome to
        </span>
        <h1
          style={{
            margin: '2px 0 0',
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: '0.06em',
            color: '#ffffff',
            lineHeight: 1.15,
          }}
        >
          CIVICQUEST
        </h1>
        <span
          style={{
            marginTop: 2,
            fontSize: 12,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            color: '#fbbf24',
          }}
        >
          by RDN
        </span>
        <p
          style={{
            margin: '12px 0 0',
            maxWidth: 280,
            fontSize: 12.5,
            lineHeight: 1.5,
            color: '#cbd5e1',
            fontWeight: 500,
          }}
        >
          Learn and Level Up, you are tasked to empower 1000 citizens and build a better nation.
        </p>
        <button
          type="button"
          onClick={onComplete}
          style={{
            marginTop: 18,
            borderRadius: 12,
            border: 'none',
            background: 'linear-gradient(90deg, #387FF5 0%, #2765EC 100%)',
            padding: '12px 32px',
            fontSize: 14,
            fontWeight: 700,
            color: '#ffffff',
            cursor: 'pointer',
            boxShadow: '0 10px 24px -4px rgba(39, 101, 236, 0.5)',
          }}
        >
          Start Your Journey
        </button>
      </div>

      {/* Bottom caption */}
      <p
        style={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          right: 24,
          margin: 0,
          textAlign: 'center',
          fontSize: 10.5,
          color: '#64748b',
          opacity: legalT,
        }}
      >
        Offline-first learning PWA ·{' '}
        <strong style={{ color: '#cbd5e1' }}>Tagapagtanggol ng Karapatan</strong>
      </p>
    </div>
  );
}
