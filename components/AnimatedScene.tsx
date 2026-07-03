import React from 'react';
import { AnimationKind } from '../types';

interface Props {
  kind: AnimationKind;
  className?: string;
}

/** A drifting bird glyph. */
const Bird = ({ x, y, dur, delay }: { x: number; y: number; dur: number; delay: number }) => (
  <g className="anim-drift" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
    <path
      d={`M ${x} ${y} q 5 -5 10 0 q 5 -5 10 0`}
      fill="none"
      stroke="rgba(30,41,59,0.55)"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </g>
);

const Stars = ({ count = 24 }: { count?: number }) => (
  <g>
    {Array.from({ length: count }).map((_, i) => {
      const x = (i * 53) % 600;
      const y = (i * 29) % 140;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 1.6 : 1}
          fill="#fef9c3"
          className="anim-twinkle"
          style={{ animationDelay: `${(i % 5) * 0.4}s` }}
        />
      );
    })}
  </g>
);

const Sun = ({ cx, cy, color = '#fbbf24' }: { cx: number; cy: number; color?: string }) => (
  <g>
    <circle cx={cx} cy={cy} r={26} fill={color} className="anim-glow" />
    <g className="anim-spin-slow" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={cx + Math.cos(a) * 30}
            y1={cy + Math.sin(a) * 30}
            x2={cx + Math.cos(a) * 42}
            y2={cy + Math.sin(a) * 42}
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.7}
          />
        );
      })}
    </g>
  </g>
);

function TajScene() {
  return (
    <>
      <Sun cx={510} cy={70} color="#fda4af" />
      <Bird x={70} y={50} dur={16} delay={0} />
      <Bird x={40} y={80} dur={22} delay={4} />
      {/* Main mausoleum */}
      <g fill="#fffdf7" stroke="#e7d7c9" strokeWidth={1.5}>
        {/* minarets */}
        {[120, 200, 400, 480].map((x) => (
          <g key={x}>
            <rect x={x - 6} y={150} width={12} height={110} rx={3} />
            <circle cx={x} cy={146} r={10} />
          </g>
        ))}
        {/* body */}
        <rect x={230} y={170} width={140} height={90} rx={4} />
        {/* central dome */}
        <path d="M300 175 C 258 175 262 118 300 108 C 338 118 342 175 300 175 Z" />
        <rect x={296} y={92} width={8} height={18} rx={3} />
        {/* side domes */}
        <circle cx={252} cy={162} r={14} />
        <circle cx={348} cy={162} r={14} />
        {/* arch */}
        <path d="M285 260 L285 210 Q300 188 315 210 L315 260 Z" fill="#c8b6a6" />
      </g>
      {/* reflecting pool */}
      <g className="anim-shimmer" style={{ transformOrigin: '300px 285px' }}>
        <rect x={180} y={274} width={240} height={16} rx={6} fill="#bae6fd" opacity={0.7} />
        <rect x={210} y={281} width={180} height={4} rx={2} fill="#e0f2fe" opacity={0.9} />
      </g>
    </>
  );
}

function SeaScene() {
  return (
    <>
      <Sun cx={90} cy={70} color="#fcd34d" />
      <Bird x={360} y={45} dur={14} delay={1} />
      <Bird x={420} y={70} dur={20} delay={5} />
      {/* Gateway arch */}
      <g fill="#d8c4a5" stroke="#b89b74" strokeWidth={1.5}>
        <rect x={250} y={150} width={100} height={110} rx={4} />
        <path d="M280 260 L280 200 Q300 168 320 200 L320 260 Z" fill="#8a6f4b" />
        <path d="M250 150 Q300 118 350 150 Z" />
        {[248, 352].map((x) => (
          <g key={x}>
            <rect x={x - 8} y={158} width={16} height={102} rx={3} />
            <path d={`M${x - 10} 158 Q${x} 138 ${x + 10} 158 Z`} />
          </g>
        ))}
      </g>
      {/* boat */}
      <g className="anim-bob">
        <path d="M120 250 l40 0 l-6 12 l-28 0 Z" fill="#78350f" />
        <rect x={138} y={224} width={2.5} height={26} fill="#78350f" />
        <path d="M140 226 l18 18 l-18 0 Z" fill="#fca5a5" />
      </g>
      {/* sea */}
      <rect x={0} y={262} width={600} height={40} fill="#38bdf8" opacity={0.85} />
      <g className="anim-wave">
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d={`M${i * 80} 266 q 20 -8 40 0 q 20 8 40 0`}
            fill="none"
            stroke="#e0f2fe"
            strokeWidth={2}
            opacity={0.8}
          />
        ))}
      </g>
    </>
  );
}

