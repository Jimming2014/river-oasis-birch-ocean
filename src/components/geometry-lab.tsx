import { useState } from "react";

type Shape = "chu-nhat" | "tron" | "tam-giac";

export function GeometryLab() {
  const [shape, setShape] = useState<Shape>("chu-nhat");
  const [w, setW] = useState(8);
  const [h, setH] = useState(5);
  const [r, setR] = useState(4);
  const [x, setX] = useState(5);
  const [y, setY] = useState(6);
  const [z, setZ] = useState(7);

  const triOk = x + y > z && x + z > y && y + z > x;
  const periRect = 2 * (w + h);
  const areaRect = w * h;
  const diag = Math.round(Math.sqrt(w * w + h * h) * 10) / 10;
  const circ = Math.round(2 * 3.14 * r * 10) / 10;
  const areaCircle = Math.round(3.14 * r * r * 10) / 10;
  const periTri = x + y + z;
  const s = periTri / 2;
  const areaTri = triOk ? Math.round(Math.sqrt(s * (s - x) * (s - y) * (s - z)) * 10) / 10 : 0;

  return (
    <div>
      <div className="mt-3 flex flex-wrap gap-2">
        {(
          [
            ["chu-nhat", "Chữ nhật"],
            ["tron", "Đường tròn"],
            ["tam-giac", "Tam giác"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setShape(id)}
            className={`tap rounded-xl px-3 text-sm ring-1 ${shape === id ? "bg-ink text-surface ring-ink" : "bg-bg ring-line"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-sky-soft p-3 ring-1 ring-line">
        <svg viewBox="0 0 280 160" className="h-44 w-full">
          {shape === "chu-nhat" && (
            <rect x={40} y={30} width={w * 16} height={h * 14} className="fill-gold-soft stroke-teal" strokeWidth="3" />
          )}
          {shape === "tron" && <circle cx="140" cy="80" r={r * 12} fill="#dceafb" stroke="#0f6e6b" strokeWidth="3" />}
          {shape === "tam-giac" && triOk && <polygon points={trianglePoints(x, y, z)} fill="#f3e2d6" stroke="#d4652f" strokeWidth="3" />}
          {shape === "tam-giac" && !triOk && (
            <text x="140" y="84" textAnchor="middle" fill="#a33b32" fontSize="14">
              Ba cạnh không lập thành tam giác
            </text>
          )}
        </svg>
      </div>

      {shape === "chu-nhat" && (
        <>
          <Range label={`Dài = ${w}`} min={2} max={12} value={w} onChange={setW} />
          <Range label={`Rộng = ${h}`} min={2} max={8} value={h} onChange={setH} />
          <Facts lines={[`Chu vi = ${periRect}`, `Diện tích = ${areaRect}`, `Đường chéo ≈ ${diag}`]} />
        </>
      )}
      {shape === "tron" && (
        <>
          <Range label={`Bán kính r = ${r}`} min={1} max={6} value={r} onChange={setR} />
          <Facts lines={[`Chu vi ≈ ${circ} (π ≈ 3,14)`, `Diện tích ≈ ${areaCircle}`]} />
        </>
      )}
      {shape === "tam-giac" && (
        <>
          <Range label={`Cạnh a = ${x}`} min={2} max={12} value={x} onChange={setX} />
          <Range label={`Cạnh b = ${y}`} min={2} max={12} value={y} onChange={setY} />
          <Range label={`Cạnh c = ${z}`} min={2} max={12} value={z} onChange={setZ} />
          <Facts
            lines={
              triOk
                ? [`Chu vi = ${periTri}`, `Diện tích ≈ ${areaTri} (công thức Heron)`, kindOf(x, y, z)]
                : ["Tổng hai cạnh phải lớn hơn cạnh còn lại."]
            }
          />
        </>
      )}
    </div>
  );
}

function trianglePoints(a: number, b: number, c: number) {
  const scale = 12;
  const x1 = 40;
  const y1 = 130;
  const x2 = 40 + c * scale;
  const y2 = 130;
  const cos = (b * b + c * c - a * a) / (2 * b * c);
  const clamped = Math.max(-1, Math.min(1, cos));
  const ang = Math.acos(clamped);
  const x3 = 40 + b * scale * Math.cos(ang);
  const y3 = 130 - b * scale * Math.sin(ang);
  return `${x1},${y1} ${x2},${y2} ${x3},${y3}`;
}

function kindOf(a: number, b: number, c: number) {
  const sides = [a, b, c].sort((p, q) => p - q);
  const [u, v, w] = sides;
  const right = Math.abs(u * u + v * v - w * w) < 0.2;
  const iso = a === b || b === c || a === c;
  if (right && iso) return "Tam giác vuông cân";
  if (right) return "Tam giác vuông";
  if (a === b && b === c) return "Tam giác đều";
  if (iso) return "Tam giác cân";
  return "Tam giác thường";
}

function Range({ label, min, max, value, onChange }: { label: string; min: number; max: number; value: number; onChange: (n: number) => void }) {
  return (
    <label className="mt-3 block text-sm">
      {label}
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 block w-full accent-teal" />
    </label>
  );
}

function Facts({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-3 space-y-1 text-sm">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}
