import { useMemo, useState } from "react";
import { CAT_CLASS, CATEGORY_LABEL, ELEMENTS, shellsOf, type ElementInfo } from "@/data/elements";

export function PeriodicLab() {
  const [z, setZ] = useState(8);
  const el = ELEMENTS.find((e) => e.z === z) ?? ELEMENTS[0];
  const byPos = useMemo(() => {
    const map = new Map<string, ElementInfo>();
    for (const item of ELEMENTS) map.set(`${item.row}-${item.col}`, item);
    return map;
  }, []);

  return (
    <div className="mt-4 space-y-4">
      <AtomModel el={el} />
      <div className="overflow-x-auto rounded-[var(--radius-card)] bg-surface p-3 ring-1 ring-line">
        <p className="mb-2 text-sm font-medium">Bảng tuần hoàn · 118 nguyên tố</p>
        <div className="grid min-w-[720px] grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
          {Array.from({ length: 7 * 18 }, (_, i) => {
            const row = Math.floor(i / 18) + 1;
            const col = (i % 18) + 1;
            if (row === 6 && col === 3) return <Marker key={`m-${i}`} label="57–71" />;
            if (row === 7 && col === 3) return <Marker key={`m-${i}`} label="89–103" />;
            const item = byPos.get(`${row}-${col}`);
            if (!item) return <span key={`gap-${i}`} />;
            return <Cell key={`z-${item.z}`} item={item} active={item.z === el.z} onPick={() => setZ(item.z)} />;
          })}
        </div>
        <p className="mb-1 mt-3 text-xs text-muted">Họ lantan</p>
        <div className="grid min-w-[720px] grid-cols-[repeat(15,minmax(0,1fr))] gap-1">
          {ELEMENTS.filter((e) => e.row === 8).map((item) => (
            <Cell key={`lan-${item.z}`} item={item} active={item.z === el.z} onPick={() => setZ(item.z)} />
          ))}
        </div>
        <p className="mb-1 mt-3 text-xs text-muted">Họ actini</p>
        <div className="grid min-w-[720px] grid-cols-[repeat(15,minmax(0,1fr))] gap-1">
          {ELEMENTS.filter((e) => e.row === 9).map((item) => (
            <Cell key={`lan-${item.z}`} item={item} active={item.z === el.z} onPick={() => setZ(item.z)} />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(CATEGORY_LABEL) as Array<keyof typeof CATEGORY_LABEL>).map((cat) => (
            <li key={cat} className={`rounded-full px-2 py-1 text-xs ${CAT_CLASS[cat]}`}>
              {CATEGORY_LABEL[cat]}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Cell({ item, active, onPick }: { item: ElementInfo; active: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className={`rounded-md px-0.5 py-1 text-center leading-none ring-1 ring-black/10 ${CAT_CLASS[item.cat]} ${active ? "outline-2 outline-offset-1 outline-ink" : ""}`}
    >
      <span className="block text-[9px] opacity-80">{item.z}</span>
      <span className="block text-xs font-semibold">{item.sym}</span>
    </button>
  );
}

function Marker({ label }: { label: string }) {
  return (
    <span className="flex items-center justify-center rounded-md bg-gold-soft text-[9px] font-medium text-ink ring-1 ring-line">
      {label}
    </span>
  );
}

function AtomModel({ el }: { el: ElementInfo }) {
  const shells = shellsOf(el.z);
  const neutrons = Math.max(0, Math.round(el.mass) - el.z);
  return (
    <section className="grid gap-3 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line md:grid-cols-[220px_1fr]">
      <svg viewBox="0 0 220 220" className="mx-auto h-52 w-52">
        <circle cx="110" cy="110" r="22" fill="#1c1915" />
        <text x="110" y="108" textAnchor="middle" fill="#fffdf8" fontSize="11">
          {el.z}p
        </text>
        <text x="110" y="122" textAnchor="middle" fill="#f8ebc8" fontSize="10">
          {neutrons}n
        </text>
        {shells.map((count, index) => {
          const r = 36 + index * 16;
          const shown = Math.min(count, 12);
          return (
            <g key={r} style={{ transformOrigin: "110px 110px", animation: `spin ${12 + index * 4}s linear infinite` }}>
              <circle cx="110" cy="110" r={r} fill="none" stroke="#0f6e6b" strokeOpacity="0.35" />
              {Array.from({ length: shown }, (_, i) => {
                const a = (i / shown) * Math.PI * 2;
                const x = 110 + r * Math.cos(a);
                const y = 110 + r * Math.sin(a);
                return <circle key={i} cx={x} cy={y} r="3.2" fill={i % 2 ? "#d4652f" : "#3c7fd4"} />;
              })}
            </g>
          );
        })}
      </svg>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{CATEGORY_LABEL[el.cat]}</p>
        <h2 className="text-2xl font-semibold">
          {el.name} <span className="text-teal">{el.sym}</span>
        </h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li>Số hiệu nguyên tử Z = {el.z}</li>
          <li>Khối lượng nguyên tử gần đúng: {el.mass}</li>
          <li>Số proton = số electron = {el.z} (nguyên tử trung hòa)</li>
          <li>Số nơtron gần đúng: {neutrons}</li>
          <li>Lớp vỏ mô hình: {shells.join(" · ")} electron</li>
          <li>Electron lớp ngoài (theo mô hình này): {shells[shells.length - 1]}</li>
        </ul>
        <p className="mt-2 text-xs text-muted">
          Vòng electron là mô hình trực quan cho THCS, không phải cấu hình orbital thật. Nếu một lớp có hơn 12 electron, hình chỉ vẽ 12 chấm và số đầy đủ nằm ở dòng “lớp vỏ”.
        </p>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
