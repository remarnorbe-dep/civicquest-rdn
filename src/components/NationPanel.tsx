import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Filter,
  Globe,
  Heart,
  MessageSquare,
  RefreshCw,
  Shield,
  Sparkles,
  Users
} from 'lucide-react';
import { ARCHETYPE_TEMPLATES, LIPUNAN_META } from '../data/nationSeed';
import {
  ALL_ZONES,
  DYNAMIC_ATTR_KEYS,
  computeCitizenScore,
  getMultiplierLabel,
  getNextMultiplierHint,
  getStatMultiplier
} from '../lib/nationEngine';
import type {
  CitizenPriority,
  DynamicAttrKey,
  NationState,
  NationZone,
  NationalEvent
} from '../types';

interface NationPanelProps {
  state: NationState;
  events: NationalEvent[];
  pendingCount: number;
  onBack: () => void;
  onRefresh: () => void;
}

const ATTR_LABELS: Record<DynamicAttrKey, string> = {
  health: 'Health',
  intelligence: 'Intelligence',
  finances: 'Finances',
  security: 'Security',
  happiness: 'Happiness',
  affinity: 'Affinity',
  trust: 'Trust',
  patronage: 'Patronage (inv)',
  bayanihan: 'Bayanihan',
  discernment: 'Discernment',
  scrutiny: 'Scrutiny',
  participation: 'Participation'
};

const ALL_PRIORITIES: CitizenPriority[] = [
  'Livelihood',
  'Health',
  'Peace',
  'Environment',
  'Education',
  'Infrastructure'
];

