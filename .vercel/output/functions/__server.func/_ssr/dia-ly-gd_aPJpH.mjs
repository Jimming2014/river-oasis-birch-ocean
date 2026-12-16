import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as touchDay, i as loadProgress, n as award, r as emptyProgress, t as Shell } from "./progress-DuayxONK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dia-ly-gd_aPJpH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLACES = [
	{
		name: "Hà Nội",
		region: "Bắc Bộ",
		fact: "Thủ đô, nằm bên sông Hồng.",
		climate: "Bốn mùa rõ, mùa đông se lạnh.",
		people: "Khoảng 8 triệu người."
	},
	{
		name: "Hải Phòng",
		region: "Bắc Bộ",
		fact: "Thành phố cảng phía đông bắc.",
		climate: "Nhiệt đới gió mùa, mưa nhiều về cuối hè.",
		people: "Khoảng 2 triệu người."
	},
	{
		name: "Lào Cai",
		region: "Bắc Bộ",
		fact: "Có đỉnh Fansipan, giáp Trung Quốc.",
		climate: "Vùng núi mát, Sa Pa lạnh về đông.",
		people: "Dưới 1 triệu người."
	},
	{
		name: "Quảng Ninh",
		region: "Bắc Bộ",
		fact: "Có vịnh Hạ Long.",
		climate: "Ven biển, mùa hè nóng ẩm.",
		people: "Khoảng 1,4 triệu người."
	},
	{
		name: "Ninh Bình",
		region: "Bắc Bộ",
		fact: "Có Tràng An và Tam Cốc.",
		climate: "Nóng ẩm, mưa tập trung hè–thu.",
		people: "Dưới 1 triệu người."
	},
	{
		name: "Thanh Hóa",
		region: "Bắc Bộ",
		fact: "Cửa ngõ Bắc Trung Bộ, có thành Nhà Hồ.",
		climate: "Nóng về hè, có gió Lào nhẹ phía tây.",
		people: "Khoảng 3,7 triệu người."
	},
	{
		name: "Nghệ An",
		region: "Trung Bộ",
		fact: "Quê Bác Hồ ở Kim Liên.",
		climate: "Gió Lào khô nóng về mùa hè.",
		people: "Khoảng 3,4 triệu người."
	},
	{
		name: "Thừa Thiên Huế",
		region: "Trung Bộ",
		fact: "Cố đô Huế bên sông Hương.",
		climate: "Mưa nhiều vào cuối năm.",
		people: "Khoảng 1,2 triệu người."
	},
	{
		name: "Đà Nẵng",
		region: "Trung Bộ",
		fact: "Thành phố biển, có bán đảo Sơn Trà.",
		climate: "Ít bão hơn các tỉnh lân cận, mưa thu–đông.",
		people: "Khoảng 1,2 triệu người."
	},
	{
		name: "Quảng Nam",
		region: "Trung Bộ",
		fact: "Có phố cổ Hội An và thánh địa Mỹ Sơn.",
		climate: "Mưa lớn mùa thu đông.",
		people: "Khoảng 1,5 triệu người."
	},
	{
		name: "Khánh Hòa",
		region: "Trung Bộ",
		fact: "Nha Trang là trung tâm du lịch biển.",
		climate: "Khô hơn, nắng nhiều.",
		people: "Khoảng 1,3 triệu người."
	},
	{
		name: "Lâm Đồng",
		region: "Trung Bộ",
		fact: "Đà Lạt trên cao nguyên.",
		climate: "Mát quanh năm nhờ độ cao.",
		people: "Khoảng 1,3 triệu người."
	},
	{
		name: "TP. Hồ Chí Minh",
		region: "Nam Bộ",
		fact: "Đô thị lớn nhất, bên sông Sài Gòn.",
		climate: "Hai mùa mưa – khô, nóng ẩm.",
		people: "Trên 9 triệu người."
	},
	{
		name: "Cần Thơ",
		region: "Nam Bộ",
		fact: "Trung tâm Đồng bằng sông Cửu Long.",
		climate: "Nóng ẩm, lũ mùa nước nổi.",
		people: "Khoảng 1,3 triệu người."
	},
	{
		name: "An Giang",
		region: "Nam Bộ",
		fact: "Có núi Sam và vùng Bảy Núi.",
		climate: "Nóng, chịu ảnh hưởng lũ Mekong.",
		people: "Khoảng 1,9 triệu người."
	},
	{
		name: "Kiên Giang",
		region: "Nam Bộ",
		fact: "Có Phú Quốc và Hà Tiên.",
		climate: "Nóng ẩm, đảo mưa theo gió mùa.",
		people: "Khoảng 1,7 triệu người."
	},
	{
		name: "Cà Mau",
		region: "Nam Bộ",
		fact: "Mũi cực Nam của đất liền.",
		climate: "Nóng ẩm, rừng ngập mặn.",
		people: "Khoảng 1,2 triệu người."
	},
	{
		name: "Đồng Nai",
		region: "Nam Bộ",
		fact: "Có vườn quốc gia Cát Tiên.",
		climate: "Nóng ẩm, mưa hè.",
		people: "Khoảng 3,2 triệu người."
	}
];
var REGIONS = [
	"Bắc Bộ",
	"Trung Bộ",
	"Nam Bộ"
];
function shuffle(list) {
	const a = [...list];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}
