// Thin wrapper around the Web Speech API (SpeechSynthesis) so the rest of the
// app can drive audio narration without touching the browser API directly.

export interface SpeakHandlers {
  onStart?: () => void;
  onEnd?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onError?: () => void;
  /** Fired as each word is spoken; charIndex is an offset into the text. */
  onBoundary?: (charIndex: number) => void;
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

/** Prefer an Indian-English voice, then any English voice, else the default. */
function pickVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;
  return (
    voices.find((v) => v.lang === 'en-IN') ??
    voices.find((v) => v.lang?.toLowerCase().startsWith('en')) ??
    voices[0]
  );
}

class SpeechController {
  speak(text: string, handlers: SpeakHandlers = {}): void {
    if (!isSpeechSupported()) {
      handlers.onError?.();
      return;
    }
    this.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? 'en-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => handlers.onStart?.();
    utterance.onend = () => handlers.onEnd?.();
    utterance.onerror = () => handlers.onError?.();
    utterance.onpause = () => handlers.onPause?.();
    utterance.onresume = () => handlers.onResume?.();
    utterance.onboundary = (e) => handlers.onBoundary?.(e.charIndex);

    window.speechSynthesis.speak(utterance);
  }

  pause(): void {
    if (isSpeechSupported()) window.speechSynthesis.pause();
  }

  resume(): void {
    if (isSpeechSupported()) window.speechSynthesis.resume();
  }

  cancel(): void {
    if (isSpeechSupported()) window.speechSynthesis.cancel();
  }
}

export const speech = new SpeechController();

/**
 * Voices load asynchronously in some browsers. Resolve once at least one voice
 * is available (or immediately if they are already loaded / unsupported).
 */
export function warmUpVoices(): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechSupported()) return resolve();
    if (window.speechSynthesis.getVoices().length > 0) return resolve();
    const handler = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handler);
      resolve();
    };
    window.speechSynthesis.addEventListener('voiceschanged', handler);
    // Safety timeout so we never hang forever.
    setTimeout(resolve, 1500);
  });
}