export const NationPanel: React.FC<NationPanelProps> = ({
  state,
  events,
  pendingCount,
  onBack,
  onRefresh
}) => {
  const [subTab, setSubTab] = useState<'lipunan' | 'mamamayan' | 'feed'>('lipunan');
  const [zoneFilter, setZoneFilter] = useState<NationZone | 'ALL'>('ALL');
  const [archetypeFilter, setArchetypeFilter] = useState<string>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<CitizenPriority | 'ALL'>('ALL');

  const filteredCitizens = useMemo(() => {
    return state.citizens.filter((c) => {
      if (zoneFilter !== 'ALL' && c.zone !== zoneFilter) return false;
      if (archetypeFilter !== 'ALL' && c.archetype !== archetypeFilter) return false;
      if (priorityFilter !== 'ALL' && c.priority !== priorityFilter) return false;
      return true;
    });
  }, [state.citizens, zoneFilter, archetypeFilter, priorityFilter]);

  const attrAverages = useMemo(() => {
    const src = filteredCitizens.length > 0 ? filteredCitizens : state.citizens;
    const n = Math.max(1, src.length);
    return DYNAMIC_ATTR_KEYS.map((k) => ({
      key: k,
      label: ATTR_LABELS[k],
      avg: Math.round(src.reduce((sum, c) => sum + c[k], 0) / n)
    }));
  }, [filteredCitizens, state.citizens]);

  const statColor = (v: number) =>
    v >= 70 ? 'var(--success)' : v >= 15 ? '#f59e0b' : 'var(--danger)';

  const activeEvents = events.filter((e) => e.is_active);

  return (
    <div>
      {/* Header & Back */}
      <div className="row-between" style={{ marginBottom: 10 }}>
        <button className="btn" onClick={onBack} style={{ width: 'auto', padding: '6px 12px' }}>
          <ArrowLeft size={16}/> Back to Home
        </button>
        <button className="btn" onClick={onRefresh} style={{ width: 'auto', padding: '6px 12px' }}>
          <RefreshCw size={14}/> Sync Nation
        </button>
      </div>

      {/* Nation Score Hero */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="row-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Globe color="#38bdf8" size={20}/>
            <strong>My Nation (1,000 Citizens)</strong>
          </div>
          {pendingCount > 0 && (
            <span className="badge" style={{ color: '#f59e0b' }}>
              {pendingCount} AI Pending
            </span>
          )}
        </div>

        <div style={{ fontSize: 28, fontWeight: 800, margin: '8px 0 4px' }}>
          {state.nation_score.toFixed(1)}{' '}
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted)' }}>
            / 2,000 Nation Score
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            height: 10,
            borderRadius: 999,
            overflow: 'hidden',
            background: 'var(--card-alt)',
            marginBottom: 8
          }}
        >
          <div
            style={{
              width: `${(state.lipunan_index / 2000) * 100}%`,
              background: '#38bdf8'
            }}
          />
          <div
            style={{
              width: `${(state.mamamayan_index / 2000) * 100}%`,
              background: '#34d399'
            }}
          />
        </div>

        <div className="row-between" style={{ fontSize: 12, color: 'var(--muted)' }}>
          <span style={{ color: '#38bdf8', fontWeight: 600 }}>
            LIPUNAN: {state.lipunan_index.toFixed(1)} / 1,000
          </span>
          <span style={{ color: '#34d399', fontWeight: 600 }}>
            MAMAMAYAN: {state.mamamayan_index.toFixed(1)} / 1,000
          </span>
        </div>
      </div>

      {/* 3 Leadership Stats & Multipliers */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--muted)' }}>
          LEADERSHIP STATS & LIVE MULTIPLIERS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { key: 'integrity', label: 'Integrity', val: state.stats.integrity, Icon: Shield },
            { key: 'malasakit', label: 'Malasakit', val: state.stats.malasakit, Icon: Heart },
            { key: 'foresight', label: 'Foresight', val: state.stats.foresight, Icon: Eye }
          ].map(({ key, label, val, Icon }) => {
            const mult = getStatMultiplier(val);
            return (
              <div
                key={key}
                style={{
                  background: 'var(--card-alt)',
                  padding: 10,
                  borderRadius: 10,
                  textAlign: 'center',
                  border: `1px solid ${mult === 1.5 ? 'var(--success)' : 'var(--border)'}`
                }}
              >
                <Icon color={statColor(val)} size={16}/>
                <div style={{ fontSize: 11, fontWeight: 700, marginTop: 4 }}>{label}</div>
                <div style={{ fontSize: 16, fontWeight: 800 }}>{Math.round(val)}</div>
                <span
                  className="badge"
                  style={{ fontSize: 10, color: statColor(val), marginTop: 2 }}
                >
                  {getMultiplierLabel(val)} mult
                </span>
                <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 3 }}>
                  {getNextMultiplierHint(val)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active National Event Banner */}
      {activeEvents.length > 0 && (
        <div
          className="card"
          style={{
            marginBottom: 12,
            borderColor: '#f59e0b',
            borderWidth: 1,
            borderStyle: 'solid'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#f59e0b', fontSize: 12, fontWeight: 700 }}>
            <AlertTriangle size={14}/> ACTIVE NATIONAL EVENT
          </div>
          <div style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>
            {activeEvents[0].title}
          </div>
          <p style={{ fontSize: 12, color: 'var(--muted)', margin: '4px 0 0' }}>
            {activeEvents[0].description}
          </p>
          <div style={{ fontSize: 11, color: '#38bdf8', marginTop: 6 }}>
            Zone: {activeEvents[0].affected_zone || 'Nationwide'} • {activeEvents[0].category}
          </div>
        </div>
      )}

      {/* Internal Sub-Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        <button
          className={`btn ${subTab === 'lipunan' ? 'btn-primary' : ''}`}
          style={{ flex: 1, fontSize: 12, padding: '8px 6px' }}
          onClick={() => setSubTab('lipunan')}
        >
          <Globe size={14}/> LIPUNAN (10)
        </button>
        <button
          className={`btn ${subTab === 'mamamayan' ? 'btn-primary' : ''}`}
          style={{ flex: 1, fontSize: 12, padding: '8px 6px' }}
          onClick={() => setSubTab('mamamayan')}
        >
          <Users size={14}/> Citizens (100)
        </button>
        <button
          className={`btn ${subTab === 'feed' ? 'btn-primary' : ''}`}
          style={{ flex: 1, fontSize: 12, padding: '8px 6px' }}
          onClick={() => setSubTab('feed')}
        >
          <MessageSquare size={14}/> Feed
        </button>
      </div>

      {/* SUB-TAB 1: 10 LIPUNAN METRICS */}
      {subTab === 'lipunan' && (
        <div className="card">
          {LIPUNAN_META.map((m) => {
            const val = state.lipunan[m.key];
            const isCrisis = val < 15;
            const isMilestone = val >= 70;
            return (
              <div
                key={m.key}
                style={{
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border)'
                }}
              >
                <div className="row-between">
                  <div style={{ fontSize: 13, fontWeight: 700 }}>
                    {m.label}{' '}
                    {m.isNationAddition && (
                      <span style={{ fontSize: 10, color: '#38bdf8' }}>(Nation)</span>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {isCrisis && (
                      <span className="badge" style={{ color: 'var(--danger)', fontSize: 10 }}>
                        Crisis
                      </span>
                    )}
                    {isMilestone && (
                      <span className="badge" style={{ color: 'var(--success)', fontSize: 10 }}>
                        <CheckCircle2 size={10}/> 70+
                      </span>
                    )}
                    <strong style={{ fontSize: 13 }}>{val.toFixed(1)}</strong>
                  </div>
                </div>
                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    background: 'var(--card-alt)',
                    overflow: 'hidden',
                    margin: '6px 0'
                  }}
                >
                  <div
                    style={{
                      width: `${val}%`,
                      height: '100%',
                      background: statColor(val)
                    }}
                  />
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                  {isCrisis ? m.crisisText : isMilestone ? m.milestoneText : m.scope}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-TAB 2: 100 MAMAMAYAN (1,000 CITIZENS) */}
      {subTab === 'mamamayan' && (
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
            <Filter size={13}/> Showing {filteredCitizens.length} profiles ({filteredCitizens.length * 10} residents)
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value as NationZone | 'ALL')}
              style={{ padding: 6, borderRadius: 8, background: 'var(--card-alt)', color: 'inherit', border: '1px solid var(--border)' }}
            >
              <option value="ALL">All Zones</option>
              {ALL_ZONES.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as CitizenPriority | 'ALL')}
              style={{ padding: 6, borderRadius: 8, background: 'var(--card-alt)', color: 'inherit', border: '1px solid var(--border)' }}
            >
              <option value="ALL">All Priorities</option>
              {ALL_PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select
              value={archetypeFilter}
              onChange={(e) => setArchetypeFilter(e.target.value)}
              style={{ gridColumn: '1 / -1', padding: 6, borderRadius: 8, background: 'var(--card-alt)', color: 'inherit', border: '1px solid var(--border)' }}
            >
              <option value="ALL">All 20 Archetypes</option>
              {ARCHETYPE_TEMPLATES.map((t) => (
                <option key={t.archetype} value={t.archetype}>{t.archetype}</option>
              ))}
            </select>
          </div>

          {/* 12 Dynamic Attribute Averages */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
            {attrAverages.map((a) => (
              <div
                key={a.key}
                style={{
                  background: 'var(--card-alt)',
                  padding: 6,
                  borderRadius: 8,
                  textAlign: 'center',
                  fontSize: 11
                }}
              >
                <div style={{ color: 'var(--muted)' }}>{a.label}</div>
                <strong style={{ fontSize: 14 }}>{a.avg}</strong>
              </div>
            ))}
          </div>

          {/* Citizen Cards List */}
          <div style={{ maxHeight: 340, overflowY: 'auto' }}>
            {filteredCitizens.map((c) => {
              const score = computeCitizenScore(c);
              return (
                <div
                  key={c.id}
                  style={{
                    background: 'var(--card-alt)',
                    padding: 10,
                    borderRadius: 10,
                    marginBottom: 8,
                    fontSize: 12
                  }}
                >
                  <div className="row-between">
                    <strong>{c.archetype}</strong>
                    <span className="badge" style={{ color: statColor(score) }}>
                      Score: {score.toFixed(1)}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', margin: '3px 0' }}>
                    {c.zone} • {c.livelihood} • {c.ideology} • Priority: {c.priority}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                    {c.kinship} • Remit: {c.remittances} • Persuadable: {c.persuadability}
                  </div>
                  <div style={{ fontSize: 11, marginTop: 4 }}>
                    Trust {c.trust} | Discern {c.discernment} | Scrutiny {c.scrutiny} | Patronage {c.patronage}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BOSES NG BAYAN FEED & MENTOR */}
      {subTab === 'feed' && (
        <div>
          <div className="card" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#a78bfa', fontSize: 12, fontWeight: 700 }}>
              <Sparkles size={14}/> LATEST AI MENTOR FEEDBACK
            </div>
            <p style={{ fontSize: 13, margin: '6px 0 0', lineHeight: 1.45 }}>
              {state.last_mentor_feedback}
            </p>
          </div>

          <div className="card">
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>
              BOSES NG BAYAN (CITIZEN REACTIONS)
            </div>
            {state.feed.map((q) => (
              <div
                key={q.id}
                style={{
                  background: 'var(--card-alt)',
                  padding: 10,
                  borderRadius: 10,
                  marginBottom: 8
                }}
              >
                <div className="row-between" style={{ fontSize: 11, color: 'var(--muted)' }}>
                  <strong style={{ color: '#38bdf8' }}>
                    {q.archetype} ({q.zone})
                  </strong>
                  <span>{q.source_title}</span>
                </div>
                <p style={{ fontSize: 12, margin: '6px 0 0', fontStyle: 'italic' }}>
                  "{q.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};