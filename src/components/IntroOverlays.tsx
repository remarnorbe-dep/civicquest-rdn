import React, { useEffect } from 'react';
import { Globe, ShieldCheck, Sparkles } from 'lucide-react';

interface LoginMissionModalProps {
  onAccept: () => void;
}

export const LoginMissionModal: React.FC<LoginMissionModalProps> = ({
  onAccept
}) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        background: 'rgba(2, 6, 23, 0.86)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: 400,
          textAlign: 'center',
          border: '1px solid #38bdf8',
          padding: '24px 20px'
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'rgba(56, 189, 248, 0.14)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 14
          }}
        >
          <Globe size={30} color="#38bdf8" />
        </div>

        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: '#f59e0b',
            marginBottom: 6
          }}
        >
          MISSION BRIEFING
        </div>

        <h2 style={{ fontSize: 20, margin: '0 0 10px', lineHeight: 1.25 }}>
          WELCOME TO CIVICQUEST BY RDN
        </h2>

        <p
          style={{
            fontSize: 13.5,
            color: 'var(--muted)',
            lineHeight: 1.55,
            margin: '0 0 20px'
          }}
        >
          In this simulation, you must level up and empower{' '}
          <strong style={{ color: '#34d399' }}>1,000 citizens</strong> and build
          a better nation.
        </p>

        <button
          className="btn btn-primary"
          onClick={onAccept}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontWeight: 800,
            letterSpacing: '0.04em'
          }}
        >
          <ShieldCheck size={17} /> ACCEPT MISSION
        </button>
      </div>
    </div>
  );
};

interface CivicQuestSplashProps {
  onDone: () => void;
}

export const CivicQuestSplash: React.FC<CivicQuestSplashProps> = ({
  onDone
}) => {
  useEffect(() => {
    const t = window.setTimeout(onDone, 2350);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <div className="cq-splash-overlay" onClick={onDone}>
      <div className="cq-splash-content">
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#34d399',
            marginBottom: 10
          }}
        >
          <Sparkles size={14} /> NATION SIMULATION
        </div>
        <h1
          style={{
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: '0.06em',
            margin: '0 0 8px',
            background: 'linear-gradient(90deg, #f8fafc, #38bdf8, #f59e0b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          CIVICQUEST BY RDN
        </h1>
        <p style={{ fontSize: 13, color: '#94a3b8', margin: '0 0 18px' }}>
          Empower 1,000 Citizens • Build a Better Nation
        </p>
        <div
          style={{
            width: 200,
            height: 4,
            background: 'rgba(148, 163, 184, 0.2)',
            borderRadius: 999,
            overflow: 'hidden',
            margin: '0 auto'
          }}
        >
          <div className="cq-splash-bar" />
        </div>
      </div>
    </div>
  );
};