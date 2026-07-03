import {
  LocateFixed,
  Loader2,
  ShieldAlert,
  Wifi,
  FlaskConical,
  RotateCcw,
} from 'lucide-react';
import { GeoState, TourLocation } from '../types';

interface Props {
  geo: GeoState;
  locations: TourLocation[];
  unlockedCount: number;
  onEnableLocation: () => void;
  onSimulate: (locationId: string) => void;
  onClearSimulation: () => void;
}

function StatusBadge({ geo }: { geo: GeoState }) {
  const map = {
    idle: { icon: <Wifi size={14} />, text: 'Location off', cls: 'bg-slate-100 text-slate-600' },
    locating: { icon: <Loader2 size={14} className="animate-spin" />, text: 'Locating…', cls: 'bg-amber-100 text-amber-700' },
    ready: {
      icon: <LocateFixed size={14} />,
      text: geo.simulated ? 'Simulated position' : 'Live GPS active',
      cls: geo.simulated ? 'bg-violet-100 text-violet-700' : 'bg-emerald-100 text-emerald-700',
    },
    denied: { icon: <ShieldAlert size={14} />, text: 'Permission denied', cls: 'bg-rose-100 text-rose-700' },
    error: { icon: <ShieldAlert size={14} />, text: 'Location error', cls: 'bg-rose-100 text-rose-700' },
    unsupported: { icon: <ShieldAlert size={14} />, text: 'Not supported', cls: 'bg-rose-100 text-rose-700' },
  } as const;
  const s = map[geo.status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${s.cls}`}>
      {s.icon} {s.text}
    </span>
  );
}

export function GeoPanel({
  geo,
  locations,
  unlockedCount,
  onEnableLocation,
  onSimulate,
  onClearSimulation,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <StatusBadge geo={geo} />
            {geo.status === 'ready' && (
              <span className="text-xs text-slate-500">
                {geo.position?.lat.toFixed(4)}, {geo.position?.lng.toFixed(4)}
                {geo.accuracy ? ` · ±${Math.round(geo.accuracy)}m` : ''}
              </span>
            )}
            {geo.status === 'ready' && (
              <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white">
                {unlockedCount} zone{unlockedCount === 1 ? '' : 's'} unlocked
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {(geo.status === 'idle' || geo.status === 'denied' || geo.status === 'error') && (
              <button
                onClick={onEnableLocation}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-emerald-500/30 transition hover:brightness-105"
              >
                <LocateFixed size={16} /> Enable my location
              </button>
            )}
            {geo.simulated && (
              <button
                onClick={onClearSimulation}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <RotateCcw size={15} /> Use real GPS
              </button>
            )}
          </div>
        </div>

        {(geo.status === 'denied' || geo.status === 'error' || geo.status === 'unsupported') && (
          <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {geo.error ??
              'We could not read your location. Enable location access, or use the demo simulator below to preview any guide.'}
          </p>
        )}

        {/* Demo / testing simulator */}
        <div className="mt-4 rounded-2xl border border-dashed border-violet-300 bg-violet-50/60 p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-violet-700">
            <FlaskConical size={14} /> Demo mode · teleport into a zone
          </div>
          <div className="flex flex-wrap gap-2">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => onSimulate(loc.id)}
                className="rounded-full border border-violet-200 bg-white px-3 py-1.5 text-xs font-semibold text-violet-700 shadow-sm transition hover:bg-violet-100"
              >
                {loc.emoji} {loc.name}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-violet-500">
            Simulates standing at a landmark so you can unlock and preview its guide without travelling.
          </p>
        </div>
      </div>
    </section>
  );
}
