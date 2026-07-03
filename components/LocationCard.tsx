import { Lock, MapPin, Navigation, Headphones, Film } from 'lucide-react';
import { ZoneInfo } from '../types';
import { formatDistance } from '../services/geo';
import { AnimatedScene } from './AnimatedScene';

interface Props {
  zone: ZoneInfo;
  onOpen: (zone: ZoneInfo) => void;
}

export function LocationCard({ zone, onOpen }: Props) {
  const { location, distanceMeters, unlocked } = zone;

  return (
    <div
      className={`animate-fade-in-up group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 ${
        unlocked
          ? 'border-emerald-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/10'
          : 'border-slate-200'
      }`}
    >
      {/* Visual header */}
      <div className="relative h-40">
        <AnimatedScene kind={location.animation} className="h-full w-full" />
        {!unlocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-slate-900/55 backdrop-blur-[2px]">
            <Lock className="text-white/90" size={26} />
            <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
              Locked
            </span>
            <span className="text-[11px] text-white/70">
              {formatDistance(distanceMeters)} away
            </span>
          </div>
        )}
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-slate-700 backdrop-blur">
            {location.emoji} {location.category}
          </span>
        </div>
        {unlocked && (
          <span className="absolute right-3 top-3 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">
            In Zone
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-lg font-bold text-slate-900">{location.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
          <MapPin size={12} /> {location.city}, {location.region}
        </p>
        <p className={`mt-1 text-sm italic ${location.accent}`}>“{location.tagline}”</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {location.summary}
        </p>

        <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
            <Headphones size={12} /> Audio guide
          </span>
          {location.hasAnimation && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
              <Film size={12} /> Animated
            </span>
          )}
        </div>

        <button
          onClick={() => onOpen(zone)}
          disabled={!unlocked}
          className={`mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
            unlocked
              ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-emerald-500/30 hover:brightness-105'
              : 'cursor-not-allowed bg-slate-100 text-slate-400'
          }`}
        >
          {unlocked ? (
            <>
              <Navigation size={15} /> Open Guide
            </>
          ) : (
            <>
              <Lock size={15} /> Enter zone to unlock
            </>
          )}
        </button>
      </div>
    </div>
  );
}
