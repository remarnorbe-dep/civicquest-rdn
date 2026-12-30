import React from 'react';
import {
  AlertTriangle,
  Bell,
  Megaphone,
  PartyPopper,
  Sparkles,
  X
} from 'lucide-react';
import type { AnnouncementCategory, TeacherAnnouncement } from '../types';

interface Props {
  announcement: TeacherAnnouncement;
  teacherName?: string;
  isPreview?: boolean;
  onDismiss: () => void;
  onNavigate?: (tab: 'home' | 'lessons' | 'quiz' | 'quests' | 'hub') => void;
}

const CATEGORY_META: Record<
  AnnouncementCategory,
  {
    label: string;
    color: string;
    bg: string;
    icon: React.ReactNode;
  }
> = {
  announcement: {
    label: 'Teacher Announcement',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    icon: <Megaphone size={22} color="#38bdf8" />
  },
  update: {
    label: 'App Update',
    color: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.14)',
    icon: <Sparkles size={22} color="#a78bfa" />
  },
  reminder: {
    label: 'Reminder',
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.14)',
    icon: <Bell size={22} color="#fbbf24" />
  },
  urgent: {
    label: 'Urgent Notice',
    color: '#f87171',
    bg: 'rgba(248, 113, 113, 0.16)',
    icon: <AlertTriangle size={22} color="#f87171" />
  },
  celebration: {
    label: 'Class Highlight',
    color: '#34d399',
    bg: 'rgba(52, 211, 153, 0.14)',
    icon: <PartyPopper size={22} color="#34d399" />
  }
};

export function TeacherAnnouncementModal({
  announcement,
  teacherName,
  isPreview = false,
  onDismiss,
  onNavigate
}: Props) {
  const meta =
    CATEGORY_META[announcement.category] || CATEGORY_META.announcement;
  const hasAction = Boolean(
    announcement.action_tab && announcement.action_tab.trim() !== ''
  );

  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 1300 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-announcement-title"
    >
      <div
        className="modal-card"
        style={{
          borderColor: meta.color,
          textAlign: 'left',
          position: 'relative',
          padding: 18
        }}
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close announcement"
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: 'rgba(148, 163, 184, 0.14)',
            border: '1px solid var(--border)',
            borderRadius: 999,
            width: 30,
            height: 30,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text)',
            cursor: 'pointer'
          }}
        >
          <X size={15} />
        </button>

        {isPreview && (
          <div
            className="badge"
            style={{
              display: 'inline-block',
              color: '#fbbf24',
              marginBottom: 8
            }}
          >
            PREVIEW MODE
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 10,
            paddingRight: 30
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: meta.bg,
              border: `1px solid ${meta.color}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {meta.icon}
          </div>
          <div>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 800,
                color: meta.color,
                textTransform: 'uppercase',
                letterSpacing: 0.6
              }}
            >
              {meta.label}
            </div>
            <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>
              From {teacherName?.trim() || 'Your Teacher'} •{' '}
              {new Date(announcement.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>

        <h2
          id="teacher-announcement-title"
          style={{ margin: '0 0 10px', fontSize: 19, lineHeight: 1.3 }}
        >
          {announcement.title}
        </h2>

        <div
          style={{
            fontSize: 13.5,
            lineHeight: 1.6,
            whiteSpace: 'pre-line',
            color: 'var(--text)',
            background: 'var(--card-alt)',
            padding: 12,
            borderRadius: 12,
            border: '1px solid var(--border)',
            marginBottom: 14,
            maxHeight: '45vh',
            overflowY: 'auto'
          }}
        >
          {announcement.message}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: hasAction ? '1fr 1fr' : '1fr',
            gap: 8
          }}
        >
          {hasAction && announcement.action_tab && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onDismiss();
                if (onNavigate && announcement.action_tab) {
                  onNavigate(announcement.action_tab);
                }
              }}
            >
              {announcement.action_label?.trim() ||
                `Open ${
                  announcement.action_tab.charAt(0).toUpperCase() +
                  announcement.action_tab.slice(1)
                }`}
            </button>
          )}
          <button
            type="button"
            className="btn btn-accent"
            onClick={onDismiss}
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
}
