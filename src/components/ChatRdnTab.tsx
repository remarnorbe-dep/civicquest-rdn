import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  Send,
  Sparkles,
  TrendingUp,
  WifiOff,
  X
} from 'lucide-react';
import type { ChatRdnDiagnostic, ChatRdnMessage } from '../types';

export const CHATRDN_DIAGNOSTIC_KEY = 'cq_rdn_chatrdn_diagnostic_v1';
export const CHATRDN_HISTORY_KEY = 'cq_rdn_chatrdn_history_v1';

const GUIDED_CHIPS = [
  'Explain my last quiz mistake',
  "Why did my citizens' score drop?",
  'Quiz me on my weakest topic',
  'How can I earn XP for my nation?'
];

const THINKING_PHRASES = [
  'Reading your digest...',
  'Checking weak spots...',
  'Drafting coaching tip...'
];

export function loadCachedChatRdnDiagnostic(
  studentId: string
): ChatRdnDiagnostic | null {
  try {
    const raw = localStorage.getItem(`${CHATRDN_DIAGNOSTIC_KEY}_${studentId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ChatRdnDiagnostic;
    if (parsed && parsed.strengths && parsed.lacking && parsed.next_step) {
      return parsed;
    }
  } catch {
    // ignore corrupt cache
  }
  return null;
}

export function saveCachedChatRdnDiagnostic(
  studentId: string,
  diag: ChatRdnDiagnostic
): void {
  localStorage.setItem(
    `${CHATRDN_DIAGNOSTIC_KEY}_${studentId}`,
    JSON.stringify(diag)
  );
}

function loadChatHistory(studentId: string): ChatRdnMessage[] {
  try {
    const raw = localStorage.getItem(`${CHATRDN_HISTORY_KEY}_${studentId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatRdnMessage[];
    return Array.isArray(parsed) ? parsed.slice(-24) : [];
  } catch {
    return [];
  }
}

function saveChatHistory(studentId: string, messages: ChatRdnMessage[]): void {
  localStorage.setItem(
    `${CHATRDN_HISTORY_KEY}_${studentId}`,
    JSON.stringify(messages.slice(-24))
  );
}

export async function generateChatRdnDiagnostic(params: {
  studentId: string;
  digest: string;
  quizRefId?: string;
}): Promise<ChatRdnDiagnostic | null> {
  if (!navigator.onLine) return null;
  try {
    const res = await fetch('/api/chat-rdn', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'diagnostic',
        digest: params.digest
      })
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      ok?: boolean;
      diagnostic?: Omit<ChatRdnDiagnostic, 'generated_at' | 'quiz_ref_id'>;
    };
    if (!data.ok || !data.diagnostic) return null;
    const full: ChatRdnDiagnostic = {
      ...data.diagnostic,
      generated_at: new Date().toISOString(),
      quiz_ref_id: params.quizRefId
    };
    saveCachedChatRdnDiagnostic(params.studentId, full);
    return full;
  } catch {
    return null;
  }
}

interface ChatRdnTabProps {
  studentId: string;
  isOnline: boolean;
  digest: string;
  diagnostic: ChatRdnDiagnostic | null;
  onNavigateTab: (target: 'lessons' | 'quiz' | 'quests') => void;
  onClose?: () => void;
}

