import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Scene } from "@/components/scenes";
import { Shell } from "@/components/shell";
import { LESSONS } from "@/data/lessons";
import { celebrate } from "@/lib/celebrate";
import { award, emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";
import { runStudentCode, type RunResult } from "@/lib/python-runner";

export const Route = createFileRoute("/python")({ component: PythonPage });

function PythonPage() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [lessonId, setLessonId] = useState(LESSONS[0].id);
  const [free, setFree] = useState(false);
  const [code, setCode] = useState(LESSONS[0].starter);
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");
  const [result, setResult] = useState<RunResult | null>(null);

  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);

  const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0];

  function pickLesson(id: string) {
    const next = LESSONS.find((l) => l.id === id) ?? LESSONS[0];
    setLessonId(next.id);
    setFree(false);
    setCode(next.starter);
    setResult(null);
  }

  async function run() {
    setStatus((s) => (s === "idle" ? "loading" : "running"));
    setStatus("running");
    try {
      const res = await runStudentCode(code, free ? null : lesson.check);
      setResult(res);
      if (res.passed) celebrate();
      setStatus("idle");
      if (res.passed && progress && !progress.pythonDone.includes(lesson.id)) {
        const done = [...progress.pythonDone, lesson.id];
        let next = { ...progress, pythonDone: done };
        next = award(next, 20, done.length >= LESSONS.length ? "python-xong" : undefined);
        setProgress(next);
      }
    } catch (err) {
      setResult({
        output: "",
        errorVi: err instanceof Error ? err.message : "Không chạy được.",
        passed: false,
        reason: "",
      });
      setStatus("idle");
    }
  }

  return (
    <Shell progress={progress}>
      <main className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <div className="overflow-hidden rounded-[var(--radius-card)] lg:col-span-2">
          <div className="grid items-center bg-teal text-surface md:grid-cols-[1fr_280px]">
            <div className="p-4">
              <p className="text-xs font-medium text-gold-soft">Tin học</p>
              <h1 className="text-xl font-semibold">Sân chơi Python</h1>
            </div>
            <div className="h-36 md:h-44">
              <Scene kind="python" />
            </div>
          </div>
        </div>
        <aside className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {LESSONS.map((l) => {
            const done = progress.pythonDone.includes(l.id);
            const active = !free && l.id === lesson.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => pickLesson(l.id)}
                className={`tap shrink-0 rounded-xl px-3 text-left text-sm ring-1 ${active ? "bg-teal text-surface ring-teal" : "bg-surface text-ink ring-line"}`}
              >
                <span className="block font-medium">{l.title}</span>
                <span className={`text-xs ${active ? "text-surface/80" : "text-muted"}`}>{done ? "Đã đạt" : "Chưa đạt"}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setFree(true);
              setResult(null);
            }}
            className={`tap shrink-0 rounded-xl px-3 text-left text-sm ring-1 ${free ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`}
          >
            Chạy tự do
          </button>
        </aside>
        <section className="min-w-0">
          <h1 className="text-xl font-semibold">{free ? "Chạy tự do" : lesson.title}</h1>
          {!free && <p className="mt-1 text-sm text-muted">{lesson.hint}</p>}
          <label className="mt-3 block text-sm font-medium" htmlFor="code">
            Code của bạn
          </label>
          <textarea
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="mt-1 h-56 w-full resize-y rounded-xl bg-ink p-3 font-mono text-sm text-surface outline-none ring-1 ring-ink"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={run}
              disabled={status !== "idle"}
              className="tap rounded-xl bg-teal px-4 font-medium text-surface disabled:opacity-60"
            >
              {status === "idle" ? "Chạy" : "Đang chạy…"}
            </button>
            {!free && (
              <button
                type="button"
                onClick={() => {
                  setCode(lesson.starter);
                  setResult(null);
                }}
                className="tap rounded-xl bg-surface px-4 ring-1 ring-line"
              >
                Mã mẫu
              </button>
            )}
          </div>
          {status === "loading" || status === "running" ? (
            <p className="mt-3 text-sm text-muted">Lần đầu cần tải Python (vài MB). Các lần sau sẽ nhanh hơn.</p>
          ) : null}
          {result && (
            <div className="mt-4 space-y-3">
              {result.errorVi && (
                <div className="rounded-xl bg-bad-soft p-3 text-sm whitespace-pre-wrap text-bad">{result.errorVi}</div>
              )}
              {result.passed === true && (
                <div className="rounded-xl bg-ok-soft p-3 text-sm font-medium text-ok">{result.reason} +20 XP</div>
              )}
              {result.passed === false && result.reason && !result.errorVi && (
                <div className="rounded-xl bg-clay-soft p-3 text-sm text-ink">{result.reason}</div>
              )}
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted">Kết quả in ra</p>
                <pre className="mt-1 min-h-16 overflow-x-auto rounded-xl bg-surface p-3 font-mono text-sm ring-1 ring-line">
                  {result.output || "(không in gì)"}
                </pre>
              </div>
            </div>
          )}
        </section>
      </main>
    </Shell>
  );
}