function TowerScene() {
  return (
    <>
      <Sun cx={470} cy={72} color="#fb923c" />
      <Bird x={80} y={55} dur={18} delay={0} />
      <Bird x={130} y={90} dur={24} delay={6} />
      {/* Qutub Minar — tapering tower */}
      <g fill="#c2570f" stroke="#9a4409" strokeWidth={1.5}>
        <path d="M282 260 L318 260 L312 90 L288 90 Z" />
        {/* balconies */}
        {[130, 165, 200, 232].map((y, i) => (
          <rect key={i} x={284 - i * 0} y={y} width={32 + (3 - i) * 4} height={7} rx={2} fill="#e07a2b" />
        ))}
        {/* fluting lines */}
        {[294, 300, 306].map((x) => (
          <line key={x} x1={x} y1={95} x2={x} y2={255} stroke="#9a4409" strokeWidth={1} opacity={0.5} />
        ))}
        <circle cx={300} cy={86} r={6} fill="#e07a2b" />
      </g>
      {/* iron pillar */}
      <rect x={200} y={210} width={6} height={50} rx={2} fill="#334155" />
    </>
  );
}

function RuinsScene() {
  return (
    <>
      <Sun cx={110} cy={68} color="#f59e0b" />
      <Bird x={380} y={50} dur={17} delay={2} />
      {/* boulders */}
      <g fill="#d6a35c" stroke="#b5813d" strokeWidth={1.5}>
        <ellipse cx={110} cy={250} rx={70} ry={40} />
        <ellipse cx={150} cy={210} rx={34} ry={28} />
        <ellipse cx={500} cy={252} rx={80} ry={44} />
        <ellipse cx={470} cy={214} rx={30} ry={24} />
      </g>
      {/* stone chariot */}
      <g fill="#e7c58b" stroke="#b5813d" strokeWidth={1.5}>
        <rect x={268} y={200} width={64} height={44} rx={3} />
        <path d="M268 200 Q300 176 332 200 Z" />
        {[280, 296, 312].map((x) => (
          <rect key={x} x={x} y={206} width={6} height={34} fill="#c99b57" />
        ))}
      </g>
      {/* rotating wheels */}
      {[280, 320].map((cx) => (
        <g key={cx} className="anim-spin-slow" style={{ transformOrigin: `${cx}px 250px`, animationDuration: '18s' }}>
          <circle cx={cx} cy={250} r={13} fill="none" stroke="#8a5a24" strokeWidth={3} />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={cx}
                y1={250}
                x2={cx + Math.cos(a) * 12}
                y2={250 + Math.sin(a) * 12}
                stroke="#8a5a24"
                strokeWidth={2}
              />
            );
          })}
        </g>
      ))}
    </>
  );
}

