import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Scene } from "@/components/scenes";
import { Shell } from "@/components/shell";
import { SimArt, type Lab } from "@/components/sim-art";
import { celebrate } from "@/lib/celebrate";
import { award, emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";

export const Route = createFileRoute("/ly")({ component: PhysicsPage });

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

function PhysicsPage() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [lab, setLab] = useState<Lab>("vantoc");
  const [s, setS] = useState(120);
  const [t, setT] = useState(40);
  const [u, setU] = useState(12);
  const [r, setR] = useState(4);
  const [m, setM] = useState(250);
  const [v, setV] = useState(100);
  const [guess, setGuess] = useState("");
  const [note, setNote] = useState("");
  const [hits, setHits] = useState(0);
  const [force, setForce] = useState(20);
  const [massKg, setMassKg] = useState(4);
  const [area, setArea] = useState(2);
  const [push, setPush] = useState(30);

  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);

  const answer = useMemo(() => {
    if (lab === "vantoc") return round1(s / t);
    if (lab === "ohm") return round1(u / r);
    if (lab === "luc") return round1(force / massKg);
    if (lab === "ap-suat") return round1(force / area);
    if (lab === "cong") return round1(push * Math.min(s, 40));
    return round1(m / v);
  }, [lab, s, t, u, r, m, v, force, massKg, area, push]);

  function check() {
    const n = Number(guess.replace(",", "."));
    if (!Number.isFinite(n)) {
      setNote("Hãy nhập một số. Dấu phẩy hoặc dấu chấm đều được.");
      return;
    }
    if (Math.abs(n - answer) < 0.15) {
      const nextHits = hits + 1;
      setNote(`Đúng. Kết quả là ${answer}.`);
      setHits(nextHits);
      celebrate();
      setProgress((prev) => award(prev, 8, nextHits >= 5 ? "ly-8" : undefined));
    } else {
      setNote("Chưa khớp. Nhìn hình mô phỏng và công thức rồi tính lại — đáp án chưa hiện.");
    }
  }

  return (
    <Shell progress={progress}>
      <main>
        <div className="mb-4 overflow-hidden rounded-[var(--radius-card)]">
          <div className="grid items-center bg-sky text-surface md:grid-cols-[1fr_280px]">
            <div className="p-4">
              <p className="text-xs font-medium text-gold-soft">Vật lý</p>
              <h1 className="text-xl font-semibold">Phòng thí nghiệm Lý</h1>
              <p className="mt-1 text-sm text-surface/85">Kéo thông số, hình minh họa đổi theo, rồi tự tính. Đúng {hits} lần ở phiên này.</p>
            </div>
            <div className="h-36 md:h-44">
              <Scene kind="ly" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ["vantoc", "Vận tốc"],
              ["ohm", "Định luật Ohm"],
              ["khoi-luong", "Khối lượng riêng"],
              ["luc", "Lực và gia tốc"],
              ["ap-suat", "Áp suất"],
              ["cong", "Công cơ học"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setLab(id);
                setGuess("");
                setNote("");
              }}
              className={`tap rounded-xl px-3 text-sm ring-1 ${lab === id ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <section className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
          {lab === "vantoc" && (
            <>
              <p className="text-sm text-muted">Công thức: v = s / t</p>
              <Slider label={`Quãng đường s = ${s} m`} min={10} max={500} value={s} onChange={setS} />
              <Slider label={`Thời gian t = ${t} s`} min={1} max={120} value={t} onChange={setT} />
            </>
          )}
          {lab === "ohm" && (
            <>
              <p className="text-sm text-muted">Công thức: I = U / R</p>
              <Slider label={`Hiệu điện thế U = ${u} V`} min={1} max={24} value={u} onChange={setU} />
              <Slider label={`Điện trở R = ${r} Ω`} min={1} max={20} value={r} onChange={setR} />
            </>
          )}
          {lab === "khoi-luong" && (
            <>
              <p className="text-sm text-muted">Công thức: D = m / V (g/cm³)</p>
              <Slider label={`Khối lượng m = ${m} g`} min={10} max={800} value={m} onChange={setM} />
              <Slider label={`Thể tích V = ${v} cm³`} min={10} max={400} value={v} onChange={setV} />
            </>
          )}
          {lab === "luc" && (
            <>
              <p className="text-sm text-muted">Công thức: a = F / m</p>
              <Slider label={`Lực F = ${force} N`} min={2} max={80} value={force} onChange={setForce} />
              <Slider label={`Khối lượng m = ${massKg} kg`} min={1} max={20} value={massKg} onChange={setMassKg} />
            </>
          )}
          {lab === "ap-suat" && (
            <>
              <p className="text-sm text-muted">Công thức: p = F / S</p>
              <Slider label={`Lực nén F = ${force} N`} min={2} max={80} value={force} onChange={setForce} />
              <Slider label={`Diện tích S = ${area} m²`} min={1} max={10} value={area} onChange={setArea} />
            </>
          )}
          {lab === "cong" && (
            <>
              <p className="text-sm text-muted">Công thức: A = F × s</p>
              <Slider label={`Lực kéo F = ${push} N`} min={5} max={100} value={push} onChange={setPush} />
              <Slider label={`Quãng đường s = ${Math.min(s, 40)} m`} min={1} max={40} value={Math.min(s, 40)} onChange={setS} />
            </>
          )}
          <SimArt lab={lab} s={s} t={t} u={u} r={r} m={m} vol={v} force={force} massKg={massKg} area={area} push={push} />
          <label className="mt-4 block text-sm font-medium" htmlFor="guess">
            {promptFor(lab)}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <input id="guess" inputMode="decimal" value={guess} onChange={(e) => setGuess(e.target.value)} className="tap w-36 rounded-xl bg-bg px-3 ring-1 ring-line" />
            <button type="button" onClick={check} className="tap rounded-xl bg-teal px-4 font-medium text-surface">
              Kiểm tra
            </button>
          </div>
          {note && <p className="mt-3 text-sm font-medium">{note}</p>}
        </section>
      </main>
    </Shell>
  );
}

function promptFor(lab: Lab) {
  if (lab === "vantoc") return "Vận tốc v (m/s) là bao nhiêu?";
  if (lab === "ohm") return "Cường độ dòng điện I (A) là bao nhiêu?";
  if (lab === "luc") return "Gia tốc a (m/s²) là bao nhiêu?";
  if (lab === "ap-suat") return "Áp suất p (N/m²) là bao nhiêu?";
  if (lab === "cong") return "Công A (J) là bao nhiêu?";
  return "Khối lượng riêng D (g/cm³) là bao nhiêu?";
}

function Slider({ label, min, max, value, onChange }: { label: string; min: number; max: number; value: number; onChange: (n: number) => void }) {
  return (
    <label className="mt-3 block text-sm">
      {label}
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 block w-full accent-teal" />
    </label>
  );
}
