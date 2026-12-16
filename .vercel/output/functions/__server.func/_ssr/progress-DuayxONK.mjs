import { S as require_jsx_runtime, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Earth, i as Flame, n as Languages, o as CodeXml, r as House } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/progress-DuayxONK.js
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/",
		label: "Trang chủ",
		icon: House
	},
	{
		to: "/python",
		label: "Python",
		icon: CodeXml
	},
	{
		to: "/tieng-anh",
		label: "Tiếng Anh",
		icon: Languages
	},
	{
		to: "/dia-ly",
		label: "Địa lý",
		icon: Earth
	}
];
function Shell({ progress, children }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-24 pt-5 md:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-6 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-baseline gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xl font-semibold tracking-tight text-teal",
						children: "Sân Học"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: "THCS"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-clay-soft px-3 py-1 font-medium text-clay",
						children: [progress.xp, " XP"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-ink ring-1 ring-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
								className: "size-4 text-clay",
								"aria-hidden": true
							}),
							progress.streak,
							" ngày"
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mx-auto grid max-w-5xl grid-cols-4",
					children: NAV.map((item) => {
						const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: `flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium ${active ? "text-teal" : "text-muted"}`,
							children: [Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								"aria-hidden": true
							}) : null, item.label]
						}) }, item.to);
					})
				})
			})
		]
	});
}
var KEY = "san-hoc-progress-v1";
var emptyProgress = {
	xp: 0,
	streak: 0,
	lastDay: "",
	pythonDone: [],
	englishScore: 0,
	geoScore: 0,
	badges: []
};
function today() {
	return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function yesterday(iso) {
	const d = /* @__PURE__ */ new Date(iso + "T12:00:00");
	d.setDate(d.getDate() - 1);
	return d.toISOString().slice(0, 10);
}
function loadProgress() {
	if (typeof window === "undefined") return emptyProgress;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return emptyProgress;
		return {
			...emptyProgress,
			...JSON.parse(raw)
		};
	} catch {
		return emptyProgress;
	}
}
function saveProgress(p) {
	localStorage.setItem(KEY, JSON.stringify(p));
}
function touchDay(p) {
	const t = today();
	if (p.lastDay === t) return p;
	const streak = p.lastDay === yesterday(t) ? p.streak + 1 : 1;
	const next = {
		...p,
		lastDay: t,
		streak
	};
	const badges = new Set(next.badges);
	if (streak >= 3) badges.add("3-ngay");
	if (streak >= 7) badges.add("7-ngay");
	next.badges = [...badges];
	saveProgress(next);
	return next;
}
function award(p, xp, badge) {
	const badges = new Set(p.badges);
	if (badge) badges.add(badge);
	const next = {
		...p,
		xp: p.xp + xp,
		badges: [...badges]
	};
	saveProgress(next);
	return next;
}
//#endregion
export { touchDay as a, loadProgress as i, award as n, emptyProgress as r, Shell as t };
