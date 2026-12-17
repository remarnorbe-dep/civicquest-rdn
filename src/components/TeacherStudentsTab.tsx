import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  PlusCircle,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Users
} from 'lucide-react';
import { getMultiplierLabel, getStatMultiplier } from '../lib/nationEngine';
import {
  teacherCreateXpAdjustment,
  teacherFetchStudentProfiles,
  teacherResetStudentPin
} from '../lib/syncEngine';
import type { TeacherStudentProfile } from '../types';

type SortMode = 'nation' | 'xp' | 'name' | 'recent' | 'lowest';

interface TeacherStudentsTabProps {
  onRosterUpdated?: () => void;
}

const fmtDate = (iso?: string | null): string => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

const fmtDateTime = (iso?: string | null): string => {
  if (!iso) return 'Never';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Never';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
};

const csvCell = (val: unknown): string => {
  if (typeof val === 'number') return `"${val}"`;
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

const statusColor = (status: string): string => {
  if (status === 'approved' || status === 'reviewed') return 'var(--success)';
  if (status === 'rejected') return 'var(--danger)';
  return '#f59e0b';
};

export const TeacherStudentsTab: React.FC<TeacherStudentsTabProps> = ({
  onRosterUpdated
}) => {
  const [students, setStudents] = useState<TeacherStudentProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [noticeMsg, setNoticeMsg] = useState('');

  // Controls
  const [search, setSearch] = useState('');
  const [sectionFilter, setSectionFilter] = useState('ALL');
  const [guildFilter, setGuildFilter] = useState('ALL');
  const [sortMode, setSortMode] = useState<SortMode>('nation');
  const [showAllPins, setShowAllPins] = useState(false);

  // Per-student UI state
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [revealedPins, setRevealedPins] = useState<Record<string, boolean>>({});
  const [pinDrafts, setPinDrafts] = useState<Record<string, string>>({});
  const [xpDeltaDrafts, setXpDeltaDrafts] = useState<Record<string, string>>({});
  const [xpReasonDrafts, setXpReasonDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    const res = await teacherFetchStudentProfiles();
    if (!res.ok) {
      setErrorMsg(res.error || 'Failed to load student profiles.');
    } else {
      setStudents(res.rows);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadProfiles();
  }, [loadProfiles]);

  const sections = useMemo(() => {
    const set = new Set(students.map((s) => s.section));
    return Array.from(set).sort();
  }, [students]);

  const guilds = useMemo(() => {
    const set = new Set(students.map((s) => s.guild));
    return Array.from(set).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = students.filter((s) => {
      if (sectionFilter !== 'ALL' && s.section !== sectionFilter) return false;
      if (guildFilter !== 'ALL' && s.guild !== guildFilter) return false;
      if (q) {
        const hit =
          s.full_name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.student_code.toLowerCase().includes(q) ||
          s.section.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'xp') return b.xp - a.xp;
      if (sortMode === 'name') return a.full_name.localeCompare(b.full_name);
      if (sortMode === 'recent') {
        return (
          new Date(b.updated_at || 0).getTime() -
          new Date(a.updated_at || 0).getTime()
        );
      }
      if (sortMode === 'lowest') {
        return (
          Number(a.nation_score) - Number(b.nation_score) || a.xp - b.xp
        );
      }
      return Number(b.nation_score) - Number(a.nation_score) || b.xp - a.xp;
    });
  }, [students, search, sectionFilter, guildFilter, sortMode]);

  const classStats = useMemo(() => {
    const n = filteredStudents.length;
    if (n === 0) {
      return { total: 0, avgXp: 0, avgNation: 0, pendingCount: 0 };
    }
    const avgXp = Math.round(
      filteredStudents.reduce((sum, s) => sum + Number(s.xp || 0), 0) / n
    );
    const avgNation =
      filteredStudents.reduce((sum, s) => sum + Number(s.nation_score || 0), 0) /
      n;
    const pendingCount = filteredStudents.reduce((sum, s) => {
      const pq = s.finished_quests.filter((q) => q.review_status !== 'reviewed').length;
      const ps = s.special_tasks.filter((t) => t.status === 'pending').length;
      return sum + pq + ps;
    }, 0);
    return { total: n, avgXp, avgNation, pendingCount };
  }, [filteredStudents]);

  const handleResetPin = async (st: TeacherStudentProfile) => {
    const nextPin = (pinDrafts[st.id] || '').trim();
    if (!/^\d{4}$/.test(nextPin)) {
      setNoticeMsg(`PIN for ${st.full_name} must be exactly 4 digits.`);
      return;
    }
    setBusyId(st.id);
    const ok = await teacherResetStudentPin(st.id, nextPin);
    setBusyId(null);
    if (ok) {
      setStudents((prev) =>
        prev.map((row) =>
          row.id === st.id ? { ...row, pin_code: nextPin } : row
        )
      );
      setRevealedPins((prev) => ({ ...prev, [st.id]: true }));
      setPinDrafts((prev) => ({ ...prev, [st.id]: '' }));
      setNoticeMsg(`Updated PIN for ${st.full_name} (${st.id}).`);
    } else {
      setNoticeMsg(`Could not reset PIN for ${st.full_name}. Check connection.`);
    }
  };

  const handleAdjustXp = async (st: TeacherStudentProfile) => {
    const rawDelta = Number(xpDeltaDrafts[st.id]);
    const reason =
      (xpReasonDrafts[st.id] || '').trim() || 'Teacher roster adjustment';
    if (!Number.isFinite(rawDelta) || Math.round(rawDelta) === 0) {
      setNoticeMsg('Enter a non-zero XP amount (e.g., 20 or -10).');
      return;
    }
    const delta = Math.round(rawDelta);
    setBusyId(st.id);
    await teacherCreateXpAdjustment({
      id: `adj-${st.id}-${Date.now()}`,
      student_id: st.id,
      student_name: st.full_name,
      xp_delta: delta,
      reason,
      is_seen: false
    });
    setBusyId(null);
    setXpDeltaDrafts((prev) => ({ ...prev, [st.id]: '' }));
    setXpReasonDrafts((prev) => ({ ...prev, [st.id]: '' }));
    setNoticeMsg(
      `Queued ${delta > 0 ? `+${delta}` : delta} XP for ${st.full_name}. Student receives it on next sync.`
    );
    await loadProfiles();
    onRosterUpdated?.();
  };

  const handleExportCsv = () => {
    const headers = [
      'Student ID',
      'Student Code',
      'Full Name',
      'Section',
      'Guild',
      'PIN',
      'XP',
      'Streak',
      'Integrity',
      'Malasakit',
      'Foresight',
      'LIPUNAN Index',
      'MAMAMAYAN Index',
      'Nation Score',
      'Quizzes Taken',
      'Quiz Avg (%)',
      'Quests Finished',
      'Special Tasks Approved',
      'Last Synced'
    ];

    const lines = [
      headers.map(csvCell).join(','),
      ...filteredStudents.map((s) => {
        const approvedSpecials = s.special_tasks.filter(
          (t) => t.status === 'approved'
        ).length;
        return [
          s.id,
          s.student_code,
          s.full_name,
          s.section,
          s.guild,
          s.pin_code,
          s.xp,
          s.streak,
          Math.round(Number(s.integrity || 0)),
          Math.round(Number(s.malasakit || 0)),
          Math.round(Number(s.foresight || 0)),
          Number(s.lipunan_index || 0).toFixed(1),
          Number(s.mamamayan_index || 0).toFixed(1),
          Number(s.nation_score || 0).toFixed(1),
          s.quiz_history.length,
          s.quiz_avg_pct === null ? '' : Number(s.quiz_avg_pct).toFixed(1),
          s.finished_quests.length,
          approvedSpecials,
          s.updated_at || ''
        ]
          .map(csvCell)
          .join(',');
      })
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `civicquest-students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Header Actions */}
      <div className="row-between" style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Users size={18} color="#38bdf8" />
          <strong style={{ fontSize: 15 }}>Student Profiles & Progress</strong>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className="btn"
            style={{ width: 'auto', padding: '6px 10px', fontSize: 11 }}
            onClick={() => setShowAllPins((v) => !v)}
            title="Show or mask all student PINs"
          >
            {showAllPins ? <EyeOff size={13} /> : <Eye size={13} />}{' '}
            {showAllPins ? 'Hide PINs' : 'Show PINs'}
          </button>
          <button
            className="btn"
            style={{ width: 'auto', padding: '6px 10px', fontSize: 11 }}
            onClick={handleExportCsv}
            disabled={filteredStudents.length === 0}
          >
            <Download size={13} /> CSV
          </button>
          <button
            className="btn"
            style={{ width: 'auto', padding: '6px 10px', fontSize: 11 }}
            onClick={() => void loadProfiles()}
          >
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 6,
          marginBottom: 10
        }}
      >
        {[
          { label: 'Students', value: classStats.total, color: '#38bdf8' },
          { label: 'Avg XP', value: classStats.avgXp, color: '#f59e0b' },
          {
            label: 'Avg Nation',
            value: classStats.avgNation.toFixed(0),
            color: '#34d399'
          },
          {
            label: 'Pending Rev.',
            value: classStats.pendingCount,
            color: classStats.pendingCount > 0 ? '#f59e0b' : 'var(--muted)'
          }
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: 'var(--card-alt)',
              padding: '8px 6px',
              borderRadius: 10,
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>
              {item.label}
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: item.color }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="card" style={{ marginBottom: 10, padding: 10 }}>
        <div style={{ position: 'relative', marginBottom: 8 }}>
          <Search
            size={14}
            color="var(--muted)"
            style={{ position: 'absolute', left: 10, top: 10 }}
          />
          <input
            placeholder="Search name, ID, code, or section..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 10px 8px 30px',
              borderRadius: 8,
              boxSizing: 'border-box'
            }}
          />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 6
          }}
        >
          <select
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
            style={{ padding: 6, borderRadius: 8, fontSize: 12 }}
          >
            <option value="ALL">All Sections</option>
            {sections.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
          <select
            value={guildFilter}
            onChange={(e) => setGuildFilter(e.target.value)}
            style={{ padding: 6, borderRadius: 8, fontSize: 12 }}
          >
            <option value="ALL">All Guilds</option>
            {guilds.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            style={{ padding: 6, borderRadius: 8, fontSize: 12 }}
          >
            <option value="nation">Sort: Nation</option>
            <option value="xp">Sort: XP</option>
            <option value="name">Sort: Name</option>
            <option value="recent">Sort: Active</option>
            <option value="lowest">Sort: Lowest</option>
          </select>
        </div>
      </div>

      {noticeMsg && (
        <div
          style={{
            background: 'var(--card-alt)',
            border: '1px solid #38bdf8',
            padding: '8px 10px',
            borderRadius: 8,
            fontSize: 12,
            marginBottom: 10
          }}
        >
          {noticeMsg}
        </div>
      )}

      {errorMsg && (
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.14)',
            border: '1px solid var(--danger)',
            color: '#fca5a5',
            padding: 10,
            borderRadius: 10,
            fontSize: 12,
            marginBottom: 10
          }}
        >
          {errorMsg}
        </div>
      )}

      {/* Student Cards */}
      {loading ? (
        <p style={{ fontSize: 13, color: 'var(--muted)', textAlign: 'center' }}>
          Loading student roster...
        </p>
      ) : filteredStudents.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--muted)', textAlign: 'center' }}>
          No matching student profiles found.
        </p>
      ) : (
        filteredStudents.map((st) => {
          const isOpen = expandedId === st.id;
          const pinVisible = showAllPins || Boolean(revealedPins[st.id]);
          const approvedSpecials = st.special_tasks.filter(
            (t) => t.status === 'approved'
          ).length;

          return (
            <div
              key={st.id}
              className="card"
              style={{
                marginBottom: 10,
                padding: 12,
                border: isOpen ? '1px solid #38bdf8' : undefined
              }}
            >
              {/* Compact Summary Header */}
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : st.id)}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  color: 'inherit',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <div className="row-between">
                  <div>
                    <strong style={{ fontSize: 14 }}>{st.full_name}</strong>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                      {st.id} • {st.section} • {st.guild}
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8
                    }}
                  >
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          color: '#38bdf8'
                        }}
                      >
                        {Number(st.nation_score || 0).toFixed(1)} NS
                      </div>
                      <div style={{ fontSize: 11, color: '#f59e0b' }}>
                        {st.xp} XP
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp size={16} color="var(--muted)" />
                    ) : (
                      <ChevronDown size={16} color="var(--muted)" />
                    )}
                  </div>
                </div>

                {/* Compact Chips */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 6,
                    marginTop: 8,
                    fontSize: 10.5
                  }}
                >
                  <span className="badge" style={{ color: '#f59e0b' }}>
                    PIN: {pinVisible ? st.pin_code || '—' : '••••'}
                  </span>
                  <span className="badge" style={{ color: '#34d399' }}>
                    Quizzes: {st.quiz_history.length}
                    {st.quiz_avg_pct !== null
                      ? ` (${Number(st.quiz_avg_pct).toFixed(0)}%)`
                      : ''}
                  </span>
                  <span className="badge" style={{ color: '#a78bfa' }}>
                    Quests: {st.finished_quests.length}
                  </span>
                  <span className="badge" style={{ color: '#38bdf8' }}>
                    Tasks: {approvedSpecials}/{st.special_tasks.length}
                  </span>
                </div>
              </button>

              {/* Expanded Profile & Progress Details */}
              {isOpen && (
                <div
                  style={{
                    marginTop: 12,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border)'
                  }}
                >
                  {/* Account Credentials & Activity */}
                  <div
                    style={{
                      background: 'var(--card-alt)',
                      padding: 10,
                      borderRadius: 10,
                      marginBottom: 10,
                      fontSize: 12
                    }}
                  >
                    <div
                      className="row-between"
                      style={{ marginBottom: 6 }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontWeight: 700,
                          color: 'var(--muted)',
                          fontSize: 11
                        }}
                      >
                        <KeyRound size={12} /> ACCOUNT & PIN
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 11,
                          color: 'var(--muted)'
                        }}
                      >
                        <Clock size={11} /> Synced {fmtDateTime(st.updated_at)}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 6,
                        marginBottom: 8
                      }}
                    >
                      <div>
                        <span style={{ color: 'var(--muted)' }}>ID: </span>
                        <strong>{st.id}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--muted)' }}>Code: </span>
                        <strong>{st.student_code}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--muted)' }}>Streak: </span>
                        <strong>{st.streak}d</strong>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6
                        }}
                      >
                        <span style={{ color: 'var(--muted)' }}>PIN:</span>
                        <strong>
                          {pinVisible ? st.pin_code || '—' : '••••'}
                        </strong>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedPins((p) => ({
                              ...p,
                              [st.id]: !p[st.id]
                            }))
                          }
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#38bdf8',
                            cursor: 'pointer',
                            padding: 2
                          }}
                          aria-label="Toggle PIN visibility"
                        >
                          {pinVisible ? (
                            <EyeOff size={13} />
                          ) : (
                            <Eye size={13} />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Inline Reset PIN */}
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input
                        placeholder="New 4-digit PIN"
                        maxLength={4}
                        value={pinDrafts[st.id] || ''}
                        onChange={(e) =>
                          setPinDrafts((p) => ({
                            ...p,
                            [st.id]: e.target.value.replace(/\D/g, '')
                          }))
                        }
                        style={{
                          flex: 1,
                          padding: '6px 8px',
                          borderRadius: 8,
                          fontSize: 12
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={busyId === st.id}
                        style={{
                          width: 'auto',
                          padding: '6px 12px',
                          fontSize: 12
                        }}
                        onClick={() => void handleResetPin(st)}
                      >
                        Reset PIN
                      </button>
                    </div>
                  </div>

                  {/* Nation Score & 3 Leadership Stats */}
                  <div
                    style={{
                      background: 'var(--card-alt)',
                      padding: 10,
                      borderRadius: 10,
                      marginBottom: 10
                    }}
                  >
                    <div
                      className="row-between"
                      style={{ fontSize: 11, marginBottom: 6 }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontWeight: 700,
                          color: 'var(--muted)'
                        }}
                      >
                        <Shield size={12} /> NATION & LEADERSHIP STATS
                      </span>
                      <strong style={{ color: '#38bdf8' }}>
                        {Number(st.nation_score || 0).toFixed(1)} / 2,000
                      </strong>
                    </div>

                    <div
                      className="row-between"
                      style={{
                        fontSize: 11,
                        color: 'var(--muted)',
                        marginBottom: 8
                      }}
                    >
                      <span>
                        LIPUNAN:{' '}
                        <strong style={{ color: '#38bdf8' }}>
                          {Number(st.lipunan_index || 0).toFixed(1)}
                        </strong>
                      </span>
                      <span>
                        MAMAMAYAN:{' '}
                        <strong style={{ color: '#34d399' }}>
                          {Number(st.mamamayan_index || 0).toFixed(1)}
                        </strong>
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: 6
                      }}
                    >
                      {[
                        { label: 'Integrity', val: Number(st.integrity || 0) },
                        { label: 'Malasakit', val: Number(st.malasakit || 0) },
                        { label: 'Foresight', val: Number(st.foresight || 0) }
                      ].map((stat) => {
                        const mult = getStatMultiplier(stat.val);
                        const color =
                          mult >= 1.7
                            ? 'var(--success)'
                            : mult >= 1.3
                            ? '#38bdf8'
                            : 'var(--muted)';
                        return (
                          <div
                            key={stat.label}
                            style={{
                              background: 'rgba(15, 23, 42, 0.45)',
                              padding: 6,
                              borderRadius: 8,
                              textAlign: 'center',
                              fontSize: 11
                            }}
                          >
                            <div style={{ color: 'var(--muted)' }}>
                              {stat.label}
                            </div>
                            <div style={{ fontWeight: 800 }}>
                              {Math.round(stat.val)}{' '}
                              <span style={{ color, fontSize: 10 }}>
                                ({getMultiplierLabel(stat.val)})
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quiz Scores */}
                  <div style={{ marginBottom: 10 }}>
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
                      <Award size={12} /> QUIZ SCORES ({st.quiz_history.length})
                    </div>
                    {st.quiz_history.length === 0 ? (
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        No quizzes taken yet.
                      </div>
                    ) : (
                      st.quiz_history.map((q) => {
                        const pct =
                          q.total_questions > 0
                            ? Math.round((q.score / q.total_questions) * 100)
                            : null;
                        return (
                          <div
                            key={`${st.id}-${q.reference_id}`}
                            className="row-between"
                            style={{
                              background: 'var(--card-alt)',
                              padding: '7px 10px',
                              borderRadius: 8,
                              marginBottom: 4,
                              fontSize: 12
                            }}
                          >
                            <div>
                              <strong>{q.title}</strong>
                              <div
                                style={{ fontSize: 10, color: 'var(--muted)' }}
                              >
                                {fmtDate(q.created_at)} • +{q.xp_earned} XP
                              </div>
                            </div>
                            <span
                              className="badge"
                              style={{
                                fontWeight: 700,
                                color:
                                  pct === null
                                    ? '#38bdf8'
                                    : pct >= 80
                                    ? 'var(--success)'
                                    : pct >= 50
                                    ? '#f59e0b'
                                    : 'var(--danger)'
                              }}
                            >
                              {q.total_questions > 0
                                ? `${q.score}/${q.total_questions} (${pct}%)`
                                : `${q.score} pts`}
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Finished Quests */}
                  <div style={{ marginBottom: 10 }}>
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
                      <BookOpen size={12} /> FINISHED QUESTS (
                      {st.finished_quests.length})
                    </div>
                    {st.finished_quests.length === 0 ? (
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        No quests submitted yet.
                      </div>
                    ) : (
                      st.finished_quests.map((quest) => (
                        <div
                          key={quest.id}
                          style={{
                            background: 'var(--card-alt)',
                            padding: '7px 10px',
                            borderRadius: 8,
                            marginBottom: 4,
                            fontSize: 12
                          }}
                        >
                          <div className="row-between">
                            <strong>{quest.title}</strong>
                            <span
                              className="badge"
                              style={{
                                fontSize: 10,
                                color: statusColor(quest.review_status)
                              }}
                            >
                              {quest.review_status}
                            </span>
                          </div>
                          <div style={{ fontSize: 10, color: 'var(--muted)' }}>
                            {fmtDate(quest.created_at)} • +{quest.xp_earned} XP
                            {quest.bonus_xp > 0
                              ? ` (+${quest.bonus_xp} bonus)`
                              : ''}
                          </div>
                          {quest.teacher_feedback && (
                            <div
                              style={{
                                fontSize: 11,
                                color: '#cbd5e1',
                                marginTop: 3
                              }}
                            >
                              Feedback: {quest.teacher_feedback}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Special Tasks */}
                  <div style={{ marginBottom: 10 }}>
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
                      <CheckCircle2 size={12} /> SPECIAL TASKS (
                      {st.special_tasks.length})
                    </div>
                    {st.special_tasks.length === 0 ? (
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        No special task submissions yet.
                      </div>
                    ) : (
                      st.special_tasks.map((task) => (
                        <div
                          key={task.id}
                          className="row-between"
                          style={{
                            background: 'var(--card-alt)',
                            padding: '7px 10px',
                            borderRadius: 8,
                            marginBottom: 4,
                            fontSize: 12
                          }}
                        >
                          <div>
                            <strong>{task.title}</strong>
                            <div
                              style={{ fontSize: 10, color: 'var(--muted)' }}
                            >
                              {fmtDate(task.created_at)} • +{task.xp_reward} XP
                            </div>
                          </div>
                          <span
                            className="badge"
                            style={{
                              fontSize: 10,
                              color: statusColor(task.status)
                            }}
                          >
                            {task.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  {/* XP Adjustment History + Quick Adjust */}
                  <div
                    style={{
                      background: 'var(--card-alt)',
                      padding: 10,
                      borderRadius: 10
                    }}
                  >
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
                      <Sparkles size={12} /> XP BONUSES / PENALTIES
                    </div>

                    {st.xp_adjustments.slice(0, 5).map((adj) => (
                      <div
                        key={adj.id}
                        className="row-between"
                        style={{ fontSize: 11, marginBottom: 4 }}
                      >
                        <span style={{ color: '#cbd5e1' }}>
                          {adj.reason || 'Adjustment'}{' '}
                          <span style={{ color: 'var(--muted)' }}>
                            ({fmtDate(adj.created_at)})
                          </span>
                        </span>
                        <strong
                          style={{
                            color:
                              adj.xp_delta >= 0
                                ? 'var(--success)'
                                : 'var(--danger)'
                          }}
                        >
                          {adj.xp_delta >= 0
                            ? `+${adj.xp_delta}`
                            : adj.xp_delta}{' '}
                          XP
                        </strong>
                      </div>
                    ))}

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '84px 1fr auto',
                        gap: 6,
                        marginTop: 8
                      }}
                    >
                      <input
                        type="number"
                        placeholder="+/- XP"
                        value={xpDeltaDrafts[st.id] || ''}
                        onChange={(e) =>
                          setXpDeltaDrafts((p) => ({
                            ...p,
                            [st.id]: e.target.value
                          }))
                        }
                        style={{
                          padding: '6px 8px',
                          borderRadius: 8,
                          fontSize: 12
                        }}
                      />
                      <input
                        placeholder="Reason (e.g., Recitation)"
                        value={xpReasonDrafts[st.id] || ''}
                        onChange={(e) =>
                          setXpReasonDrafts((p) => ({
                            ...p,
                            [st.id]: e.target.value
                          }))
                        }
                        style={{
                          padding: '6px 8px',
                          borderRadius: 8,
                          fontSize: 12
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={busyId === st.id}
                        style={{
                          width: 'auto',
                          padding: '6px 10px',
                          fontSize: 12,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4
                        }}
                        onClick={() => void handleAdjustXp(st)}
                      >
                        <PlusCircle size={13} /> Send
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};