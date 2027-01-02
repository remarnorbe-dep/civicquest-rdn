import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { PlayCircle, Square, Volume2, X } from 'lucide-react';
import type { LessonFlashcard } from '../types';
import type { TextPart } from '../lib/lessonText';

/** Slide text with tappable glossary words. */
export function GlossaryText({
  parts,
  onTerm
}: {
  parts: TextPart[];
  onTerm: (entry: LessonFlashcard) => void;
}) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          part
        ) : (
          <button key={i} type="button" className="lx-term" onClick={() => onTerm(part.entry)}>
            {part.text}
          </button>
        )
      )}
    </>
  );
}

/** Small definition card that floats over the lesson, so the student keeps their place. */
export function GlossaryPopup({
  entry,
  onClose
}: {
  entry: LessonFlashcard;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="lx-popup" role="status">
      <div>
        <strong>{entry.front}</strong>
        <p>{entry.back}</p>
      </div>
      <button type="button" aria-label="Isara" onClick={onClose}>
        <X size={18} />
      </button>
    </div>,
    document.body
  );
}

const speech = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

function findFilipinoVoice(): SpeechSynthesisVoice | undefined {
  return speech?.getVoices().find((v) => /^(fil|tl)\b/i.test(v.lang));
}

function subscribeToVoices(onChange: () => void) {
  speech?.addEventListener?.('voiceschanged', onChange);
  return () => speech?.removeEventListener?.('voiceschanged', onChange);
}

/** Reads the slide with the phone's own Filipino voice. Hidden when there is none. */
export function ReadAloudButton({ text }: { text: string }) {
  const voiceUri = useSyncExternalStore(
    subscribeToVoices,
    () => findFilipinoVoice()?.voiceURI ?? '',
    () => ''
  );
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => speech?.cancel(), []);

  if (!speech || !voiceUri) return null;

  const toggle = () => {
    speech.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    // One sentence at a time: some phones cut off long passages.
    const sentences = text.match(/[^.!?]+[.!?]*/g) || [text];
    sentences.forEach((sentence, i) => {
      const line = new SpeechSynthesisUtterance(sentence.trim());
      const voice = findFilipinoVoice();
      if (voice) {
        line.voice = voice;
        line.lang = voice.lang;
      }
      if (i === sentences.length - 1) line.onend = () => setSpeaking(false);
      line.onerror = () => setSpeaking(false);
      speech.speak(line);
    });
    setSpeaking(true);
  };

  return (
    <button type="button" className="lx-tool" aria-pressed={speaking} onClick={toggle}>
      {speaking ? <Square size={12} /> : <Volume2 size={13} />}
      {speaking ? 'Itigil' : 'Pakinggan'}
    </button>
  );
}

/** Loads YouTube only after a tap, so slides stay light on mobile data. */
export function SlideVideo({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  if (!playing) {
    return (
      <button type="button" className="lx-video-start" onClick={() => setPlaying(true)}>
        <PlayCircle size={22} />
        <span>
          Panoorin ang video
          <small>Kailangan ng internet</small>
        </span>
      </button>
    );
  }
  return (
    <iframe
      className="lx-video"
      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
      title={`Video: ${title}`}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
