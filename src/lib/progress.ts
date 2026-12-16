const KEY = "san-hoc-progress-v1";

export type Progress = {
  xp: number;
  streak: number;
  lastDay: string;
  pythonDone: string[];
  englishScore: number;
  geoScore: number;
  badges: string[];
};

export const emptyProgress: Progress = {
  xp: 0,
  streak: 0,
  lastDay: "",
  pythonDone: [],
  englishScore: 0,
  geoScore: 0,
  badges: [],
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function yesterday(iso: string) {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress;
    return { ...emptyProgress, ...JSON.parse(raw) };
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function touchDay(p: Progress): Progress {
  const t = today();
  if (p.lastDay === t) return p;
  const streak = p.lastDay === yesterday(t) ? p.streak + 1 : 1;
  const next = { ...p, lastDay: t, streak };
  const badges = new Set(next.badges);
  if (streak >= 3) badges.add("3-ngay");
  if (streak >= 7) badges.add("7-ngay");
  next.badges = [...badges];
  saveProgress(next);
  return next;
}

export function award(p: Progress, xp: number, badge?: string): Progress {
  const badges = new Set(p.badges);
  if (badge) badges.add(badge);
  const next = { ...p, xp: p.xp + xp, badges: [...badges] };
  saveProgress(next);
  return next;
}
