/** Small synthesized cues for the Nation Quiz. No audio files, so they work offline. */

const MUTE_KEY = 'cq_rdn_quiz_muted_v1';
let ctx: AudioContext | null = null;

export function isQuizMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setQuizMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // Storage can be blocked; the toggle still applies to this screen.
  }
}

function tone(
  audio: AudioContext,
  freq: number,
  startIn: number,
  length: number,
  type: OscillatorType,
  volume: number
) {
  const start = audio.currentTime + startIn;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

/** Filtered noise: rumble when low, crowd-like shimmer when high. */
function noise(
  audio: AudioContext,
  freq: number,
  startIn: number,
  length: number,
  volume: number
) {
  const start = audio.currentTime + startIn;
  const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  source.buffer = buffer;
  filter.type = freq < 400 ? 'lowpass' : 'highpass';
  filter.frequency.value = freq;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  source.connect(filter).connect(gain).connect(audio.destination);
  source.start(start);
}

export function playQuizSound(
  kind: 'growth' | 'crisis' | 'reveal',
  severity = 1
): void {
  try {
    ctx ??= new AudioContext();
    const audio = ctx;
    if (audio.state === 'suspended') void audio.resume();
    if (kind === 'growth') {
      // Rising run, then a bright chord as the landmark lands
      [523, 659, 784].forEach((f, i) => tone(audio, f, i * 0.08, 0.25, 'sine', 0.08));
      [1047, 1319, 1568].forEach((f) => tone(audio, f, 0.45, 0.8, 'sine', 0.05));
      noise(audio, 6000, 0.45, 0.5, 0.025);
    } else if (kind === 'crisis') {
      // Impact, rumble, and a two-note alarm once things get serious
      tone(audio, 70, 0.25, 0.6, 'sine', 0.35);
      noise(audio, 220, 0.25, 0.9, 0.3);
      if (severity >= 3) {
        [0.7, 1.1, 1.5].forEach((t, i) =>
          tone(audio, i % 2 ? 466 : 622, t, 0.34, 'triangle', 0.07)
        );
      }
    } else {
      [523, 659, 784, 1047, 1319].forEach((f, i) =>
        tone(audio, f, i * 0.13, 0.6, 'sine', 0.07)
      );
      noise(audio, 5000, 0.65, 0.9, 0.03);
    }
  } catch {
    // Sound is optional; never let it interrupt a quiz.
  }
}