export const ChatRdnTab: React.FC<ChatRdnTabProps> = ({
  studentId,
  isOnline,
  digest,
  diagnostic,
  onNavigateTab,
  onClose
}) => {
  const [messages, setMessages] = useState<ChatRdnMessage[]>(() =>
    loadChatHistory(studentId)
  );
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [thinkingIdx, setThinkingIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setMessages(loadChatHistory(studentId));
  }, [studentId]);

  useEffect(() => {
    if (!sending) {
      setThinkingIdx(0);
      return;
    }
    const timer = window.setInterval(() => {
      setThinkingIdx((prev) => (prev + 1) % THINKING_PHRASES.length);
    }, 1400);
    return () => window.clearInterval(timer);
  }, [sending]);

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || !isOnline || sending) return;

    setErrorMsg('');
    const userMsg: ChatRdnMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      created_at: new Date().toISOString()
    };
    const nextWithUser = [...messages, userMsg];
    setMessages(nextWithUser);
    saveChatHistory(studentId, nextWithUser);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/chat-rdn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'chat',
          digest,
          question: clean,
          messages: messages.slice(-2).map((m) => ({
            role: m.role,
            text: m.text
          }))
        })
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        setErrorMsg(
          data.error || 'ChatRDN is temporarily busy. Please try again in a moment.'
        );
        setSending(false);
        return;
      }

      const aiMsg: ChatRdnMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        created_at: new Date().toISOString()
      };
      const nextWithAi = [...nextWithUser, aiMsg];
      setMessages(nextWithAi);
      saveChatHistory(studentId, nextWithAi);
    } catch {
      setErrorMsg('Unable to reach ChatRDN. Check your internet connection.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header Card */}
      <div className="card" style={{ padding: '12px 14px' }}>
        <div className="row-between" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(168, 85, 247, 0.16)',
                color: '#c084fc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Bot size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>ChatRDN</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                AI Civic Coach • Uses compact progress digest
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              className="badge"
              style={{
                color: isOnline ? '#34d399' : '#f87171',
                fontSize: 10.5
              }}
            >
              {isOnline ? 'Online' : 'Offline'}
            </span>
            {onClose && (
              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: 30, height: 30, padding: 0 }}
                onClick={onClose}
                aria-label="Close ChatRDN"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Offline Banner */}
      {!isOnline && (
        <div
          className="card"
          style={{
            borderColor: 'rgba(248, 113, 113, 0.5)',
            background: 'rgba(239, 68, 68, 0.1)',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            color: '#fca5a5'
          }}
        >
          <WifiOff size={16} style={{ flexShrink: 0 }} />
          <span>
            ChatRDN requires an internet connection. Your last cached diagnostic
            is still shown below.
          </span>
        </div>
      )}

      {/* 3-Part Diagnostic Card */}
      <div
        className="card"
        style={{
          borderColor: 'rgba(168, 85, 247, 0.45)',
          padding: 14
        }}
      >
        <div
          className="row-between"
          style={{ marginBottom: 10, alignItems: 'center' }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 0.4,
              color: '#c084fc',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5
            }}
          >
            <Sparkles size={13} /> 3-PART DIAGNOSTIC
          </span>
          {diagnostic && (
            <span style={{ fontSize: 10, color: 'var(--muted)' }}>
              Auto-updated{' '}
              {new Date(diagnostic.generated_at).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric'
              })}
            </span>
          )}
        </div>

        {diagnostic ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: 10,
                padding: '9px 11px'
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: '#34d399',
                  marginBottom: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5
                }}
              >
                <TrendingUp size={13} /> 1. What you&apos;re strong at
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>
                {diagnostic.strengths}
              </div>
            </div>

            <div
              style={{
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: 10,
                padding: '9px 11px'
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: '#fbbf24',
                  marginBottom: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5
                }}
              >
                <AlertCircle size={13} /> 2. What you&apos;re lacking
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>
                {diagnostic.lacking}
              </div>
            </div>

            <div
              style={{
                background: 'var(--card-alt)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '9px 11px'
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: '#38bdf8',
                  marginBottom: 3
                }}
              >
                3. Your 1-step upgrade
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--muted)',
                  marginBottom: 8,
                  lineHeight: 1.4
                }}
              >
                {diagnostic.next_step.reason}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  padding: '9px 12px'
                }}
                onClick={() => onNavigateTab(diagnostic.next_step.target_tab)}
              >
                {diagnostic.next_step.label}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.5 }}>
            Your automatic 3-Part Diagnostic Card is generated once after every
            completed quiz (to protect free-tier API limits). Finish a quiz or
            tap a prompt chip below while online to start reviewing!
          </div>
        )}
      </div>

      {/* 1-Tap Guided Prompt Chips */}
      <div className="card" style={{ padding: 12 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--muted)',
            marginBottom: 8
          }}
        >
          QUICK PROMPTS
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {GUIDED_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={!isOnline || sending}
              onClick={() => void sendPrompt(chip)}
              style={{
                background: 'var(--card-alt)',
                border: '1px solid var(--border)',
                color: isOnline ? '#e2e8f0' : 'var(--muted)',
                borderRadius: 999,
                padding: '6px 11px',
                fontSize: 11.5,
                cursor: isOnline && !sending ? 'pointer' : 'not-allowed',
                opacity: isOnline ? 1 : 0.6
              }}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Thread */}
      <div className="card" style={{ padding: 12 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxHeight: 280,
            overflowY: 'auto',
            marginBottom: 10
          }}
        >
          {messages.length === 0 ? (
            <div
              style={{
                fontSize: 12,
                color: 'var(--muted)',
                textAlign: 'center',
                padding: '12px 6px'
              }}
            >
              Ask ChatRDN about your quiz mistakes, citizen feedback, or next
              best quest.
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  background:
                    m.role === 'user'
                      ? 'rgba(56, 189, 248, 0.18)'
                      : 'var(--card-alt)',
                  border: `1px solid ${
                    m.role === 'user'
                      ? 'rgba(56, 189, 248, 0.4)'
                      : 'var(--border)'
                  }`,
                  borderRadius: 12,
                  padding: '8px 11px',
                  fontSize: 12.5,
                  lineHeight: 1.45,
                  whiteSpace: 'pre-line'
                }}
              >
                {m.text}
              </div>
            ))
          )}
          {sending && (
            <div className="chatrdn-typing-bubble" aria-live="polite">
              <div className="chatrdn-typing-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>{THINKING_PHRASES[thinkingIdx]}</span>
            </div>
          )}
        </div>

        {errorMsg && (
          <div
            style={{
              fontSize: 11.5,
              color: '#fca5a5',
              background: 'rgba(239, 68, 68, 0.12)',
              borderRadius: 8,
              padding: '6px 9px',
              marginBottom: 8
            }}
          >
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(input);
          }}
          style={{ display: 'flex', gap: 6 }}
        >
          <input
            className="input"
            style={{ marginBottom: 0, flex: 1 }}
            placeholder={
              isOnline
                ? 'Ask ChatRDN how to improve...'
                : 'Reconnect to chat with ChatRDN'
            }
            value={input}
            disabled={!isOnline || sending}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: 'auto', padding: '0 14px' }}
            disabled={!isOnline || sending || !input.trim()}
            aria-label="Send message to ChatRDN"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
};