function PalaceScene() {
  return (
    <>
      <Stars count={30} />
      <circle cx={90} cy={70} r={22} fill="#fde68a" className="anim-glow" />
      {/* palace silhouette */}
      <g fill="#4c1d95" stroke="#6d28d9" strokeWidth={1.5}>
        <rect x={180} y={170} width={240} height={90} rx={4} />
        {[210, 300, 390].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={140} width={44} height={40} rx={3} />
            <path d={`M${x - 26} 140 Q${x} 104 ${x + 26} 140 Z`} />
            <rect x={x - 3} y={92} width={6} height={16} rx={2} />
          </g>
        ))}
        {[150, 450].map((x) => (
          <g key={x}>
            <rect x={x - 12} y={158} width={24} height={102} rx={3} />
            <path d={`M${x - 14} 158 Q${x} 132 ${x + 14} 158 Z`} />
          </g>
        ))}
      </g>
      {/* twinkling illumination bulbs traced along the roofline */}
      <g>
        {Array.from({ length: 40 }).map((_, i) => {
          const x = 150 + i * 7.6;
          const y = 168 + Math.sin(i) * 2;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={2.2}
              fill="#fef08a"
              className="anim-twinkle"
              style={{ animationDelay: `${(i % 7) * 0.25}s` }}
            />
          );
        })}
        {[210, 300, 390].map((x, i) => (
          <circle key={x} cx={x} cy={98} r={2.6} fill="#fde047" className="anim-twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </g>
    </>
  );
}

function FortScene() {
  return (
    <>
      <Sun cx={500} cy={68} color="#34d399" />
      {/* floating lanterns */}
      {[160, 250, 360, 440].map((x, i) => (
        <g
          key={x}
          className="anim-float-up"
          style={{ animationDuration: `${6 + i}s`, animationDelay: `${i * 1.3}s`, transformBox: 'fill-box' }}
        >
          <circle cx={x} cy={250} r={5} fill="#fca5a5" opacity={0.9} />
          <circle cx={x} cy={250} r={9} fill="#fecaca" opacity={0.35} />
        </g>
      ))}
      {/* Charminar */}
      <g fill="#e2d3b8" stroke="#b9a67f" strokeWidth={1.5}>
        <rect x={230} y={175} width={140} height={85} rx={4} />
        {/* four arches */}
        <path d="M255 260 L255 214 Q272 190 289 214 L289 260 Z" fill="#b9a67f" />
        <path d="M311 260 L311 214 Q328 190 345 214 L345 260 Z" fill="#b9a67f" />
        {/* four minarets */}
        {[232, 368].map((x) => (
          <g key={x}>
            <rect x={x - 7} y={120} width={14} height={140} rx={3} />
            <path d={`M${x - 9} 120 Q${x} 96 ${x + 9} 120 Z`} />
            <rect x={x - 2} y={84} width={4} height={14} rx={2} />
            <rect x={x - 12} y={168} width={24} height={5} rx={2} fill="#cdb994" />
          </g>
        ))}
        {/* central clock/dome */}
        <path d="M300 178 Q283 162 300 150 Q317 162 300 178 Z" />
      </g>
    </>
  );
}

const SCENES: Record<AnimationKind, () => React.ReactElement> = {
  taj: TajScene,
  sea: SeaScene,
  tower: TowerScene,
  ruins: RuinsScene,
  palace: PalaceScene,
  fort: FortScene,
};

const BACKDROPS: Record<AnimationKind, string> = {
  taj: 'from-rose-100 via-amber-50 to-sky-100',
  sea: 'from-sky-200 via-cyan-100 to-blue-100',
  tower: 'from-orange-100 via-amber-50 to-yellow-50',
  ruins: 'from-amber-100 via-orange-50 to-rose-50',
  palace: 'from-indigo-900 via-purple-800 to-slate-900',
  fort: 'from-emerald-100 via-teal-50 to-cyan-100',
};

export function AnimatedScene({ kind, className = '' }: Props) {
  const Scene = SCENES[kind];
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-b ${BACKDROPS[kind]} ${className}`}>
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <Scene />
        {/* ground line */}
        <rect x={0} y={260} width={600} height={40} fill="rgba(0,0,0,0.06)" />
      </svg>
    </div>
  );
}
