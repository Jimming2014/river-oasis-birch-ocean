import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as touchDay, i as loadProgress, n as award, r as emptyProgress, t as Shell } from "./progress-DuayxONK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tieng-anh-Drcp80zm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOPICS = [
	"Trường học",
	"Đồ ăn",
	"Du lịch",
	"Thiên nhiên"
];
var VOCAB = [
	{
		en: "classroom",
		vi: "phòng học",
		topic: "Trường học"
	},
	{
		en: "homework",
		vi: "bài tập về nhà",
		topic: "Trường học"
	},
	{
		en: "subject",
		vi: "môn học",
		topic: "Trường học"
	},
	{
		en: "library",
		vi: "thư viện",
		topic: "Trường học"
	},
	{
		en: "exam",
		vi: "bài kiểm tra",
		topic: "Trường học"
	},
	{
		en: "notebook",
		vi: "vở ghi",
		topic: "Trường học"
	},
	{
		en: "teacher",
		vi: "giáo viên",
		topic: "Trường học"
	},
	{
		en: "student",
		vi: "học sinh",
		topic: "Trường học"
	},
	{
		en: "breakfast",
		vi: "bữa sáng",
		topic: "Đồ ăn"
	},
	{
		en: "delicious",
		vi: "ngon",
		topic: "Đồ ăn"
	},
	{
		en: "menu",
		vi: "thực đơn",
		topic: "Đồ ăn"
	},
	{
		en: "thirsty",
		vi: "khát",
		topic: "Đồ ăn"
	},
	{
		en: "vegetable",
		vi: "rau",
		topic: "Đồ ăn"
	},
	{
		en: "recipe",
		vi: "công thức nấu ăn",
		topic: "Đồ ăn"
	},
	{
		en: "ticket",
		vi: "vé",
		topic: "Du lịch"
	},
	{
		en: "luggage",
		vi: "hành lý",
		topic: "Du lịch"
	},
	{
		en: "map",
		vi: "bản đồ",
		topic: "Du lịch"
	},
	{
		en: "passport",
		vi: "hộ chiếu",
		topic: "Du lịch"
	},
	{
		en: "station",
		vi: "nhà ga",
		topic: "Du lịch"
	},
	{
		en: "journey",
		vi: "hành trình",
		topic: "Du lịch"
	},
	{
		en: "river",
		vi: "dòng sông",
		topic: "Thiên nhiên"
	},
	{
		en: "mountain",
		vi: "núi",
		topic: "Thiên nhiên"
	},
	{
		en: "forest",
		vi: "rừng",
		topic: "Thiên nhiên"
	},
	{
		en: "climate",
		vi: "khí hậu",
		topic: "Thiên nhiên"
	},
	{
		en: "island",
		vi: "hòn đảo",
		topic: "Thiên nhiên"
	},
	{
		en: "coast",
		vi: "bờ biển",
		topic: "Thiên nhiên"
	}
];
function shuffle(list) {
	const a = [...list];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}
