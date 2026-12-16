import { translatePythonError } from "@/lib/py-errors";

type Pyodide = {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: { set: (k: string, v: unknown) => void; get: (k: string) => unknown };
};

const INDEX = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

let loading: Promise<Pyodide> | null = null;

function loadScript(): Promise<void> {
  const w = window as unknown as {
    loadPyodide?: (opts: { indexURL: string }) => Promise<Pyodide>;
  };
  if (w.loadPyodide) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `${INDEX}pyodide.js`;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Không tải được môi trường Python. Kiểm tra mạng rồi thử lại."));
    document.head.appendChild(s);
  });
}

export function getPyodide(): Promise<Pyodide> {
  if (!loading) {
    loading = (async () => {
      await loadScript();
      const w = window as unknown as {
        loadPyodide: (opts: { indexURL: string }) => Promise<Pyodide>;
      };
      return w.loadPyodide({ indexURL: INDEX });
    })().catch((err) => {
      loading = null;
      throw err;
    });
  }
  return loading;
}

export type RunResult = {
  output: string;
  errorVi: string | null;
  passed: boolean | null;
  reason: string;
};

export async function runStudentCode(code: string, check: string | null): Promise<RunResult> {
  const py = await getPyodide();
  const wrapped = `
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
try:
${code
  .replace(/\t/g, "    ")
  .split("\n")
  .map((line) => "    " + line)
  .join("\n") || "    pass"}
except Exception as _e:
    sys.stdout = sys.__stdout__
    raise
user_out = sys.stdout.getvalue()
`;
  try {
    await py.runPythonAsync(wrapped);
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    return { output: "", errorVi: translatePythonError(raw), passed: false, reason: "" };
  }
  const userOut = String(await py.runPythonAsync("user_out"));
  if (!check) {
    return { output: userOut, errorVi: null, passed: null, reason: "" };
  }
  try {
    await py.runPythonAsync(`
sys.stdout = StringIO()
${check}
_verdict = sys.stdout.getvalue().strip()
`);
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    return {
      output: userOut,
      errorVi: translatePythonError(raw),
      passed: false,
      reason: "",
    };
  }
  const verdict = String(await py.runPythonAsync("_verdict")).trim();
  if (verdict === "PASS") {
    return { output: userOut, errorVi: null, passed: true, reason: "Đạt bài tập." };
  }
  return { output: userOut, errorVi: null, passed: false, reason: verdict || "Chưa đạt. Đọc gợi ý và thử lại." };
}
