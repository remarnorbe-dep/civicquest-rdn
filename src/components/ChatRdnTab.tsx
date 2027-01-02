import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, WifiOff, X } from 'lucide-react';
import type { ChatRdnMessage } from '../types';

export const CHATRDN_HISTORY_KEY = 'cq_rdn_chatrdn_history_v1';
export const CHATRDN_QUOTA_KEY = 'cq_rdn_chatrdn_quota_v1';
export const CHATRDN_DAILY_LIMIT = 10;

const GUIDED_CHIPS = [
  'Explain my last quiz mistake',
  "Why did my citizens' score drop?",
  'Quiz me on my weakest topic',
  'How can I earn XP for my nation?'
];

const THINKING_PHRASES = [
  'Binabasa ang iyong progress...',
  'Hinahanap ang dapat pagbutihin...',
  'Gumagawa ng payo para sa iyo...',
  'Sandali lang, malapit na...'
];

const CLIENT_TIMEOUT_MS = 26000;

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadDailyUsage(studentId: string): number {
  try {
    const raw = localStorage.getItem(`${CHATRDN_QUOTA_KEY}_${studentId}`);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: string; count?: number };
    if (parsed.date !== getTodayKey()) return 0;
    return Math.max(0, Math.min(CHATRDN_DAILY_LIMIT, Number(parsed.count) || 0));
  } catch {
    return 0;
  }
}