function speak(text) {
	if (typeof window === "undefined" || !window.speechSynthesis) return;
	window.speechSynthesis.cancel();
	const u = new SpeechSynthesisUtterance(text);
	u.lang = "en-US";
	u.rate = .9;
	window.speechSynthesis.speak(u);
}
function EnglishPage() {
	const [progress, setProgress] = (0, import_react.useState)(emptyProgress);
	const [topic, setTopic] = (0, import_react.useState)("Trường học");
	const [mode, setMode] = (0, import_react.useState)("nghia");
	const [seed, setSeed] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [pair, setPair] = (0, import_react.useState)({
		en: null,
		vi: null
	});
	const [matched, setMatched] = (0, import_react.useState)([]);
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setProgress(touchDay(loadProgress()));
	}, []);
	const pool = (0, import_react.useMemo)(() => VOCAB.filter((v) => v.topic === topic), [topic]);
	const round = (0, import_react.useMemo)(() => {
		const words = shuffle(pool).slice(0, 4);
		return {
			words,
			answer: words[0],
			options: shuffle(words),
			ens: shuffle(words),
			vis: shuffle(words.map((w) => w.vi))
		};
	}, [pool, seed]);
	function addScore(n) {
		setProgress((prev) => {
			if (!prev) return prev;
			const englishScore = prev.englishScore + n;
			return award({
				...prev,
				englishScore
			}, n, englishScore >= 50 ? "anh-50" : void 0);
		});
	}
	function nextRound() {
		setPicked(null);
		setNote("");
		setPair({
			en: null,
			vi: null
		});
		setMatched([]);
		setSeed((s) => s + 1);
	}
	function chooseMeaning(vi) {
		if (picked) return;
		setPicked(vi);
		if (vi === round.answer.vi) {
			setNote("Đúng.");
			addScore(5);
		} else setNote(`Chưa đúng. “${round.answer.en}” nghĩa là “${round.answer.vi}”.`);
	}
	function tapPair(side, value) {
		const word = pool.find((v) => side === "en" ? v.en === value : v.vi === value);
		if (!word || matched.includes(word.en)) return;
		const next = {
			...pair,
			[side]: value
		};
		setPair(next);
		if (next.en && next.vi) {
			const hit = pool.find((v) => v.en === next.en && v.vi === next.vi);
			if (hit) {
				const done = [...matched, hit.en];
				setMatched(done);
				setNote("Ghép đúng.");
				addScore(4);
				if (done.length >= Math.min(4, pool.length)) setNote("Hết lượt ghép. Sang vòng mới để lấy thêm điểm.");
			} else setNote("Hai thẻ chưa cùng một từ. Thử lại.");
			setTimeout(() => setPair({
				en: null,
				vi: null
			}), 350);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		progress,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "Từ vựng"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: ["Điểm tiếng Anh: ", progress.englishScore]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: TOPICS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setTopic(t);
							nextRound();
						},
						className: `tap rounded-full px-3 text-sm ring-1 ${t === topic ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`,
						children: t
					}, t))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					["nghia", "Chọn nghĩa"],
					["ghep", "Ghép từ"],
					["nghe", "Nghe – chọn"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setMode(id);
						nextRound();
					},
					className: `tap rounded-xl px-3 text-sm ring-1 ${mode === id ? "bg-ink text-surface ring-ink" : "bg-surface ring-line"}`,
					children: label
				}, id))
			}),
			mode !== "ghep" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: mode === "nghe" ? "Nghe rồi chọn nghĩa tiếng Việt" : "Chọn nghĩa đúng"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-2xl font-medium",
							children: mode === "nghe" ? "Nghe từ" : round.answer.en
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => speak(round.answer.en),
							className: "tap rounded-xl bg-clay-soft px-3 text-sm font-medium text-clay",
							children: "Nghe"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid gap-2 sm:grid-cols-2",
						children: round.options.map((opt) => {
							const state = !picked ? "" : opt.vi === round.answer.vi ? "bg-ok-soft ring-ok text-ok" : opt.vi === picked ? "bg-bad-soft ring-bad text-bad" : "";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => chooseMeaning(opt.vi),
								className: `tap w-full rounded-xl px-3 text-left ring-1 ring-line ${state}`,
								children: opt.vi
							}) }, opt.en);
						})
					})
				]
			}),
			mode === "ghep" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-2",
					children: round.ens.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PairBtn, {
						label: w.en,
						done: matched.includes(w.en),
						active: pair.en === w.en,
						onClick: () => tapPair("en", w.en)
					}) }, w.en))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-2",
					children: round.vis.map((vi) => {
						const owner = round.words.find((w) => w.vi === vi);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PairBtn, {
							label: vi,
							done: !!owner && matched.includes(owner.en),
							active: pair.vi === vi,
							onClick: () => tapPair("vi", vi)
						}) }, vi);
					})
				})]
			}),
			note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm font-medium",
				children: note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: nextRound,
				className: "tap mt-4 rounded-xl bg-teal px-4 font-medium text-surface",
				children: "Vòng mới"
			})
		] })
	});
}
function PairBtn({ label, done, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		disabled: done,
		onClick,
		className: `tap w-full rounded-xl px-3 text-left ring-1 ${done ? "bg-ok-soft text-ok ring-ok" : active ? "bg-teal text-surface ring-teal" : "bg-surface ring-line"}`,
		children: label
	});
}
//#endregion
export { EnglishPage as component };
