import { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Play,
  Pause,
  Square,
  MapPin,
  Sparkles,
  RefreshCw,
  Info,
  Volume2,
} from 'lucide-react';
import { ZoneInfo, NarrationSource, SpeechStatus } from '../types';
import { AnimatedScene } from './AnimatedScene';
import { speech, isSpeechSupported } from '../services/speech';
import { generateNarration, isAiConfigured } from '../services/ai';

interface Props {
  zone: ZoneInfo;
  onClose: () => void;
}

export function GuidePlayer({ zone, onClose }: Props) {
  const { location } = zone;
  const [narration, setNarration] = useState<string>(location.narration);
  const [source, setSource] = useState<NarrationSource>('builtin');
  const [loadingAi, setLoadingAi] = useState(false);
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [spokenChars, setSpokenChars] = useState(0);
  const speechOk = isSpeechSupported();
  const aiOn = isAiConfigured();
  const closedRef = useRef(false);

  // Try to fetch a fresh AI narration when the guide opens (falls back silently).
  useEffect(() => {
    closedRef.current = false;
    if (!aiOn) return;
    setLoadingAi(true);
    generateNarration(location)
      .then((res) => {
        if (closedRef.current) return;
        setNarration(res.text);
        setSource(res.source);
      })
      .finally(() => !closedRef.current && setLoadingAi(false));
    return () => {
      closedRef.current = true;
    };
  }, [location, aiOn]);

  // Stop any audio when the guide unmounts.
  useEffect(() => {
    return () => speech.cancel();
  }, []);

  const play = () => {
    if (!speechOk) return;
    setSpokenChars(0);
    speech.speak(narration, {
      onStart: () => setStatus('playing'),
      onEnd: () => {
        setStatus('idle');
        setSpokenChars(narration.length);
      },
      onError: () => setStatus('idle'),
      onPause: () => setStatus('paused'),
      onResume: () => setStatus('playing'),
      onBoundary: (i) => setSpokenChars(i),
    });
  };

  const togglePause = () => {
    if (status === 'playing') {
      speech.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      speech.resume();
      setStatus('playing');
    }
  };

  const stop = () => {
    speech.cancel();
    setStatus('idle');
    setSpokenChars(0);
  };

  const regenerate = () => {
    if (!aiOn) return;
    stop();
    setLoadingAi(true);
    generateNarration(location)
      .then((res) => {
        setNarration(res.text);
        setSource(res.source);
      })
      .finally(() => setLoadingAi(false));
  };

  // Split narration into spoken vs. upcoming for live highlighting.
  const { spoken, rest } = useMemo(() => {
    const cut = Math.min(spokenChars, narration.length);
    return { spoken: narration.slice(0, cut), rest: narration.slice(cut) };
  }, [narration, spokenChars]);

  const progress =
    narration.length > 0 ? Math.round((spokenChars / narration.length) * 100) : 0;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-pop-in flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scene */}
        <div className="relative">
          <AnimatedScene kind={location.animation} className="h-52 w-full sm:h-60" />
          <button
            onClick={onClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow backdrop-blur transition hover:bg-white"
            aria-label="Close guide"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/55 to-transparent p-4">
            <h2 className="font-serif text-2xl font-bold text-white drop-shadow">
              {location.emoji} {location.name}
            </h2>
            <p className="flex items-center gap-1 text-sm text-white/85">
              <MapPin size={13} /> {location.city}, {location.region}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="scrollbar-hide flex-1 overflow-y-auto p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              <Volume2 size={13} /> Audio Guide by Shravya
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                source === 'ai'
                  ? 'bg-violet-100 text-violet-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <Sparkles size={13} />
              {loadingAi
                ? 'Composing…'
                : source === 'ai'
                  ? 'AI-generated narration'
                  : 'Built-in narration'}
            </span>
          </div>

          {/* Player controls */}
          {speechOk ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                {status === 'idle' ? (
                  <button
                    onClick={play}
                    disabled={loadingAi}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-105 disabled:opacity-50"
                    aria-label="Play narration"
                  >
                    <Play size={22} className="ml-0.5" />
                  </button>
                ) : (
                  <button
                    onClick={togglePause}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-105"
                    aria-label={status === 'playing' ? 'Pause narration' : 'Resume narration'}
                  >
                    {status === 'playing' ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                  </button>
                )}

                <button
                  onClick={stop}
                  disabled={status === 'idle'}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:bg-slate-100 disabled:opacity-40"
                  aria-label="Stop narration"
                >
                  <Square size={16} />
                </button>

                <div className="flex-1">
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    {status === 'playing'
                      ? 'Playing…'
                      : status === 'paused'
                        ? 'Paused'
                        : progress === 100
                          ? 'Finished'
                          : 'Tap play to begin the tour'}
                  </p>
                </div>

                {aiOn && (
                  <button
                    onClick={regenerate}
                    disabled={loadingAi}
                    title="Regenerate narration with AI"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-violet-600 shadow-sm transition hover:bg-violet-50 disabled:opacity-40"
                  >
                    <RefreshCw size={16} className={loadingAi ? 'anim-spin-slow' : ''} style={loadingAi ? { animationDuration: '1s' } : undefined} />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Audio narration isn't supported in this browser. You can still read the
              guide below.
            </div>
          )}

          {/* Narration text with live highlight */}
          <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
            <span className="rounded bg-emerald-100/70 text-slate-900">{spoken}</span>
            <span>{rest}</span>
          </p>

          {/* Facts */}
          <div className="mt-5">
            <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-800">
              <Info size={15} className="text-emerald-600" /> Did you know?
            </h4>
            <ul className="space-y-1.5">
              {location.facts.map((fact) => (
                <li key={fact} className="flex gap-2 text-sm text-slate-600">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