function saveDailyUsage(studentId: string, count: number): void {
  localStorage.setItem(
    `${CHATRDN_QUOTA_KEY}_${studentId}`,
    JSON.stringify({ date: getTodayKey(), count })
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

/** Turns the light Markdown Gemini replies with into bold, italics and bullets. */
function renderReply(text: string): React.ReactNode[] {
  return text
    .replace(/^[ \t]*[*-][ \t]+/gm, '• ')
    .replace(/^#{1,6}[ \t]+(.+)$/gm, (_, title: string) => `**${title.replace(/\*\*/g, '')}**`)
    .replace(/\*{3,}/g, '**')
    .split(/(\*\*[^\n]+?\*\*|\*[^\s*](?:[^*\n]*[^\s*])?\*|`[^`\n]+`)/g)
    .map((part, i) => {
      // Odd parts are the matched markers; even parts are the text between them.
      if (i % 2 === 0) return part.replace(/\*\*/g, '');
      if (part.startsWith('**')) {
        return <strong key={i}>{part.slice(2, -2).replace(/\*/g, '')}</strong>;
      }
      if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
      return part.slice(1, -1);
    });
}

interface ChatRdnTabProps {
  studentId: string;
  isOnline: boolean;
  digest: string;
  onClose?: () => void;
}

export const ChatRdnTab: React.FC<ChatRdnTabProps> = ({
  studentId,
  isOnline,
  digest,
  onClose
}) => {
  const [messages, setMessages] = useState<ChatRdnMessage[]>(() =>
    loadChatHistory(studentId)
  );
  const [usedToday, setUsedToday] = useState<number>(() =>
    loadDailyUsage(studentId)
  );
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [thinkingIdx, setThinkingIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [retryPrompt, setRetryPrompt] = useState<string | null>(null);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  const remainingToday = Math.max(0, CHATRDN_DAILY_LIMIT - usedToday);
  const limitReached = remainingToday <= 0;

  useEffect(() => {
    setMessages(loadChatHistory(studentId));
    setUsedToday(loadDailyUsage(studentId));
    setRetryPrompt(null);
    setErrorMsg('');
  }, [studentId]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending]);

  useEffect(() => {
    if (!sending) {
      setThinkingIdx(0);
      return;
    }
    const timer = window.setInterval(() => {
      setThinkingIdx((prev) => (prev + 1) % THINKING_PHRASES.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [sending]);

  const sendPrompt = async (promptText: string, isRetry = false) => {
    const clean = promptText.trim();
    if (!clean || !isOnline || sending) return;

    const freshUsed = loadDailyUsage(studentId);
    if (freshUsed >= CHATRDN_DAILY_LIMIT) {
      setUsedToday(freshUsed);
      setErrorMsg('Daily limit reached (10/10). Come back tomorrow!');
      setRetryPrompt(null);
      return;
    }

    setErrorMsg('');
    setRetryPrompt(null);

    let nextWithUser = messages;
    let contextMessages = messages;
    if (isRetry) {
      // Reuse the last user message without duplicating it in the thread.
      const last = messages[messages.length - 1];
      contextMessages = last?.role === 'user' ? messages.slice(0, -1) : messages;
    } else {
      const userMsg: ChatRdnMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: clean,
        created_at: new Date().toISOString()
      };
      nextWithUser = [...messages, userMsg];
      setMessages(nextWithUser);
      saveChatHistory(studentId, nextWithUser);
      setInput('');
    }
    setSending(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

    try {
      const res = await fetch('/api/chat-rdn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          mode: 'chat',
          digest,
          question: clean,
          messages: contextMessages.slice(-2).map((m) => ({
            role: m.role,
            text: m.text
          }))
        })
      });

      const rawText = await res.text();
      let data: { ok?: boolean; reply?: string; error?: string; timedOut?: boolean } = {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        data = {};
      }

      if (!res.ok || !data.ok || !data.reply) {
        const isTimeout = res.status === 504 || Boolean(data.timedOut);
        setErrorMsg(
          isTimeout
            ? 'ChatRDN took too long to respond. Tap Retry to send it again.'
            : data.error ||
                'ChatRDN is temporarily busy. Please try again in a moment.'
        );
        setRetryPrompt(clean);
        return;
      }

      const nextUsed = freshUsed + 1;
      saveDailyUsage(studentId, nextUsed);
      setUsedToday(nextUsed);

      const aiMsg: ChatRdnMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        created_at: new Date().toISOString()
      };
      const nextWithAi = [...nextWithUser, aiMsg];
      setMessages(nextWithAi);
      saveChatHistory(studentId, nextWithAi);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setErrorMsg('Connection timed out while waiting for ChatRDN. Tap Retry.');
      } else {
        setErrorMsg('Unable to reach ChatRDN. Check your internet connection.');
      }
      setRetryPrompt(clean);
    } finally {
      window.clearTimeout(timeoutId);
      setSending(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Header Card with Daily Remaining Counter */}
      <div className="card" style={{ padding: '11px 13px', marginBottom: 0 }}>
        <div className="row-between" style={{ alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(168, 85, 247, 0.16)',
                color: '#c084fc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Bot size={19} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 15 }}>ChatRDN</div>
              <div
                className="tabular-nums"
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color:
                    remainingToday === 0
                      ? '#f87171'
                      : remainingToday <= 3
                      ? '#fbbf24'
                      : '#38bdf8'
                }}
              >
                {remainingToday}/{CHATRDN_DAILY_LIMIT} chats left today
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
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
            marginBottom: 0,
            borderColor: 'rgba(248, 113, 113, 0.5)',
            background: 'rgba(239, 68, 68, 0.1)',
            padding: '9px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            color: '#fca5a5'
          }}
        >
          <WifiOff size={16} style={{ flexShrink: 0 }} />
          <span>
            ChatRDN requires an internet connection. Your past messages are
            still saved here.
          </span>
        </div>
      )}

      {/* Chat Thread + Quick Prompts (above input) + Input Box */}
      <div className="card" style={{ padding: 12, marginBottom: 0 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxHeight: '44vh',
            minHeight: 160,
            overflowY: 'auto',
            marginBottom: 10,
            paddingRight: 2
          }}
        >
          {messages.length === 0 ? (
            <div
              style={{
                fontSize: 12,
                color: 'var(--muted)',
                textAlign: 'center',
                padding: '24px 8px'
              }}
            >
              Ask ChatRDN about your quiz mistakes, citizen feedback, or how to
              level up your nation.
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
                {m.role === 'assistant' ? renderReply(m.text) : m.text}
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
          <div ref={threadEndRef} />
        </div>

        {/* Error / Daily Limit Notice */}
        {(errorMsg || limitReached) && (
          <div
            style={{
              fontSize: 11.5,
              color: '#fca5a5',
              background: 'rgba(239, 68, 68, 0.12)',
              borderRadius: 8,
              padding: '6px 9px',
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8
            }}
          >
            <span>{errorMsg || 'Daily limit reached (10/10). Come back tomorrow!'}</span>
            {retryPrompt && isOnline && !limitReached && (
              <button
                type="button"
                disabled={sending}
                onClick={() => void sendPrompt(retryPrompt, true)}
                style={{
                  flexShrink: 0,
                  background: 'rgba(248, 113, 113, 0.2)',
                  border: '1px solid rgba(248, 113, 113, 0.45)',
                  color: '#fecaca',
                  borderRadius: 999,
                  padding: '3px 10px',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: sending ? 'not-allowed' : 'pointer'
                }}
              >
                Retry
              </button>
            )}
          </div>
        )}

        {/* Quick Prompts — positioned right above the input box */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            overflowX: 'auto',
            paddingBottom: 8,
            marginBottom: 2
          }}
        >
          {GUIDED_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={!isOnline || sending || limitReached}
              onClick={() => void sendPrompt(chip)}
              style={{
                flexShrink: 0,
                background: 'var(--card-alt)',
                border: '1px solid var(--border)',
                color: isOnline && !limitReached ? '#e2e8f0' : 'var(--muted)',
                borderRadius: 999,
                padding: '6px 10px',
                fontSize: 11,
                whiteSpace: 'nowrap',
                cursor:
                  isOnline && !sending && !limitReached
                    ? 'pointer'
                    : 'not-allowed',
                opacity: isOnline && !limitReached ? 1 : 0.55
              }}
            >
              {chip}
            </button>
          ))}
        </div>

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
              limitReached
                ? 'Daily limit reached (10/10)'
                : isOnline
                ? 'Magtanong kay ChatRDN...'
                : 'Reconnect to chat with ChatRDN'
            }
            value={input}
            disabled={!isOnline || sending || limitReached}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: 'auto', padding: '0 14px' }}
            disabled={!isOnline || sending || limitReached || !input.trim()}
            aria-label="Send message to ChatRDN"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
};
