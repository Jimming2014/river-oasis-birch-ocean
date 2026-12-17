import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { Scene } from "@/components/scenes";
import { GeometryLab } from "@/components/geometry-lab";
import { Shell } from "@/components/shell";
import { celebrate } from "@/lib/celebrate";
import { award, emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";

export const Route = createFileRoute("/toan")({ component: MathPage });

type Topic = "phan-tram" | "bac-nhat" | "hinh" | "pyta" | "ti-le" | "bat-pt" | "kham-pha";

const LESSON: Record<Topic, { title: string; idea: string; example: string }> = {
  "phan-tram": {
    title: "Phần trăm",
    idea: "a% của một số bằng số đó nhân a rồi chia 100.",
    example: "25% của 80 = 80 × 25 / 100 = 20.",
  },
  "bac-nhat": {
    title: "Phương trình bậc nhất",
    idea: "ax + b = 0, với a khác 0, thì x = −b / a.",
    example: "2x + 6 = 0 ⇒ x = −6 / 2 = −3.",
  },
  hinh: {
    title: "Diện tích",
    idea: "Hình chữ nhật: S = dài × rộng. Hình tròn: S = π × r². Lấy π ≈ 3,14.",
    example: "Dài 5, rộng 3 thì S = 15.",
  },
  pyta: {
    title: "Pythagore",
    idea: "Tam giác vuông: bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
    example: "3² + 4² = 9 + 16 = 25 = 5².",
  },
  "ti-le": {
    title: "Tỉ lệ thức",
    idea: "Nếu a/b = c/d thì a × d = b × c. Đại lượng thứ tư: d = b × c / a.",
    example: "2/4 = 3/x ⇒ x = 4 × 3 / 2 = 6.",
  },
  "kham-pha": {
    title: "Khám phá hình học",
    idea: "Đổi kích thước và quan sát hình, chu vi, diện tích. Với tam giác, ba cạnh chỉ vẽ được khi tổng hai cạnh lớn hơn cạnh còn lại.",
    example: "Chữ nhật 8 × 5 có diện tích 40 và đường chéo khoảng 9,4.",
  },
  "bat-pt": {
    title: "Bất phương trình bậc nhất",
    idea: "Đưa về ax + b > 0 hoặc ax + b < 0. Mốc là x = −b/a. Nếu a > 0 thì giữ chiều; nếu a < 0 thì đảo chiều khi chia.",
    example: "2x − 6 > 0 ⇒ x > 3. Còn −2x − 6 > 0 ⇒ x < −3.",
  },
};

function MathPage() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [topic, setTopic] = useState<Topic>("bat-pt");
  const [a, setA] = useState(2);
  const [b, setB] = useState(-6);
  const [greater, setGreater] = useState(true);
  const [probe, setProbe] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [guess, setGuess] = useState("");
  const [note, setNote] = useState("");
  const [hits, setHits] = useState(0);

  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);

  const answer = useMemo(() => {
    if (topic === "phan-tram") return Math.round((b * a) / 100 * 100) / 100;
    if (topic === "bac-nhat") return Math.round((-b / a) * 100) / 100;
    if (topic === "hinh") return a * b;
    if (topic === "pyta") {
      const aa = Math.max(3, Math.min(a, 12));
      const bb = Math.max(3, Math.min(b, 12));
      return Math.round(Math.sqrt(aa * aa + bb * bb) * 100) / 100;
    }
    return Math.round(((b * a) / Math.max(a, 1)) * 100) / 100;
  }, [topic, a, b]);

  const ratioAnswer = Math.round(((b * 6) / Math.max(a, 1)) * 100) / 100;
  const shown = topic === "ti-le" ? ratioAnswer : answer;

  function check() {
    const n = Number(guess.replace(",", "."));
    if (!Number.isFinite(n)) {
      setNote("Nhập một số. Dấu phẩy hoặc dấu chấm đều được.");
      return;
    }
    if (Math.abs(n - shown) < 0.05) {
      const next = hits + 1;
      setHits(next);
      setNote(`Đúng. Kết quả là ${shown}.`);
      celebrate();
      setProgress((prev) => award(prev, 8, next >= 5 ? "toan-8" : undefined));
    } else {
      setNote("Chưa khớp. Đọc lại ý chính rồi tính — đáp án chưa hiện.");
    }
  }

  const lesson = LESSON[topic];

  return (
    <Shell progress={progress}>
      <main>
        <div className="mb-4 overflow-hidden rounded-[var(--radius-card)]">
          <div className="grid items-center bg-teal-deep text-surface md:grid-cols-[1fr_280px]">
            <div className="p-4">
              <p className="text-xs font-medium text-gold-soft">Toán THCS</p>
              <h1 className="text-xl font-semibold">Kiến thức và luyện tập</h1>
              <p className="mt-1 text-sm text-surface/85">Đọc ý chính, kéo số, rồi tự tính. Đúng {hits} lần ở phiên này.</p>
            </div>
            <div className="h-36 md:h-44">
              <Scene kind="toan" />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(LESSON) as Topic[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTopic(id);
                setGuess("");
                setNote("");
                if (id === "phan-tram") {
                  setA(25);
                  setB(80);
                } else if (id === "pyta") {
                  setA(3);
                  setB(4);
                } else if (id === "ti-le") {
                  setA(2);
                  setB(4);
                } else if (id === "bat-pt") {
                  setA(2);
                  setB(-6);
                  setGreater(true);
                  setPicked(null);
                } else {
                  setA(2);
                  setB(6);
                }
              }}
              className={`tap rounded-xl px-3 text-sm ring-1 ${topic === id ? "bg-ink text-surface ring-ink" : "bg-surface ring-line"}`}
            >
              {LESSON[id].title}
            </button>
          ))}
        </div>
        <section className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
          <h2 className="text-lg font-semibold">{lesson.title}</h2>
          <p className="mt-1 text-sm">{lesson.idea}</p>
          <p className="mt-1 text-sm text-muted">Ví dụ: {lesson.example}</p>
          {topic === "phan-tram" && (
            <>
              <Slider label={`Phần trăm a = ${a}%`} min={1} max={100} value={a} onChange={setA} />
              <Slider label={`Số ban đầu b = ${b}`} min={10} max={200} value={b} onChange={setB} />
              <Prompt text={`${a}% của ${b} bằng bao nhiêu?`} />
            </>
          )}
          {topic === "bac-nhat" && (
            <>
              <Slider label={`Hệ số a = ${a}`} min={1} max={12} value={a} onChange={setA} />
              <Slider label={`Số b = ${b}`} min={-30} max={30} value={b} onChange={setB} />
              <Prompt text={`Nghiệm x của ${a}x + (${b}) = 0 là bao nhiêu?`} />
            </>
          )}
          {topic === "hinh" && (
            <>
              <Slider label={`Chiều dài = ${a}`} min={1} max={20} value={a} onChange={setA} />
              <Slider label={`Chiều rộng = ${b}`} min={1} max={20} value={b} onChange={setB} />
              <Prompt text={`Diện tích hình chữ nhật ${a} × ${b} là bao nhiêu?`} />
            </>
          )}
          {topic === "pyta" && (
            <>
              <Slider label={`Cạnh góc vuông a = ${a}`} min={3} max={12} value={a} onChange={setA} />
              <Slider label={`Cạnh góc vuông b = ${Math.max(3, Math.min(b, 12))}`} min={3} max={12} value={Math.max(3, Math.min(b, 12))} onChange={setB} />
              <Prompt text="Cạnh huyền bằng bao nhiêu? Làm tròn 2 chữ số nếu cần." />
            </>
          )}
          {topic === "ti-le" && (
            <>
              <Slider label={`a = ${a}`} min={1} max={12} value={a} onChange={setA} />
              <Slider label={`b = ${b}`} min={1} max={24} value={b} onChange={setB} />
              <Prompt text={`${a}/${b} = 6/x. Tìm x.`} />
            </>
          )}
          {topic === "kham-pha" && <GeometryLab />}
          {topic === "bat-pt" && (
            <Inequality
              a={a === 0 ? 1 : a}
              b={b}
              greater={greater}
              probe={probe}
              picked={picked}
              onA={(n) => {
                setA(n === 0 ? 1 : n);
                setPicked(null);
                setNote("");
              }}
              onB={(n) => {
                setB(n);
                setPicked(null);
                setNote("");
              }}
              onGreater={(g) => {
                setGreater(g);
                setPicked(null);
                setNote("");
              }}
              onProbe={setProbe}
              onPick={(label, ok) => {
                setPicked(label);
                if (ok) {
                  const next = hits + 1;
                  setHits(next);
                  setNote("Đúng tập nghiệm.");
                  celebrate();
                  setProgress((prev) => award(prev, 8, next >= 5 ? "toan-8" : undefined));
                } else {
                  setNote("Chưa đúng chiều. Thử vài giá trị x trên trục rồi nhìn dấu của a.");
                }
              }}
            />
          )}
          {topic !== "bat-pt" && topic !== "kham-pha" && (
            <div className="mt-2 flex flex-wrap gap-2">
              <input value={guess} onChange={(e) => setGuess(e.target.value)} inputMode="decimal" className="tap w-36 rounded-xl bg-bg px-3 ring-1 ring-line" />
              <button type="button" onClick={check} className="tap rounded-xl bg-teal px-4 font-medium text-surface">
                Kiểm tra
              </button>
            </div>
          )}
          {note && topic !== "bat-pt" && <p className="mt-3 text-sm font-medium">{note}</p>}
          {topic === "bat-pt" && note && <p className="mt-3 text-sm font-medium">{note}</p>}
        </section>
      </main>
    </Shell>
  );
}

