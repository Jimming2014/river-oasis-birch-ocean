import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Scene } from "@/components/scenes";
import { Shell } from "@/components/shell";
import { CONTINENTS, WorldMap } from "@/components/world-map";
import { PLACES, REGIONS, type Place } from "@/data/places";
import { celebrate } from "@/lib/celebrate";
import { award, emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";

export const Route = createFileRoute("/dia-ly")({ component: GeoPage });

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

function GeoPage() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [seed, setSeed] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const [mode, setMode] = useState<"viet-nam" | "the-gioi">("viet-nam");
  const [continent, setContinent] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<(typeof REGIONS)[number] | "Tất cả">("Tất cả");

  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);

  const round = useMemo(() => {
    const answer = PLACES[seed % PLACES.length];
    const distractors = shuffle(PLACES.filter((p) => p.name !== answer.name), seed + 3).slice(0, 3);
    return { answer, options: shuffle([answer, ...distractors], seed + 9) };
  }, [seed]);

  const board = regionFilter === "Tất cả" ? PLACES : PLACES.filter((p) => p.region === regionFilter);

  function guess(name: string) {
    if (choice || !progress) return;
    setChoice(name);
    if (name === round.answer.name) {
      const geoScore = progress.geoScore + 1;
      let next = { ...progress, geoScore };
      next = award(next, 8, geoScore >= 10 ? "dia-10" : undefined);
      setProgress(next);
      celebrate();
    }
  }

  const ok = choice === round.answer.name;
  const pickedContinent = CONTINENTS.find((c) => c.id === continent) ?? null;

  return (
    <Shell progress={progress}>
      <main className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <section>
          <div className="mb-4 overflow-hidden rounded-[var(--radius-card)] lg:col-span-2">
            <div className="grid items-center bg-leaf text-surface md:grid-cols-[1fr_280px]">
              <div className="p-4">
                <p className="text-xs font-medium text-gold-soft">Địa lý</p>
                <h1 className="text-xl font-semibold">Địa lý</h1>
                <p className="text-sm text-surface/85">Việt Nam và bản đồ thế giới. Đúng {progress.geoScore} câu tỉnh.</p>
              </div>
              <div className="h-36 md:h-44">
                <Scene kind="dia" />
              </div>
            </div>
          </div>
          <div className="mb-3 flex gap-2">
            <button type="button" onClick={() => setMode("viet-nam")} className={`tap rounded-xl px-3 text-sm ring-1 ${mode === "viet-nam" ? "bg-leaf text-surface ring-leaf" : "bg-surface ring-line"}`}>
              Việt Nam
            </button>
            <button type="button" onClick={() => setMode("the-gioi")} className={`tap rounded-xl px-3 text-sm ring-1 ${mode === "the-gioi" ? "bg-sky text-surface ring-sky" : "bg-surface ring-line"}`}>
              Thế giới
            </button>
          </div>
          {mode === "the-gioi" ? (
            <article className="rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
              <p className="text-sm text-muted">Bấm một châu lục trên bản đồ.</p>
              <div className="mt-3">
                <WorldMap active={continent} onPick={setContinent} />
              </div>
              {pickedContinent ? (
                <div className="mt-3">
                  <h2 className="text-lg font-semibold">{pickedContinent.name}</h2>
                  <p className="mt-1 text-sm">{pickedContinent.fact}</p>
                  <p className="mt-1 text-sm text-muted">Khí hậu: {pickedContinent.climate}</p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted">Bản đồ lược đồ: hình dạng gợi ý vị trí, không phải bản đồ đo đạc.</p>
              )}
            </article>
          ) : (
          <article className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
            <p className="text-sm text-muted">Tỉnh / thành này là đâu?</p>
            <p className="mt-2 text-base">{round.answer.fact}</p>
            <p className="mt-2 text-sm text-muted">Khí hậu: {round.answer.climate}</p>
            <p className="text-sm text-muted">Dân cư: {round.answer.people}</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {round.options.map((opt) => {
                const state =
                  !choice ? "" : opt.name === round.answer.name ? "bg-ok-soft text-ok ring-ok" : opt.name === choice ? "bg-bad-soft text-bad ring-bad" : "";
                return (
                  <li key={opt.name}>
                    <button type="button" onClick={() => guess(opt.name)} className={`tap w-full rounded-xl px-3 text-left ring-1 ring-line ${state}`}>
                      {opt.name}
                      <span className="mt-0.5 block text-xs opacity-80">{opt.region}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {choice && (
              <p className="mt-3 text-sm font-medium">{ok ? "Đúng vùng và đúng tên." : `Đáp án: ${round.answer.name} (${round.answer.region}).`}</p>
            )}
            <button
              type="button"
              onClick={() => {
                setChoice(null);
                setSeed((s) => s + 1);
              }}
              className="tap mt-3 rounded-xl bg-teal px-4 font-medium text-surface"
            >
              Câu tiếp
            </button>
          </article>
          )}
        </section>
        <aside>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Bảng vùng</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["Tất cả", ...REGIONS] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegionFilter(r)}
                className={`rounded-full px-3 py-2 text-xs font-medium ring-1 ${regionFilter === r ? "bg-ink text-surface ring-ink" : "bg-surface ring-line"}`}
              >
                {r}
              </button>
            ))}
          </div>
          <ul className="mt-3 max-h-[28rem] space-y-2 overflow-auto pr-1">
            {board.map((p) => (
              <PlaceRow key={p.name} place={p} />
            ))}
          </ul>
        </aside>
      </main>
    </Shell>
  );
}

function PlaceRow({ place }: { place: Place }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="rounded-xl bg-surface ring-1 ring-line">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between px-3 py-2 text-left text-sm">
        <span className="font-medium">{place.name}</span>
        <span className="text-xs text-muted">{place.region}</span>
      </button>
      {open && (
        <div className="border-t border-line px-3 py-2 text-xs text-muted">
          <p>{place.fact}</p>
          <p className="mt-1">{place.climate}</p>
          <p>{place.people}</p>
        </div>
      )}
    </li>
  );
}
