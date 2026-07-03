import { useEffect, useMemo, useState } from 'react';
import { Compass, MapPin, Headphones, Lock, Sparkles } from 'lucide-react';
import { Header } from './components/Header';
import { GeoPanel } from './components/GeoPanel';
import { LocationCard } from './components/LocationCard';
import { GuidePlayer } from './components/GuidePlayer';
import { TOUR_LOCATIONS, WELCOME_NARRATION } from './constants';
import { ZoneInfo } from './types';
import { computeZones, pointInsideZone } from './services/geo';
import { warmUpVoices, speech } from './services/speech';
import { isAiConfigured } from './services/ai';
import { useGeolocation } from './hooks/useGeolocation';

const HowItWorks = () => (
  <div className="mx-auto mt-8 grid max-w-6xl gap-4 px-4 sm:grid-cols-3">
    {[
      {
        icon: <MapPin className="text-emerald-600" size={22} />,
        title: '1. Enter a zone',
        body: 'Each landmark has a geofence. Guides stay locked until your device is physically inside.',
      },
      {
        icon: <Headphones className="text-emerald-600" size={22} />,
        title: '2. Listen',
        body: 'Once unlocked, Shravya narrates an immersive audio tour right where you stand.',
      },
      {
        icon: <Sparkles className="text-emerald-600" size={22} />,
        title: '3. Watch it come alive',
        body: 'Select landmarks reveal an animated scene of the wonder in front of you.',
      },
    ].map((s) => (
      <div key={s.title} className="rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur">
        <div className="mb-2">{s.icon}</div>
        <h3 className="font-serif text-base font-bold text-slate-900">{s.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{s.body}</p>
      </div>
    ))}
  </div>
);

export default function App() {
  const geo = useGeolocation();
  const [active, setActive] = useState<ZoneInfo | null>(null);
  const aiEnabled = isAiConfigured();

  useEffect(() => {
    warmUpVoices();
    return () => speech.cancel();
  }, []);

  const zones = useMemo(
    () => computeZones(geo.position, TOUR_LOCATIONS),
    [geo.position],
  );

  const unlockedCount = zones.filter((z) => z.unlocked).length;

  const handleSimulate = (locationId: string) => {
    const loc = TOUR_LOCATIONS.find((l) => l.id === locationId);
    if (loc) geo.simulate(pointInsideZone(loc));
  };

  const speakWelcome = () => {
    speech.speak(WELCOME_NARRATION);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-slate-50 to-white text-slate-900">
      <Header aiEnabled={aiEnabled} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:py-16">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-xl shadow-emerald-500/30">
            <Compass size={34} className="anim-spin-slow" style={{ animationDuration: '24s' }} />
          </div>
          <h2 className="font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Meet <span className="text-emerald-600">Shravya</span>, your AI travel guide
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Heritage guides that unlock only when you arrive. Step inside a zone to
            hear an immersive audio tour and watch the wonder come alive in animation.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={geo.start}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition hover:brightness-105"
            >
              <MapPin size={17} /> Start exploring
            </button>
            <button
              onClick={speakWelcome}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              <Headphones size={17} /> Hear Shravya
            </button>
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Lock size={12} /> Location is used only on your device to unlock nearby guides.
          </p>
        </div>
      </section>

      <HowItWorks />

      <div className="mt-10">
        <GeoPanel
          geo={geo}
          locations={TOUR_LOCATIONS}
          unlockedCount={unlockedCount}
          onEnableLocation={geo.start}
          onSimulate={handleSimulate}
          onClearSimulation={geo.clearSimulation}
        />
      </div>

      {/* Location grid */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">Heritage guides</h3>
            <p className="text-sm text-slate-500">
              {unlockedCount > 0
                ? `${unlockedCount} guide${unlockedCount === 1 ? '' : 's'} unlocked near you`
                : 'Nearby guides unlock automatically when you enter their zone'}
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((zone) => (
            <LocationCard key={zone.location.id} zone={zone} onOpen={setActive} />
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/60 py-6">
        <div className="mx-auto max-w-6xl px-4 text-center text-xs text-slate-500">
          Shravya Guide · AI geo-locked tour companion · Built with React, the Web
          Speech API & Gemini.
        </div>
      </footer>

      {active && <GuidePlayer zone={active} onClose={() => setActive(null)} />}
    </div>
  );
}
