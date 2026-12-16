export function Scene({ kind }: { kind: "python" | "ly" | "hoa" | "anh" | "dia" | "hero" | "toan" }) {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden>
      <rect width="320" height="180" rx="18" fill={fill[kind]} />
      {kind === "python" && <PythonArt />}
      {kind === "ly" && <PhysicsArt />}
      {kind === "hoa" && <ChemArt />}
      {kind === "anh" && <EnglishArt />}
      {kind === "dia" && <GeoArt />}
      {kind === "hero" && <HeroArt />}
      {kind === "toan" && <MathArt />}
    </svg>
  );
}

const fill = {
  python: "#134e4a",
  ly: "#1d4e89",
  hoa: "#9a3412",
  anh: "#854d0e",
  dia: "#166534",
  hero: "#0f6e6b",
  toan: "#6d28d9",
};

function PythonArt() {
  return (
    <>
      <rect x="28" y="36" width="150" height="108" rx="12" fill="#fffdf8" />
      <rect x="42" y="52" width="78" height="8" rx="4" fill="#0f6e6b" />
      <rect x="42" y="70" width="110" height="8" rx="4" fill="#e2a23a" />
      <rect x="42" y="88" width="64" height="8" rx="4" fill="#d4652f" />
      <rect x="42" y="106" width="96" height="8" rx="4" fill="#3c7fd4" />
      <circle cx="230" cy="78" r="42" fill="#e2a23a" />
      <rect x="206" y="108" width="78" height="36" rx="10" fill="#fffdf8" />
      <circle cx="224" cy="126" r="6" fill="#d4652f" />
      <circle cx="246" cy="126" r="6" fill="#0f6e6b" />
    </>
  );
}

function PhysicsArt() {
  return (
    <>
      <rect x="24" y="118" width="180" height="10" rx="5" fill="#fffdf8" />
      <rect x="48" y="86" width="70" height="32" rx="8" fill="#e2a23a" />
      <circle cx="62" cy="132" r="12" fill="#1c1915" />
      <circle cx="104" cy="132" r="12" fill="#1c1915" />
      <circle cx="230" cy="70" r="28" fill="#f8ebc8" />
      <path d="M230 46 v48 M206 70 h48" stroke="#e2a23a" strokeWidth="6" />
      <rect x="188" y="112" width="84" height="28" rx="8" fill="#fffdf8" />
    </>
  );
}

function ChemArt() {
  return (
    <>
      <path d="M70 28 h36 v42 l28 62 a28 28 0 0 1-92 0 l28-62 z" fill="#fffdf8" />
      <path d="M58 104 h60 l-8 28 a22 22 0 0 1-44 0 z" fill="#7dd3c7" />
      <circle cx="210" cy="70" r="34" fill="none" stroke="#f8ebc8" strokeWidth="6" />
      <circle cx="210" cy="70" r="8" fill="#f8ebc8" />
      <circle cx="248" cy="118" r="22" fill="#f8ebc8" />
      <rect x="168" y="128" width="90" height="16" rx="8" fill="#fffdf8" />
    </>
  );
}

function EnglishArt() {
  return (
    <>
      <rect x="28" y="40" width="120" height="100" rx="10" fill="#fffdf8" />
      <rect x="44" y="58" width="88" height="64" rx="8" fill="#f8ebc8" />
      <circle cx="88" cy="90" r="16" fill="#d4652f" />
      <path d="M170 96c28-36 78-36 96 4 8 22-8 46-40 46h-28c-18 0-32-16-28-50z" fill="#fffdf8" />
      <rect x="196" y="118" width="70" height="22" rx="11" fill="#3c7fd4" />
    </>
  );
}

function GeoArt() {
  return (
    <>
      <path d="M20 130 C70 90 90 150 140 112 C180 84 200 140 250 100 C280 78 300 120 310 128 L310 160 L20 160 Z" fill="#34d399" />
      <path d="M40 118 C90 70 120 96 150 78 C190 54 230 96 280 70" fill="none" stroke="#3c7fd4" strokeWidth="8" />
      <circle cx="214" cy="58" r="22" fill="#f8ebc8" />
      <path d="M214 36 v10 M214 70 v10 M192 58 h10 M226 58 h10" stroke="#e2a23a" strokeWidth="4" />
    </>
  );
}

function MathArt() {
  return (
    <>
      <rect x="28" y="36" width="120" height="108" rx="12" fill="#fffdf8" />
      <path d="M48 78 H96 M72 54 V102" stroke="#6d28d9" strokeWidth="8" strokeLinecap="round" />
      <circle cx="214" cy="78" r="36" fill="none" stroke="#f8ebc8" strokeWidth="10" />
      <path d="M188 130 H250" stroke="#e2a23a" strokeWidth="8" strokeLinecap="round" />
    </>
  );
}

function HeroArt() {
  return (
    <>
      <circle cx="250" cy="46" r="22" fill="#f8ebc8" />
      <rect x="28" y="48" width="92" height="78" rx="12" fill="#fffdf8" />
      <rect x="134" y="70" width="70" height="70" rx="35" fill="#e2a23a" />
      <rect x="214" y="86" width="78" height="54" rx="12" fill="#3c7fd4" />
      <rect x="36" y="138" width="250" height="12" rx="6" fill="#fffdf8" opacity="0.7" />
    </>
  );
}
