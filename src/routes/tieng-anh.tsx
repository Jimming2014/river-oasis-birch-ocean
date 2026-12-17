import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Scene } from "@/components/scenes";
import { Shell } from "@/components/shell";
import { TOPICS, VOCAB } from "@/data/vocab";
import { celebrate } from "@/lib/celebrate";
import { award, emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";

export const Route = createFileRoute("/tieng-anh")({ component: EnglishPage });

type Mode = "nghia" | "ghep" | "nghe";

function shuffle<T>(list: T[], seed: number): T[] {
  const a = [...list];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

function EnglishPage() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("Trường học");
  const [mode, setMode] = useState<Mode>("nghia");
  const [seed, setSeed] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [pair, setPair] = useState<{ en: string | null; vi: string | null }>({ en: null, vi: null });
  const [matched, setMatched] = useState<string[]>([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);

  const pool = useMemo(() => VOCAB.filter((v) => v.topic === topic), [topic]);
  const round = useMemo(() => {
    const words = shuffle(pool, seed + pool.length).slice(0, 4);
    const answer = words[0];
    return {
      words,
      answer,
      options: shuffle(words, seed + 11),
      ens: shuffle(words, seed + 17),
      vis: shuffle(words.map((w) => w.vi), seed + 23),
    };
  }, [pool, seed]);

  function addScore(n: number) {
    setProgress((prev) => {
      if (!prev) return prev;
      const englishScore = prev.englishScore + n;
      return award({ ...prev, englishScore }, n, englishScore >= 50 ? "anh-50" : undefined);
    });
  }

  function nextRound() {
    setPicked(null);
    setNote("");
    setPair({ en: null, vi: null });
    setMatched([]);
    setSeed((s) => s + 1);
  }

  function chooseMeaning(vi: string) {
    if (picked) return;
    setPicked(vi);
    if (vi === round.answer.vi) {
      setNote("Đúng.");
      celebrate();
      addScore(5);
    } else {
      setNote(`Chưa đúng. “${round.answer.en}” nghĩa là “${round.answer.vi}”.`);
    }
  }

  function tapPair(side: "en" | "vi", value: string) {
    const word = pool.find((v) => (side === "en" ? v.en === value : v.vi === value));
    if (!word || matched.includes(word.en)) return;
    const next = { ...pair, [side]: value };
    setPair(next);
    if (next.en && next.vi) {
      const hit = pool.find((v) => v.en === next.en && v.vi === next.vi);
      if (hit) {
        const done = [...matched, hit.en];
        setMatched(done);
        setNote("Ghép đúng.");
        celebrate();
        addScore(4);
        if (done.length >= Math.min(4, pool.length)) setNote("Hết lượt ghép. Sang vòng mới để lấy thêm điểm.");
      } else {
        setNote("Hai thẻ chưa cùng một từ. Thử lại.");
      }
      setTimeout(() => setPair({ en: null, vi: null }), 350);
    }
  }

  return (
    <Shell progress={progress}>
      <main>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="mb-4 overflow-hidden rounded-[var(--radius-card)]">
          <div className="grid items-center bg-gold text-ink md:grid-cols-[1fr_280px]">
            <div className="p-4">
              <p className="text-xs font-medium">Tiếng Anh</p>
              <h1 className="text-xl font-semibold">Từ vựng</h1>
              <p className="text-sm">Điểm tiếng Anh: {progress.englishScore}</p>
            </div>
            <div className="h-36 md:h-44">
              <Scene kind="anh" />
            </div>
          </div>
        </div>
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTopic(t);
                  nextRound();
                }}
                className={`tap rounded-full px-3 text-sm ring-1 ${t === topic ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ["nghia", "Chọn nghĩa"],
              ["ghep", "Ghép từ"],
              ["nghe", "Nghe – chọn"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setMode(id);
                nextRound();
              }}
              className={`tap rounded-xl px-3 text-sm ring-1 ${mode === id ? "bg-ink text-surface ring-ink" : "bg-surface ring-line"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode !== "ghep" && (
          <section className="mt-5 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
            <p className="text-sm text-muted">{mode === "nghe" ? "Nghe rồi chọn nghĩa tiếng Việt" : "Chọn nghĩa đúng"}</p>
            <div className="mt-2 flex items-center gap-3">
              <p className="font-mono text-2xl font-medium">{mode === "nghe" ? "Nghe từ" : round.answer.en}</p>
              <button type="button" onClick={() => speak(round.answer.en)} className="tap rounded-xl bg-clay-soft px-3 text-sm font-medium text-clay">
                Nghe
              </button>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {round.options.map((opt) => {
                const state =
                  !picked ? "" : opt.vi === round.answer.vi ? "bg-ok-soft ring-ok text-ok" : opt.vi === picked ? "bg-bad-soft ring-bad text-bad" : "";
                return (
                  <li key={opt.en}>
                    <button
                      type="button"
                      onClick={() => chooseMeaning(opt.vi)}
                      className={`tap w-full rounded-xl px-3 text-left ring-1 ring-line ${state}`}
                    >
                      {opt.vi}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {mode === "ghep" && (
          <section className="mt-5 grid gap-4 sm:grid-cols-2">
            <ul className="grid gap-2">
              {round.ens.map((w) => (
                <li key={w.en}>
                  <PairBtn label={w.en} done={matched.includes(w.en)} active={pair.en === w.en} onClick={() => tapPair("en", w.en)} />
                </li>
              ))}
            </ul>
            <ul className="grid gap-2">
              {round.vis.map((vi) => {
                const owner = round.words.find((w) => w.vi === vi);
                return (
                  <li key={vi}>
                    <PairBtn
                      label={vi}
                      done={!!owner && matched.includes(owner.en)}
                      active={pair.vi === vi}
                      onClick={() => tapPair("vi", vi)}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {note && <p className="mt-4 text-sm font-medium">{note}</p>}
        <button type="button" onClick={nextRound} className="tap mt-4 rounded-xl bg-teal px-4 font-medium text-surface">
          Vòng mới
        </button>
      </main>
    </Shell>
  );
}

function PairBtn({ label, done, active, onClick }: { label: string; done: boolean; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={done}
      onClick={onClick}
      className={`tap w-full rounded-xl px-3 text-left ring-1 ${done ? "bg-ok-soft text-ok ring-ok" : active ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`}
    >
      {label}
    </button>
  );
}