function GeoPage() {
	const [progress, setProgress] = (0, import_react.useState)(emptyProgress);
	const [seed, setSeed] = (0, import_react.useState)(0);
	const [choice, setChoice] = (0, import_react.useState)(null);
	const [regionFilter, setRegionFilter] = (0, import_react.useState)("Tất cả");
	(0, import_react.useEffect)(() => {
		setProgress(touchDay(loadProgress()));
	}, []);
	const round = (0, import_react.useMemo)(() => {
		const answer = PLACES[Math.floor(Math.random() * PLACES.length)];
		return {
			answer,
			options: shuffle([answer, ...shuffle(PLACES.filter((p) => p.name !== answer.name)).slice(0, 3)])
		};
	}, [seed]);
	const board = regionFilter === "Tất cả" ? PLACES : PLACES.filter((p) => p.region === regionFilter);
	function guess(name) {
		if (choice || !progress) return;
		setChoice(name);
		if (name === round.answer.name) {
			const geoScore = progress.geoScore + 1;
			let next = {
				...progress,
				geoScore
			};
			next = award(next, 8, geoScore >= 10 ? "dia-10" : void 0);
			setProgress(next);
		}
	}
	const ok = choice === round.answer.name;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		progress,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "grid gap-5 lg:grid-cols-[1fr_280px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "Đố vị trí"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Đúng ",
						progress.geoScore,
						" câu"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Tỉnh / thành này là đâu?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base",
							children: round.answer.fact
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: ["Khí hậu: ", round.answer.climate]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: ["Dân cư: ", round.answer.people]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 grid gap-2 sm:grid-cols-2",
							children: round.options.map((opt) => {
								const state = !choice ? "" : opt.name === round.answer.name ? "bg-ok-soft text-ok ring-ok" : opt.name === choice ? "bg-bad-soft text-bad ring-bad" : "";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => guess(opt.name),
									className: `tap w-full rounded-xl px-3 text-left ring-1 ring-line ${state}`,
									children: [opt.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-0.5 block text-xs opacity-80",
										children: opt.region
									})]
								}) }, opt.name);
							})
						}),
						choice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-medium",
							children: ok ? "Đúng vùng và đúng tên." : `Đáp án: ${round.answer.name} (${round.answer.region}).`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setChoice(null);
								setSeed((s) => s + 1);
							},
							className: "tap mt-3 rounded-xl bg-teal px-4 font-medium text-surface",
							children: "Câu tiếp"
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold uppercase tracking-wide text-muted",
					children: "Bảng vùng"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: ["Tất cả", ...REGIONS].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRegionFilter(r),
						className: `rounded-full px-3 py-2 text-xs font-medium ring-1 ${regionFilter === r ? "bg-ink text-surface ring-ink" : "bg-surface ring-line"}`,
						children: r
					}, r))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 max-h-[28rem] space-y-2 overflow-auto pr-1",
					children: board.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaceRow, { place: p }, p.name))
				})
			] })]
		})
	});
}
function PlaceRow({ place }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-xl bg-surface ring-1 ring-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((v) => !v),
			className: "flex w-full items-center justify-between px-3 py-2 text-left text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: place.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted",
				children: place.region
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t border-line px-3 py-2 text-xs text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: place.fact }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1",
					children: place.climate
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: place.people })
			]
		})]
	});
}
//#endregion
export { GeoPage as component };
