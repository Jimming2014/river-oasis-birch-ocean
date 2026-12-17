import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PeriodicLab } from "@/components/periodic";
import { Scene } from "@/components/scenes";
import { Shell } from "@/components/shell";
import { celebrate } from "@/lib/celebrate";
import { award, emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";

export const Route = createFileRoute("/hoa")({ component: ChemPage });

const ATOMS = [
  { name: "Hiđro", symbol: "H", z: 1, mass: 1, outer: 1 },
  { name: "Heli", symbol: "He", z: 2, mass: 4, outer: 2 },
  { name: "Cacbon", symbol: "C", z: 6, mass: 12, outer: 4 },
  { name: "Nitơ", symbol: "N", z: 7, mass: 14, outer: 5 },
  { name: "Oxi", symbol: "O", z: 8, mass: 16, outer: 6 },
  { name: "Natri", symbol: "Na", z: 11, mass: 23, outer: 1 },
  { name: "Clo", symbol: "Cl", z: 17, mass: 35, outer: 7 },
];

const REACTIONS = [
  { q: "Kim loại + axit loãng thường tạo ra muối và chất nào?", a: "Khí hiđro", options: ["Khí hiđro", "Khí oxi", "Muối ăn sẵn"] },
  { q: "Axit + bazơ tạo ra muối và…", a: "Nước", options: ["Nước", "Khí cacbonic", "Kim loại"] },
  { q: "Oxi hóa hoàn toàn cacbon tạo khí nào?", a: "Cacbon đioxit", options: ["Cacbon đioxit", "Hiđro", "Amoniac"] },
  { q: "Nguyên tố nào có 1 electron lớp ngoài trong danh sách này?", a: "Natri", options: ["Natri", "Oxi", "Heli"] },
];

function ChemPage() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [tab, setTab] = useState<"atom" | "bang" | "dd" | "pu">("bang");
  const [atom, setAtom] = useState(0);
  const [protons, setProtons] = useState(8);
  const [massSolute, setMassSolute] = useState(20);
  const [volume, setVolume] = useState(100);
  const [guess, setGuess] = useState("");
  const [note, setNote] = useState("");
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);

  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);

  const el = ATOMS[atom];
  const electrons = protons;
  const neutrons = Math.max(0, el.mass - protons);
  const conc = Math.round((massSolute / volume) * 1000) / 10;

  function score(xp: number, badge?: string) {
    setProgress((prev) => award(prev, xp, badge));
  }

  function checkAtom() {
    const n = Number(guess);
    if (n === el.outer) {
      setNote(`Đúng. ${el.name} có ${el.outer} electron lớp ngoài.`);
      celebrate();
      score(8);
    } else {
      setNote("Chưa đúng. Nhìn cấu hình đơn giản trên thẻ rồi đếm electron lớp ngoài — đáp án chưa hiện.");
    }
  }

  function checkConc() {
    const n = Number(guess.replace(",", "."));
    if (!Number.isFinite(n)) {
      setNote("Nhập số nồng độ (g/100 ml).");
      return;
    }
    const expected = Math.round((massSolute / volume) * 1000) / 10;
    if (Math.abs(n - expected) < 0.2) {
      setNote(`Đúng. C = ${expected} g/100 ml.`);
      celebrate();
      score(8);
    } else {
      setNote("Chưa khớp. C = khối lượng chất tan chia thể tích, rồi đổi về g/100 ml.");
    }
  }

  const reaction = REACTIONS[qIndex % REACTIONS.length];

  return (
    <Shell progress={progress}>
      <main>
        <div className="mb-4 overflow-hidden rounded-[var(--radius-card)]">
          <div className="grid items-center bg-clay text-surface md:grid-cols-[1fr_280px]">
            <div className="p-4">
              <p className="text-xs font-medium text-gold-soft">Hóa học</p>
              <h1 className="text-xl font-semibold">Phòng thí nghiệm Hóa</h1>
              <p className="mt-1 text-sm text-surface/85">Đổi thông số và quan sát. Đúng {correct} câu phản ứng ở phiên này.</p>
            </div>
            <div className="h-36 md:h-44">
              <Scene kind="hoa" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ["bang", "Bảng tuần hoàn"],
              ["atom", "Nguyên tử"],
              ["dd", "Nồng độ"],
              ["pu", "Phản ứng"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setNote("");
                setGuess("");
                setPicked(null);
              }}
              className={`tap rounded-xl px-3 text-sm ring-1 ${tab === id ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "bang" && <PeriodicLab />}

        {tab === "atom" && (
          <section className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
            <div className="flex flex-wrap gap-2">
              {ATOMS.map((a, i) => (
                <button
                  key={a.symbol}
                  type="button"
                  onClick={() => {
                    setAtom(i);
                    setProtons(a.z);
                    setNote("");
                    setGuess("");
                  }}
                  className={`rounded-full px-3 py-2 text-sm ring-1 ${i === atom ? "bg-ink text-surface ring-ink" : "bg-bg ring-line"}`}
                >
                  {a.symbol}
                </button>
              ))}
            </div>
            <p className="mt-4 text-lg font-semibold">
              {el.name} ({el.symbol})
            </p>
            <label className="mt-2 block text-sm">
              Số proton giả định: {protons}
              <input
                type="range"
                min={1}
                max={20}
                value={protons}
                onChange={(e) => setProtons(Number(e.target.value))}
                className="mt-1 block w-full accent-teal"
              />
            </label>
            <ul className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
              <li className="rounded-xl bg-bg p-2 ring-1 ring-line">
                <span className="block text-xs text-muted">Proton</span>
                {protons}
              </li>
              <li className="rounded-xl bg-bg p-2 ring-1 ring-line">
                <span className="block text-xs text-muted">Electron</span>
                {electrons}
              </li>
              <li className="rounded-xl bg-bg p-2 ring-1 ring-line">
                <span className="block text-xs text-muted">Nơtron*</span>
                {protons === el.z ? neutrons : "—"}
              </li>
            </ul>
            <p className="mt-2 text-xs text-muted">
              *Nơtron chỉ hiện khi số proton đúng với {el.symbol} (Z = {el.z}). Nguyên tử trung hòa: số electron = số proton.
            </p>
            <label className="mt-3 block text-sm font-medium" htmlFor="outer">
              {el.name} thật có bao nhiêu electron lớp ngoài?
            </label>
            <div className="mt-2 flex gap-2">
              <input id="outer" inputMode="numeric" value={guess} onChange={(e) => setGuess(e.target.value)} className="tap w-24 rounded-xl bg-bg px-3 ring-1 ring-line" />
              <button type="button" onClick={checkAtom} className="tap rounded-xl bg-teal px-4 font-medium text-surface">
                Kiểm tra
              </button>
            </div>
            {note && <p className="mt-3 text-sm font-medium">{note}</p>}
          </section>
        )}

        {tab === "dd" && (
          <section className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
            <p className="text-sm text-muted">Hòa tan muối ăn vào nước. Nồng độ minh họa: gam chất tan trên 100 ml dung dịch.</p>
            <label className="mt-3 block text-sm">
              Khối lượng chất tan: {massSolute} g
              <input type="range" min={1} max={80} value={massSolute} onChange={(e) => setMassSolute(Number(e.target.value))} className="mt-1 block w-full accent-teal" />
            </label>
            <label className="mt-3 block text-sm">
              Thể tích dung dịch: {volume} ml
              <input type="range" min={50} max={500} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="mt-1 block w-full accent-teal" />
            </label>
            <div className="mt-4 h-28 rounded-xl bg-bg ring-1 ring-line relative overflow-hidden">
              <div className="absolute inset-x-0 bottom-0 bg-teal/30" style={{ height: `${30 + Math.min(60, conc)}%` }} />
              <p className="relative p-3 text-sm">Cốc đang đậm hay loãng tùy tỉ lệ chất tan / nước.</p>
            </div>
            <label className="mt-3 block text-sm font-medium" htmlFor="conc">
              Nồng độ (g/100 ml) là bao nhiêu?
            </label>
            <div className="mt-2 flex gap-2">
              <input id="conc" inputMode="decimal" value={guess} onChange={(e) => setGuess(e.target.value)} className="tap w-28 rounded-xl bg-bg px-3 ring-1 ring-line" />
              <button type="button" onClick={checkConc} className="tap rounded-xl bg-teal px-4 font-medium text-surface">
                Kiểm tra
              </button>
            </div>
            {note && <p className="mt-3 text-sm font-medium">{note}</p>}
          </section>
        )}

        {tab === "pu" && (
          <section className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
            <p className="text-base">{reaction.q}</p>
            <ul className="mt-3 grid gap-2">
              {reaction.options.map((opt) => {
                const state = !picked ? "" : opt === reaction.a ? "bg-ok-soft text-ok ring-ok" : opt === picked ? "bg-bad-soft text-bad ring-bad" : "";
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      className={`tap w-full rounded-xl px-3 text-left ring-1 ring-line ${state}`}
                      onClick={() => {
                        if (picked) return;
                        setPicked(opt);
                        if (opt === reaction.a) {
                          const next = correct + 1;
                          setCorrect(next);
                          celebrate();
                          score(6, next >= 4 ? "hoa-8" : undefined);
                        }
                      }}
                    >
                      {opt}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="tap mt-3 rounded-xl bg-ink px-4 text-sm font-medium text-surface"
              onClick={() => {
                setQIndex((i) => i + 1);
                setPicked(null);
              }}
            >
              Câu tiếp
            </button>
          </section>
        )}
      </main>
    </Shell>
  );
}
