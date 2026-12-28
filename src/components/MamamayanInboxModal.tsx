import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  Mail,
  MessageSquareHeart,
  Sparkles,
  ThumbsUp,
  X
} from 'lucide-react';
import type { CitizenMessageCategory, CitizenQuote } from '../types';

interface MamamayanInboxModalProps {
  messages: CitizenQuote[];
  onClose: () => void;
  onMarkRead: (quoteId: string) => void;
  onMarkAllRead: () => void;
}

type InboxFilter = 'all' | 'unread' | CitizenMessageCategory;

const FILTER_OPTIONS: Array<{ key: InboxFilter; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'unread', label: 'Unread' },
  { key: 'praise', label: 'Praise' },
  { key: 'complaint', label: 'Complaints' },
  { key: 'alert', label: 'Alerts' },
  { key: 'event', label: 'Events' },
  { key: 'mentor', label: 'Mentor' }
];

function getCategoryMeta(category?: CitizenMessageCategory) {
  switch (category) {
    case 'praise':
      return {
        label: 'Praise',
        color: '#34d399',
        bg: 'rgba(16, 185, 129, 0.14)',
        icon: <ThumbsUp size={12} />
      };
    case 'complaint':
      return {
        label: 'Complaint',
        color: '#f87171',
        bg: 'rgba(239, 68, 68, 0.14)',
        icon: <AlertTriangle size={12} />
      };
    case 'alert':
      return {
        label: 'Alert',
        color: '#fbbf24',
        bg: 'rgba(245, 158, 11, 0.16)',
        icon: <Bell size={12} />
      };
    case 'event':
      return {
        label: 'Event',
        color: '#38bdf8',
        bg: 'rgba(56, 189, 248, 0.14)',
        icon: <Sparkles size={12} />
      };
    case 'mentor':
    default:
      return {
        label: 'Mentor',
        color: '#c084fc',
        bg: 'rgba(168, 85, 247, 0.14)',
        icon: <MessageSquareHeart size={12} />
      };
  }
}

export const MamamayanInboxModal: React.FC<MamamayanInboxModalProps> = ({
  messages,
  onClose,
  onMarkRead,
  onMarkAllRead
}) => {
  const [filter, setFilter] = useState<InboxFilter>('all');

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.is_read).length,
    [messages]
  );

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      if (filter === 'all') return true;
      if (filter === 'unread') return !m.is_read;
      return (m.category || 'mentor') === filter;
    });
  }, [messages, filter]);

  return (
    <div
      className="modal-backdrop"
      style={{ alignItems: 'flex-start', paddingTop: 24, zIndex: 1200 }}
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{
          maxWidth: 460,
          width: '100%',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'left',
          padding: 16
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="row-between"
          style={{ marginBottom: 10, gap: 8, alignItems: 'center' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(56, 189, 248, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38bdf8'
              }}
            >
              <Mail size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: 16 }}>Mamamayan Inbox</h3>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                {unreadCount} unread • {messages.length}/40 saved locally
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {unreadCount > 0 && (
              <button
                type="button"
                className="btn btn-ghost"
                style={{
                  width: 'auto',
                  padding: '6px 9px',
                  fontSize: 11,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4
                }}
                onClick={onMarkAllRead}
              >
                <CheckCheck size={13} /> Mark All Read
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ width: 32, height: 32, padding: 0 }}
              onClick={onClose}
              aria-label="Close Inbox"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div
          className="pill-bar"
          style={{ marginBottom: 10, flexWrap: 'nowrap', overflowX: 'auto' }}
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`pill-btn ${filter === opt.key ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap', fontSize: 11, padding: '6px 10px' }}
              onClick={() => setFilter(opt.key)}
            >
              {opt.label}
              {opt.key === 'unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
            </button>
          ))}
        </div>

        {/* Message List */}
        <div
          style={{
            overflowY: 'auto',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            paddingRight: 2
          }}
        >
          {filteredMessages.length === 0 ? (
            <div
              style={{
                background: 'var(--card-alt)',
                borderRadius: 12,
                padding: 20,
                textAlign: 'center',
                color: 'var(--muted)',
                fontSize: 12.5
              }}
            >
              No messages in this filter yet. Complete quests, quizzes, or tasks
              to hear from your citizens.
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const meta = getCategoryMeta(msg.category);
              const isUnread = !msg.is_read;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => {
                    if (isUnread) onMarkRead(msg.id);
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: isUnread ? 'rgba(56, 189, 248, 0.08)' : 'var(--card-alt)',
                    border: `1px solid ${
                      isUnread ? 'rgba(56, 189, 248, 0.45)' : 'var(--border)'
                    }`,
                    borderRadius: 12,
                    padding: '10px 12px',
                    cursor: isUnread ? 'pointer' : 'default',
                    color: 'var(--text)'
                  }}
                >
                  <div
                    className="row-between"
                    style={{ marginBottom: 4, gap: 6, alignItems: 'center' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        minWidth: 0
                      }}
                    >
                      {isUnread && (
                        <span
                          aria-label="Unread"
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            background: '#38bdf8',
                            flexShrink: 0
                          }}
                        />
                      )}
                      <strong
                        style={{
                          fontSize: 12.5,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {msg.archetype}
                      </strong>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 10,
                        fontWeight: 700,
                        color: meta.color,
                        background: meta.bg,
                        padding: '2px 7px',
                        borderRadius: 999,
                        flexShrink: 0
                      }}
                    >
                      {meta.icon}
                      {meta.label}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: '4px 0 6px',
                      fontSize: 12.5,
                      lineHeight: 1.45,
                      color: '#e2e8f0'
                    }}
                  >
                    “{msg.quote}”
                  </p>

                  <div
                    className="row-between"
                    style={{ fontSize: 10.5, color: 'var(--muted)' }}
                  >
                    <span>
                      {msg.zone} • {msg.source_title}
                    </span>
                    <span>
                      {new Date(msg.created_at).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
