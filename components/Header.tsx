import { Compass, Sparkles } from 'lucide-react';

interface Props {
  aiEnabled: boolean;
}

export function Header({ aiEnabled }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30">
            <Compass size={24} className="anim-spin-slow" style={{ animationDuration: '24s' }} />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold leading-none text-slate-900">
              Shravya <span className="text-emerald-600">Guide</span>
            </h1>
            <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
              AI Geo-Locked Tour Guide
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
              aiEnabled
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-100 text-slate-500'
            }`}
            title={
              aiEnabled
                ? 'Gemini narration is enabled'
                : 'Set API_KEY to enable live AI narration; using built-in scripts'
            }
          >
            <Sparkles size={13} />
            {aiEnabled ? 'AI Live' : 'AI Offline'}
          </span>
        </div>
      </div>
    </header>
  );
}
