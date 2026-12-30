import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  KeyRound,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import type { ClassroomInfo } from '../types';
import {
  computeClassroomAccess,
  redeemAccessCode,
  refreshClassroomAccess
} from '../lib/syncEngine';

interface LockModalProps {
  classroom: ClassroomInfo;
  isTeacher: boolean;
  onClassroomUpdated: (updated: ClassroomInfo) => void;
  onSwitchAccount: () => void;
}

export function ClassroomLockModal({
  classroom,
  isTeacher,
  onClassroomUpdated,
  onSwitchAccount
}: LockModalProps) {
  const [codeInput, setCodeInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) {
      setFeedback({ type: 'err', text: 'Paste your unlock code first.' });
      return;
    }
    setBusy(true);
    setFeedback(null);
    const res = await redeemAccessCode(classroom.id, codeInput);
    setBusy(false);
    if (!res.ok || !res.classroom) {
      setFeedback({ type: 'err', text: res.error || 'Could not activate unlock code.' });
      return;
    }
    setFeedback({
      type: 'ok',
      text: res.message || 'Term access activated! Unlocking...'
    });
    setCodeInput('');
    onClassroomUpdated(res.classroom);
  };

  const handleRetry = async () => {
    setBusy(true);
    setFeedback(null);
    const res = await refreshClassroomAccess(classroom.id);
    setBusy(false);
    if (res.ok && res.classroom) {
      onClassroomUpdated(res.classroom);
      if (res.classroom.is_locked) {
        setFeedback({ type: 'err', text: 'This class code is still paused. Ask your teacher to renew access.' });
      }
    } else {
      setFeedback({ type: 'err', text: res.error || 'Could not reach server. Check your internet connection.' });
    }
  };

  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 2000, background: 'rgba(2, 6, 23, 0.96)' }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal-card"
        style={{
          maxWidth: 420,
          textAlign: 'left',
          borderColor: isTeacher ? '#f59e0b' : '#38bdf8',
          padding: 20
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 12
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: isTeacher
                ? 'rgba(245, 158, 11, 0.16)'
                : 'rgba(56, 189, 248, 0.14)',
              border: `1px solid ${isTeacher ? '#f59e0b' : '#38bdf8'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Lock size={22} color={isTeacher ? '#f59e0b' : '#38bdf8'} />
          </div>
          <div>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 0.6,
                color: isTeacher ? '#fbbf24' : '#38bdf8'
              }}
            >
              {classroom.class_code} • {isTeacher ? 'Term Renewal Required' : 'Class Paused'}
            </div>
            <h2 style={{ margin: '2px 0 0', fontSize: 18, lineHeight: 1.25 }}>
              {isTeacher ? 'Trial Ended — Activate Term Access' : 'Class Access Paused'}
            </h2>
          </div>
        </div>

        {isTeacher ? (
          <>
            <p style={{ fontSize: 13, lineHeight: 1.55, color: '#cbd5e1', margin: '0 0 12px' }}>
              Your 7-day free trial for <strong>{classroom.class_name}</strong> has ended.
              Activate <strong>1 full term</strong> for <strong>₱199</strong> (one-time per class code, no auto-debit).
            </p>

            <div
              style={{
                background: 'var(--card-alt)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: 12,
                fontSize: 12,
                lineHeight: 1.55,
                marginBottom: 14
              }}
            >
              <div style={{ fontWeight: 700, color: '#38bdf8', marginBottom: 4 }}>
                How to Unlock:
              </div>
              <ol style={{ margin: 0, paddingLeft: 18, color: '#e2e8f0' }}>
                <li>Send <strong>₱199</strong> via GCash / Maya to Sir Remar.</li>
                <li>Share your Class Code (<strong>{classroom.class_code}</strong>) &amp; reference number to receive your one-time unlock code.</li>
                <li>Paste the code below to reopen the class immediately.</li>
              </ol>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, color: '#34d399', fontSize: 11.5 }}>
                <ShieldCheck size={14} /> All students, scores, XP, and lessons are safely saved.
              </div>
            </div>

            <form onSubmit={handleRedeem}>
              <label style={{ fontSize: 11.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                Unlock Code
              </label>
              <input
                className="input"
                placeholder="e.g., CQ-8F3K-92M1"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                style={{ fontFamily: 'monospace', letterSpacing: 1, marginBottom: 8 }}
                autoCapitalize="characters"
                autoCorrect="off"
              />
              {feedback && (
                <div
                  style={{
                    fontSize: 12,
                    color: feedback.type === 'ok' ? '#34d399' : '#f87171',
                    marginBottom: 8
                  }}
                >
                  {feedback.text}
                </div>
              )}
              <button type="submit" className="btn btn-accent" disabled={busy} style={{ marginBottom: 8 }}>
                <KeyRound size={15} /> {busy ? 'Activating...' : 'Activate Class (₱199 Term)'}
              </button>
            </form>
          </>
        ) : (
          <>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#cbd5e1', margin: '0 0 12px' }}>
              Access to <strong>{classroom.class_name}</strong> ({classroom.class_code}) is temporarily paused.
              Please let your teacher ({classroom.teacher_name || 'your teacher'}) know so they can reactivate the class.
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--card-alt)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '9px 11px',
                fontSize: 12,
                color: '#34d399',
                marginBottom: 14
              }}
            >
              <ShieldCheck size={16} style={{ flexShrink: 0 }} /> Your account, XP, quiz scores, and quests are safe and will return once renewed.
            </div>
            {feedback && (
              <div
                style={{
                  fontSize: 12,
                  color: feedback.type === 'ok' ? '#34d399' : '#f87171',
                  marginBottom: 8
                }}
              >
                {feedback.text}
              </div>
            )}
            <button
              type="button"
              className="btn btn-primary"
              disabled={busy}
              onClick={() => void handleRetry()}
              style={{ marginBottom: 8 }}
            >
              <RefreshCw size={15} /> {busy ? 'Checking...' : 'Check Again'}
            </button>
          </>
        )}

        <button
          type="button"
          className="btn btn-ghost"
          onClick={onSwitchAccount}
        >
          <LogOut size={14} /> Switch Class Code / Log Out
        </button>
      </div>
    </div>
  );
}

interface BannerProps {
  classroom: ClassroomInfo;
  onClassroomUpdated: (updated: ClassroomInfo) => void;
}

export function TrialStatusBanner({ classroom, onClassroomUpdated }: BannerProps) {
  const [open, setOpen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const access = computeClassroomAccess(classroom);
  if (access.access_status === 'lifetime') return null;

  const expiresDate = access.access_expires_at ? new Date(access.access_expires_at) : null;
  const daysLeft = expiresDate
    ? Math.max(0, Math.ceil((expiresDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : null;
  const dateLabel = expiresDate
    ? expiresDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  const isTrial = access.access_status === 'trial';
  const isUrgent = isTrial && daysLeft !== null && daysLeft <= 2;

  const accent = isTrial
    ? isUrgent
      ? '#f87171'
      : '#fbbf24'
    : '#34d399';

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    setBusy(true);
    setMsg(null);
    const res = await redeemAccessCode(classroom.id, codeInput);
    setBusy(false);
    if (!res.ok || !res.classroom) {
      setMsg({ type: 'err', text: res.error || 'Invalid code.' });
      return;
    }
    setMsg({ type: 'ok', text: res.message || 'Activated!' });
    setCodeInput('');
    setOpen(false);
    onClassroomUpdated(res.classroom);
  };

  return (
    <div
      style={{
        background: 'var(--card-alt)',
        border: `1px solid ${accent}55`,
        borderRadius: 10,
        padding: '8px 10px',
        marginBottom: 10,
        fontSize: 12
      }}
    >
      <div className="row-between" style={{ gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: accent, fontWeight: 700 }}>
          {isTrial ? <Clock size={14} /> : <CheckCircle2 size={14} />}
          <span>
            {isTrial
              ? `Free Trial: ${daysLeft ?? '?'} day${daysLeft === 1 ? '' : 's'} left • ₱199/term`
              : `Term Active until ${dateLabel}`}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ width: 'auto', padding: '4px 9px', fontSize: 11, color: '#38bdf8' }}
          onClick={() => setOpen((v) => !v)}
        >
          <KeyRound size={12} /> {isTrial ? 'Activate' : 'Extend'}
        </button>
      </div>

      {open && (
        <form onSubmit={handleActivate} style={{ marginTop: 8, display: 'flex', gap: 6 }}>
          <input
            className="input"
            placeholder="Paste unlock code (CQ-XXXX-XXXX)"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            style={{ marginBottom: 0, flex: 1, fontSize: 12, fontFamily: 'monospace' }}
            autoCapitalize="characters"
          />
          <button
            type="submit"
            className="btn btn-accent"
            disabled={busy}
            style={{ width: 'auto', padding: '6px 12px', fontSize: 12 }}
          >
            {busy ? '...' : 'Unlock'}
          </button>
        </form>
      )}

      {msg && (
        <div style={{ fontSize: 11.5, color: msg.type === 'ok' ? '#34d399' : '#f87171', marginTop: 5 }}>
          {msg.text}
        </div>
      )}
    </div>
  );
}
