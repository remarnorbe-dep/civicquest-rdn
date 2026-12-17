import React from 'react';
import { Globe, Sparkles, TrendingDown, TrendingUp, Users, X } from 'lucide-react';
import type { ImpactSummary } from '../types';

interface NationImpactModalProps {
  impact: ImpactSummary;
  onClose: () => void;
}

const fmt = (n: number) => (n > 0 ? `+${n.toFixed(1)}` : n.toFixed(1));

export const NationImpactModal: React.FC<NationImpactModalProps> = ({
  impact,
  onClose
}) => {
  const scoreUp = impact.nation_score_delta >= 0;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(2, 6, 23, 0.78)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
      }}
      onClick={onClose}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 440,
          maxHeight: '86vh',
          overflowY: 'auto',
          border: '1px solid #38bdf8'
        }}
      >
        <div className="row-between" style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Globe size={18} color="#38bdf8" />
            <strong style={{ fontSize: 15 }}>Nation Impact Report</strong>
          </div>
          <button
            onClick={onClose}
            aria-label="Close impact report"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--muted)',
              cursor: 'pointer',
              padding: 4
            }}
          >
            <X size={18} />
          </button>
        </div>

        <span className="badge" style={{ color: '#38bdf8', marginBottom: 8, display: 'inline-block' }}>
          {impact.source_label} • {impact.title}
        </span>

        {/* Narrative summary matching your requested pop-up message */}
        <div
          style={{
            background: 'var(--card-alt)',
            padding: 12,
            borderRadius: 10,
            fontSize: 13,
            lineHeight: 1.5,
            marginBottom: 12
          }}
        >
          {impact.narrative}
        </div>

        {/* Nation Score before -> after */}
        <div
          className="row-between"
          style={{
            background: 'var(--card-alt)',
            padding: '10px 12px',
            borderRadius: 10,
            marginBottom: 12
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>Nation Score</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>
              {impact.nation_score_before.toFixed(1)} → {impact.nation_score_after.toFixed(1)}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontWeight: 800,
              color: scoreUp ? 'var(--success)' : 'var(--danger)'
            }}
          >
            {scoreUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {fmt(impact.nation_score_delta)}
          </div>
        </div>

        {/* 3 Leadership Stats changes */}
        {impact.stat_changes.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 6 }}>
              LEADERSHIP STATS
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {impact.stat_changes.map((s) => {
                const up = s.delta >= 0;
                const tierUp = s.multAfter > s.multBefore;
                return (
                  <div
                    key={s.key}
                    style={{
                      background: 'var(--card-alt)',
                      padding: 8,
                      borderRadius: 8,
                      textAlign: 'center',
                      fontSize: 11,
                      border: tierUp ? '1px solid var(--success)' : '1px solid var(--border)'
                    }}
                  >
                    <div style={{ color: 'var(--muted)' }}>{s.label}</div>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 14,
                        color: up ? 'var(--success)' : 'var(--danger)'
                      }}
                    >
                      {fmt(s.delta)}
                    </div>
                    <div style={{ fontSize: 10 }}>
                      {Math.round(s.after)} ({s.multAfter.toFixed(1)}x)
                    </div>
                    {tierUp && (
                      <div style={{ fontSize: 9, color: 'var(--success)', fontWeight: 700 }}>
                        TIER UP!
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LIPUNAN metric changes */}
        {impact.lipunan_changes.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 6 }}>
              LIPUNAN METRICS
            </div>
            {impact.lipunan_changes.map((m) => (
              <div
                key={m.key}
                className="row-between"
                style={{
                  background: 'var(--card-alt)',
                  padding: '6px 10px',
                  borderRadius: 8,
                  marginBottom: 4,
                  fontSize: 12
                }}
              >
                <span>{m.label}</span>
                <strong
                  style={{
                    color: m.delta >= 0 ? 'var(--success)' : 'var(--danger)'
                  }}
                >
                  {fmt(m.delta)} ({m.after.toFixed(1)})
                </strong>
              </div>
            ))}
          </div>
        )}

        {/* Mamamayan average changes */}
        {impact.citizen_changes.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--muted)',
                marginBottom: 6
              }}
            >
              <Users size={12} /> MAMAMAYAN (AVG ACROSS 1,000 CITIZENS)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {impact.citizen_changes.map((c) => (
                <span
                  key={c.key}
                  className="badge"
                  style={{
                    fontSize: 11,
                    color: c.isPositiveOutcome ? 'var(--success)' : 'var(--danger)'
                  }}
                >
                  {c.label} {fmt(c.avgDelta)}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mentor feedback */}
        {impact.mentor_feedback && (
          <div
            style={{
              background: 'var(--card-alt)',
              padding: 10,
              borderRadius: 10,
              fontSize: 12,
              marginBottom: 12
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                color: '#a78bfa',
                fontWeight: 700,
                fontSize: 11,
                marginBottom: 4
              }}
            >
              <Sparkles size={12} /> MENTOR FEEDBACK
            </div>
            {impact.mentor_feedback}
          </div>
        )}

        {/* Citizen quote */}
        {impact.quotes.length > 0 && (
          <div style={{ fontSize: 11, color: 'var(--muted)', fontStyle: 'italic', marginBottom: 12 }}>
            <strong style={{ color: '#38bdf8', fontStyle: 'normal' }}>
              {impact.quotes[0].archetype} ({impact.quotes[0].zone}):
            </strong>{' '}
            "{impact.quotes[0].quote}"
          </div>
        )}

        <button className="btn btn-primary" onClick={onClose}>
          Got It
        </button>
      </div>
    </div>
  );
};