import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Earth, n as Languages, o as CodeXml } from "../_libs/lucide-react.mjs";
import { a as touchDay, i as loadProgress, r as emptyProgress, t as Shell } from "./progress-DuayxONK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C7GfhXKL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CARDS = [
	{
		to: "/python",
		title: "Sân chơi Python",
		text: "Viết code, chạy thật trên trình duyệt và được chấm bài. Lỗi hiện bằng tiếng Việt.",
		icon: CodeXml
	},
	{
		to: "/tieng-anh",
		title: "Từ vựng tiếng Anh",
		text: "Ghép từ, chọn nghĩa, nghe và chọn. Có điểm và huy hiệu theo chủ đề THCS.",
		icon: Languages
	},
	{
		to: "/dia-ly",
		title: "Địa lý Việt Nam",
		text: "Đố tỉnh theo vùng, đọc khí hậu và dân cư, rồi chọn đúng vị trí.",
		icon: Earth
	}
];
var BADGE_LABEL = {
	"3-ngay": "Học 3 ngày liền",
	"7-ngay": "Học 7 ngày liền",
	"python-xong": "Xong 4 bài Python",
	"anh-50": "50 điểm tiếng Anh",
	"dia-10": "10 câu địa lý đúng"
};
function Home() {
	const [progress, setProgress] = (0, import_react.useState)(emptyProgress);
	(0, import_react.useEffect)(() => {
		setProgress(touchDay(loadProgress()));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		progress,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xl text-lg text-ink",
				children: "Ba sân chơi cho học sinh THCS: lập trình, từ vựng và bản đồ Việt Nam. Điểm lưu trên máy này."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-3 md:grid-cols-3",
				children: CARDS.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: card.to,
					className: "flex h-full flex-col gap-3 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line transition hover:-translate-y-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, {
							className: "size-5 text-teal",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base font-semibold",
							children: card.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: card.text
						})
					]
				}) }, card.to))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold uppercase tracking-wide text-muted",
					children: "Huy hiệu"
				}), progress.badges.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Chưa có huy hiệu. Học một bài để bắt đầu chuỗi ngày."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-wrap gap-2",
					children: progress.badges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-full bg-ok-soft px-3 py-1 text-sm font-medium text-ok",
						children: BADGE_LABEL[b] ?? b
					}, b))
				})]
			})
		] })
	});
}
//#endregion
export { Home as component };
