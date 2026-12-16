import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as touchDay, i as loadProgress, n as award, r as emptyProgress, t as Shell } from "./progress-DuayxONK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/python-Coqq83i8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LESSONS = [
	{
		id: "chao",
		title: "In lời chào",
		hint: "Dùng print(...) để hiện chữ ra màn hình. Chuỗi nằm trong dấu nháy.",
		starter: "# In đúng dòng: Xin chào THCS\nprint(\"Xin chào THCS\")\n",
		check: `
out = user_out.strip()
if out == "Xin chào THCS":
    print("PASS")
else:
    print("Cần in đúng một dòng: Xin chào THCS")
`
	},
	{
		id: "tong",
		title: "Hàm tính tổng",
		hint: "def tong(a, b): rồi return a + b. Không cần in bên trong hàm.",
		starter: "def tong(a, b):\n    return a + b\n",
		check: `
ok = True
msg = ""
try:
    if tong(2, 3) != 5 or tong(-1, 1) != 0 or tong(10, 20) != 30:
        ok = False
        msg = "Hàm tong chưa trả về đúng tổng của hai số."
except Exception as e:
    ok = False
    msg = "Chưa có hàm tong(a, b) chạy được."
print("PASS" if ok else msg)
`
	},
	{
		id: "chan",
		title: "Số chẵn",
		hint: "Số chẵn chia hết cho 2: n % 2 == 0. Hàm trả về True hoặc False.",
		starter: "def la_chan(n):\n    return n % 2 == 0\n",
		check: `
ok = True
try:
    if la_chan(4) is not True or la_chan(7) is not False or la_chan(0) is not True:
        ok = False
        msg = "la_chan phải trả True với số chẵn và False với số lẻ."
    else:
        msg = ""
except Exception:
    ok = False
    msg = "Chưa có hàm la_chan(n) chạy được."
print("PASS" if ok else msg)
`
	},
	{
		id: "ds",
		title: "Trung bình danh sách",
		hint: "Tổng các phần tử chia cho số phần tử. Danh sách rỗng thì trả về 0.",
		starter: "def trung_binh(ds):\n    if not ds:\n        return 0\n    return sum(ds) / len(ds)\n",
		check: `
ok = True
try:
    if trung_binh([2, 4, 6]) != 4 or trung_binh([]) != 0:
        ok = False
        msg = "trung_binh([2, 4, 6]) phải là 4 và danh sách rỗng phải là 0."
    else:
        msg = ""
except Exception:
    ok = False
    msg = "Hàm trung_binh(ds) chưa chạy đúng."
print("PASS" if ok else msg)
`
	}
];
var RULES = [
	[/IndentationError: expected an indented block/i, "Thiếu thụt lề sau dấu hai chấm. Dòng bên trong if, for, while hoặc def cần lùi vào (thường 4 dấu cách)."],
	[/IndentationError/i, "Lỗi thụt lề: các dòng trong cùng một khối phải thẳng hàng với nhau."],
	[/TabError/i, "Đừng trộn tab và dấu cách. Hãy dùng toàn dấu cách."],
	[/SyntaxError: invalid syntax/i, "Cú pháp chưa đúng. Kiểm tra dấu hai chấm, ngoặc tròn, ngoặc vuông và dấu nháy."],
	[/SyntaxError: unexpected EOF/i, "Code bị cụt — có thể thiếu ngoặc đóng hoặc dấu nháy."],
	[/SyntaxError: EOL while scanning string literal/i, "Chuỗi chữ chưa đóng dấu nháy."],
	[/SyntaxError/i, "Lỗi cú pháp. Đọc lại dòng được báo và so với mẫu bài."],
	[/NameError: name '(.+)' is not defined/i, "Chưa có tên “$1”. Kiểm tra chính tả, hoặc bạn quên tạo biến / hàm trước khi dùng."],
	[/NameError/i, "Dùng một tên chưa được tạo."],
	[/TypeError: unsupported operand type\(s\) for (.+): '(.+)' and '(.+)'/i, "Không thể dùng phép $1 giữa kiểu $2 và $3. Ví dụ: không cộng số với chữ nếu chưa đổi kiểu."],
	[/TypeError: can only concatenate str/i, "Muốn nối chữ với số thì đổi số thành chữ bằng str(...)."],
	[/TypeError: (.+) missing (\d+) required positional argument/i, "Hàm $1 còn thiếu $2 tham số bắt buộc."],
	[/TypeError/i, "Kiểu dữ liệu không phù hợp với phép tính hoặc hàm vừa gọi."],
	[/ZeroDivisionError/i, "Không chia được cho 0."],
	[/IndexError/i, "Chỉ số nằm ngoài danh sách. Nhớ: phần tử đầu là 0, phần tử cuối là độ dài trừ 1."],
	[/KeyError: '?(.+?)'?/i, "Từ điển không có khóa “$1”."],
	[/KeyError/i, "Không tìm thấy khóa trong từ điển."],
	[/ValueError/i, "Giá trị không hợp lệ với hàm này (ví dụ int(\"abc\") không đổi được thành số)."],
	[/AttributeError: '(.+)' object has no attribute '(.+)'/i, "Kiểu $1 không có thuộc tính hoặc phương thức “$2”."],
	[/AttributeError/i, "Đối tượng không có thuộc tính vừa gọi."],
	[/RecursionError/i, "Hàm gọi chính nó quá nhiều lần mà không có điểm dừng."],
	[/ModuleNotFoundError: No module named '(.+)'/i, "Không có thư viện “$1” trong sân chơi này. Hãy dùng thư viện có sẵn của Python."]
];
function translatePythonError(raw) {
	const text = raw.replace(/\u001b\[[0-9;]*m/g, "").trim();
	for (const [re, msg] of RULES) {
		const m = text.match(re);
		if (!m) continue;
		return msg.replace(/\$(\d+)/g, (_, i) => m[Number(i)] ?? "");
	}
	const line = text.split("\n").filter(Boolean).slice(-3).join("\n");
	return line ? `Python báo lỗi:\n${line}` : "Có lỗi khi chạy code.";
}
var INDEX = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
var loading = null;
function loadScript() {
	if (window.loadPyodide) return Promise.resolve();
	return new Promise((resolve, reject) => {
		const s = document.createElement("script");
		s.src = `${INDEX}pyodide.js`;
		s.onload = () => resolve();
		s.onerror = () => reject(/* @__PURE__ */ new Error("Không tải được môi trường Python. Kiểm tra mạng rồi thử lại."));
		document.head.appendChild(s);
	});
}
function getPyodide() {
	if (!loading) loading = (async () => {
		await loadScript();
		return window.loadPyodide({ indexURL: INDEX });
	})().catch((err) => {
		loading = null;
		throw err;
	});
	return loading;
}
async function runStudentCode(code, check) {
	const py = await getPyodide();
	const wrapped = `
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
try:
${code.replace(/\t/g, "    ").split("\n").map((line) => "    " + line).join("\n") || "    pass"}
except Exception as _e:
    sys.stdout = sys.__stdout__
    raise
user_out = sys.stdout.getvalue()
`;
	try {
		await py.runPythonAsync(wrapped);
	} catch (err) {
		return {
			output: "",
			errorVi: translatePythonError(err instanceof Error ? err.message : String(err)),
			passed: false,
			reason: ""
		};
	}
	const userOut = String(await py.runPythonAsync("user_out"));
	if (!check) return {
		output: userOut,
		errorVi: null,
		passed: null,
		reason: ""
	};
	try {
		await py.runPythonAsync(`
sys.stdout = StringIO()
${check}
_verdict = sys.stdout.getvalue().strip()
`);
	} catch (err) {
		return {
			output: userOut,
			errorVi: translatePythonError(err instanceof Error ? err.message : String(err)),
			passed: false,
			reason: ""
		};
	}
	const verdict = String(await py.runPythonAsync("_verdict")).trim();
	if (verdict === "PASS") return {
		output: userOut,
		errorVi: null,
		passed: true,
		reason: "Đạt bài tập."
	};
	return {
		output: userOut,
		errorVi: null,
		passed: false,
		reason: verdict || "Chưa đạt. Đọc gợi ý và thử lại."
	};
}
function PythonPage() {
	const [progress, setProgress] = (0, import_react.useState)(emptyProgress);
	const [lessonId, setLessonId] = (0, import_react.useState)(LESSONS[0].id);
	const [free, setFree] = (0, import_react.useState)(false);
	const [code, setCode] = (0, import_react.useState)(LESSONS[0].starter);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [result, setResult] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setProgress(touchDay(loadProgress()));
	}, []);
	const lesson = LESSONS.find((l) => l.id === lessonId) ?? LESSONS[0];
	function pickLesson(id) {
		const next = LESSONS.find((l) => l.id === id) ?? LESSONS[0];
		setLessonId(next.id);
		setFree(false);
		setCode(next.starter);
		setResult(null);
	}
	async function run() {
		setStatus((s) => s === "idle" ? "loading" : "running");
		setStatus("running");
		try {
			const res = await runStudentCode(code, free ? null : lesson.check);
			setResult(res);
			setStatus("idle");
			if (res.passed && progress && !progress.pythonDone.includes(lesson.id)) {
				const done = [...progress.pythonDone, lesson.id];
				let next = {
					...progress,
					pythonDone: done
				};
				next = award(next, 20, done.length >= LESSONS.length ? "python-xong" : void 0);
				setProgress(next);
			}
		} catch (err) {
			setResult({
				output: "",
				errorVi: err instanceof Error ? err.message : "Không chạy được.",
				passed: false,
				reason: ""
			});
			setStatus("idle");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		progress,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "grid gap-4 lg:grid-cols-[220px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible",
				children: [LESSONS.map((l) => {
					const done = progress.pythonDone.includes(l.id);
					const active = !free && l.id === lesson.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => pickLesson(l.id),
						className: `tap shrink-0 rounded-xl px-3 text-left text-sm ring-1 ${active ? "bg-teal text-surface ring-teal" : "bg-surface text-ink ring-line"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: l.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-xs ${active ? "text-surface/80" : "text-muted"}`,
							children: done ? "Đã đạt" : "Chưa đạt"
						})]
					}, l.id);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setFree(true);
						setResult(null);
					},
					className: `tap shrink-0 rounded-xl px-3 text-left text-sm ring-1 ${free ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`,
					children: "Chạy tự do"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-semibold",
						children: free ? "Chạy tự do" : lesson.title
					}),
					!free && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: lesson.hint
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mt-3 block text-sm font-medium",
						htmlFor: "code",
						children: "Code của bạn"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "code",
						value: code,
						onChange: (e) => setCode(e.target.value),
						spellCheck: false,
						className: "mt-1 h-56 w-full resize-y rounded-xl bg-ink p-3 font-mono text-sm text-surface outline-none ring-1 ring-ink"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: run,
							disabled: status !== "idle",
							className: "tap rounded-xl bg-teal px-4 font-medium text-surface disabled:opacity-60",
							children: status === "idle" ? "Chạy" : "Đang chạy…"
						}), !free && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setCode(lesson.starter);
								setResult(null);
							},
							className: "tap rounded-xl bg-surface px-4 ring-1 ring-line",
							children: "Mã mẫu"
						})]
					}),
					status === "loading" || status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Lần đầu cần tải Python (vài MB). Các lần sau sẽ nhanh hơn."
					}) : null,
					result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [
							result.errorVi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl bg-bad-soft p-3 text-sm whitespace-pre-wrap text-bad",
								children: result.errorVi
							}),
							result.passed === true && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-ok-soft p-3 text-sm font-medium text-ok",
								children: [result.reason, " +20 XP"]
							}),
							result.passed === false && result.reason && !result.errorVi && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl bg-clay-soft p-3 text-sm text-ink",
								children: result.reason
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-wide text-muted",
								children: "Kết quả in ra"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "mt-1 min-h-16 overflow-x-auto rounded-xl bg-surface p-3 font-mono text-sm ring-1 ring-line",
								children: result.output || "(không in gì)"
							})] })
						]
					})
				]
			})]
		})
	});
}
//#endregion
export { PythonPage as component };