function Inequality({
  a,
  b,
  greater,
  probe,
  picked,
  onA,
  onB,
  onGreater,
  onProbe,
  onPick,
}: {
  a: number;
  b: number;
  greater: boolean;
  probe: number;
  picked: string | null;
  onA: (n: number) => void;
  onB: (n: number) => void;
  onGreater: (g: boolean) => void;
  onProbe: (n: number) => void;
  onPick: (label: string, ok: boolean) => void;
}) {
  const mark = Math.round((-b / a) * 100) / 100;
  const openRight = (a > 0) === greater;
  const correct = openRight ? `x > ${mark}` : `x < ${mark}`;
  const left = a * probe + b;
  const holds = greater ? left > 0 : left < 0;
  const choices = [`x > ${mark}`, `x < ${mark}`, `x ≥ ${mark}`, `x ≤ ${mark}`];
  const span = 8;
  const pct = (x: number) => ((x - (mark - span)) / (span * 2)) * 100;
  return (
    <div>
      <Slider label={`Hệ số a = ${a} (kéo qua 0 sẽ thành 1 hoặc −1)`} min={-8} max={8} value={a} onChange={onA} />
      <Slider label={`Số hạng b = ${b}`} min={-12} max={12} value={b} onChange={onB} />
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => onGreater(true)} className={`tap rounded-xl px-3 text-sm ring-1 ${greater ? "bg-ink text-surface ring-ink" : "bg-bg ring-line"}`}>
          {a}x + ({b}) {">"} 0
        </button>
        <button type="button" onClick={() => onGreater(false)} className={`tap rounded-xl px-3 text-sm ring-1 ${!greater ? "bg-ink text-surface ring-ink" : "bg-bg ring-line"}`}>
          {a}x + ({b}) {"<"} 0
        </button>
      </div>
      <p className="mt-3 text-sm">Thử một giá trị x rồi xem bất phương trình có đúng không.</p>
      <Slider label={`x thử = ${probe}`} min={-10} max={10} value={probe} onChange={onProbe} />
      <p className="mt-2 text-sm font-medium">
        Thay x = {probe}: vế trái = {Math.round(left * 100) / 100}. {holds ? "Giá trị này thuộc tập nghiệm." : "Giá trị này không thuộc tập nghiệm."}
      </p>
      <div className="relative mt-4 h-14">
        <div className="absolute left-0 right-0 top-4 h-1.5 rounded-full bg-line" />
        {picked && (
          <div
            className="absolute top-4 h-1.5 rounded-full bg-leaf"
            style={openRight ? { left: `${pct(mark)}%`, right: 0 } : { left: 0, width: `${pct(mark)}%` }}
          />
        )}
        <span className="absolute top-1 h-4 w-4 -translate-x-1/2 rounded-full bg-ink" style={{ left: `${Math.min(96, Math.max(4, pct(mark)))}%` }} />
        <span className="absolute top-8 text-xs text-muted" style={{ left: `${Math.min(88, Math.max(0, pct(mark)))}%` }}>
          mốc {mark}
        </span>
      </div>
      <p className="mt-6 text-sm font-medium">Tập nghiệm đúng là dạng nào?</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {choices.map((label) => {
          const state = !picked ? "" : label === correct ? "bg-ok-soft text-ok ring-ok" : label === picked ? "bg-bad-soft text-bad ring-bad" : "";
          return (
            <li key={label}>
              <button type="button" className={`tap w-full rounded-xl px-3 text-left ring-1 ring-line ${state}`} onClick={() => onPick(label, label === correct)}>
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Prompt({ text }: { text: string }) {
  return <p className="mt-3 text-sm font-medium">{text}</p>;
}

function Slider({ label, min, max, value, onChange }: { label: string; min: number; max: number; value: number; onChange: (n: number) => void }) {
  return (
    <label className="mt-3 block text-sm">
      {label}
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 block w-full accent-teal" />
    </label>
  );
}
