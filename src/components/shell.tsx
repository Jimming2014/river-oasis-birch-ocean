import { Link, useRouterState } from "@tanstack/react-router";
import { Code2, Flame, FlaskConical, Globe2, House, Languages, Sigma, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { CelebrateHost } from "@/components/celebrate-host";
import type { Progress } from "@/lib/progress";

const NAV = [
  { to: "/", label: "Nhà", full: "Trang chủ", icon: House },
  { to: "/python", label: "Python", full: "Python", icon: Code2 },
  { to: "/toan", label: "Toán", full: "Toán", icon: Sigma },
  { to: "/ly", label: "Lý", full: "Vật lý", icon: Zap },
  { to: "/hoa", label: "Hóa", full: "Hóa học", icon: FlaskConical },
  { to: "/tieng-anh", label: "Anh", full: "Tiếng Anh", icon: Languages },
  { to: "/dia-ly", label: "Địa", full: "Địa lý", icon: Globe2 },
] as const;

function isActive(path: string, to: string) {
  return to === "/" ? path === "/" : path.startsWith(to);
}

export function Shell({ progress, children }: { progress: Progress; children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="mx-auto min-h-screen max-w-6xl md:grid md:grid-cols-[13.5rem_1fr] md:gap-8 md:px-6">
      <aside className="sticky top-0 hidden h-screen flex-col py-6 md:flex">
        <Link to="/" className="px-3">
          <span className="block text-lg font-semibold tracking-tight text-teal">Sân Học</span>
          <span className="text-xs text-muted">THCS · học bằng cách làm</span>
        </Link>
        <ul className="mt-6 space-y-1">
          {NAV.map((item) => {
            const active = isActive(path, item.to);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${active ? "bg-teal text-surface" : "text-ink hover:bg-teal-soft"}`}
                >
                  <Icon className="size-4" aria-hidden />
                  {item.full}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-col px-4 pb-24 pt-5 md:px-0 md:pb-10 md:pt-6">
        <header className="mb-5 flex items-center justify-between gap-3">
          <Link to="/" className="md:hidden">
            <span className="text-xl font-semibold tracking-tight text-teal">Sân Học</span>
          </Link>
          <p className="hidden text-sm text-muted md:block">Chọn một môn, làm bài, nhận điểm trên máy này.</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="rounded-full bg-gold px-3 py-1 font-semibold text-ink">{progress.xp} XP</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-clay px-3 py-1 font-medium text-surface">
              <Flame className="size-4" aria-hidden />
              {progress.streak} ngày
            </span>
          </div>
        </header>
        <div className="flex-1">{children}</div>
      </div>
      <CelebrateHost />
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <ul className="flex gap-1 overflow-x-auto px-2 py-1">
          {NAV.map((item) => {
            const active = isActive(path, item.to);
            const Icon = item.icon;
            return (
              <li key={item.to} className="min-w-[4.25rem] flex-1">
                <Link
                  to={item.to}
                  className={`flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium ${active ? "bg-teal text-surface" : "text-muted"}`}
                >
                  <Icon className="size-4" aria-hidden />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
