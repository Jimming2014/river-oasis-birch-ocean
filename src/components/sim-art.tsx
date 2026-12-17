import type { ReactNode } from "react";

export type Lab = "vantoc" | "ohm" | "khoi-luong" | "luc" | "ap-suat" | "cong";

export function SimArt({
  lab,
  s,
  t,
  u,
  r,
  m,
  vol,
  force,
  massKg,
  area,
  push,
}: {
  lab: Lab;
  s: number;
  t: number;
  u: number;
  r: number;
  m: number;
  vol: number;
  force: number;
  massKg: number;
  area: number;
  push: number;
}) {
  if (lab === "vantoc") {
    const v = s / t;
    const seconds = Math.max(1.4, 9 - v / 4);
    return (
      <Stage caption={`${s} m trong ${t} s`}>
        <div className="absolute inset-x-4 bottom-5 h-1.5 rounded-full bg-ink/15" />
        <div className="sim-track absolute inset-x-3 bottom-6">
          <div className="drive" style={{ animationDuration: `${seconds}s` }}>
            <Car />
          </div>
        </div>
      </Stage>
    );
  }
  if (lab === "ohm") {
    const glow = Math.min(1, (u / r) / 6);
    return (
      <Stage caption={`U = ${u} V · R = ${r} Ω`}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 42%, rgba(226,162,58,${0.15 + glow * 0.75}), transparent 55%)` }} />
        <Bulb glow={glow} />
      </Stage>
    );
  }
  if (lab === "khoi-luong") {
    const density = m / vol;
    const level = Math.min(86, 18 + density * 28);
    return (
      <Stage caption={`${m} g trong ${vol} cm³`}>
        <Beaker level={level} dense={Math.min(1, density / 3)} />
      </Stage>
    );
  }
  if (lab === "luc") {
    const a = force / massKg;
    return (
      <Stage caption={`F = ${force} N · m = ${massKg} kg`}>
        <div className="sim-track absolute inset-x-3 bottom-8">
          <div className="drive" style={{ animationDuration: `${Math.max(1.6, 6 - a / 6)}s` }}>
            <Block wide={18 + massKg} />
          </div>
        </div>
        <Arrow length={30 + force} />
      </Stage>
    );
  }
  if (lab === "ap-suat") {
    const width = 28 + area * 16;
    return (
      <Stage caption={`F = ${force} N · S = ${area} m²`}>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ width }}>
          <div className="mx-auto mb-1 h-8 rounded-t-md bg-clay" style={{ width: 18 + force / 4 }} />
          <div className="h-3 rounded-sm bg-ink" />
        </div>
      </Stage>
    );
  }
  const work = push * s;
  return (
    <Stage caption={`F = ${push} N · s = ${s} m`}>
      <div className="absolute inset-x-6 bottom-6 h-1.5 rounded-full bg-teal/30" />
      <div className="absolute bottom-8 h-8 rounded-md bg-gold" style={{ left: `${8 + Math.min(70, s)}%`, width: 36 }} />
      <div className="absolute top-4 right-4 text-xs font-medium text-teal">A ≈ {Math.round(work)} J</div>
    </Stage>
  );
}

function Stage({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="relative mt-4 h-36 overflow-hidden rounded-xl bg-sky-soft ring-1 ring-line">
      {children}
      <p className="absolute bottom-1 left-3 text-xs text-ink/80">{caption}</p>
      <style>{`.sim-track{container-type:inline-size;height:36px} @keyframes drive { from { transform: translate3d(0,0,0); } to { transform: translate3d(calc(100cqw - 5.5rem),0,0); } } .drive { width:max-content; animation-name: drive; animation-timing-function: linear; animation-iteration-count: infinite; will-change: transform; }`}</style>
    </div>
  );
}

function Car() {
  return (
    <svg width="78" height="36" viewBox="0 0 78 36" aria-hidden>
      <rect x="8" y="14" width="58" height="14" rx="4" fill="#d4652f" />
      <path d="M20 14 L30 4 H52 L62 14" fill="#3c7fd4" />
      <circle cx="22" cy="28" r="6" fill="#1c1915" />
      <circle cx="54" cy="28" r="6" fill="#1c1915" />
    </svg>
  );
}

function Bulb({ glow }: { glow: number }) {
  return (
    <svg className="absolute left-1/2 top-4 -translate-x-1/2" width="72" height="100" viewBox="0 0 72 100" aria-hidden>
      <circle cx="36" cy="34" r="26" fill="#f8ebc8" opacity={0.35 + glow * 0.65} />
      <circle cx="36" cy="34" r="16" fill="#e2a23a" opacity={0.4 + glow * 0.6} />
      <rect x="26" y="58" width="20" height="16" rx="3" fill="#6b645c" />
      <rect x="30" y="74" width="12" height="10" fill="#1c1915" />
    </svg>
  );
}

function Beaker({ level, dense }: { level: number; dense: number }) {
  return (
    <svg className="absolute left-1/2 top-3 -translate-x-1/2" width="90" height="110" viewBox="0 0 90 110" aria-hidden>
      <path d="M22 8 H68 V20 L78 100 H12 L22 20 Z" fill="none" stroke="#0f6e6b" strokeWidth="4" />
      <path d={`M20 ${108 - level} L70 ${108 - level} L76 100 H14 Z`} fill="#0f6e6b" opacity={0.25 + dense * 0.6} />
    </svg>
  );
}

function Block({ wide }: { wide: number }) {
  return <div className="h-8 rounded-md bg-clay" style={{ width: wide }} />;
}

function Arrow({ length }: { length: number }) {
  return (
    <div className="absolute left-6 top-6 h-1.5 rounded-full bg-ink" style={{ width: Math.min(160, length) }}>
      <span className="absolute -right-1 -top-1 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-ink" />
    </div>
  );
}
