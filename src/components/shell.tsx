import { Link, useRouterState } from "@tanstack/react-router";
import { Code2, Flame, FlaskConical, Globe2, House, Languages, Sigma, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { CelebrateHost } from "@/components/celebrate-host";
import type { Progress } from "@/lib/progress";

const NAV = [
  { to: "/", label: "Trang chủ", icon: House },
  { to: "/python", label: "Python", icon: Code2 },
  { to: "/toan", label: "Toán", icon: Sigma },
  { to: "/ly", label: "Lý", icon: Zap },
  { to: "/hoa", label: "Hóa", icon: FlaskConical },
  { to: "/tieng-anh", label: "Anh", icon: Languages },
  { to: "/dia-ly", label: "Địa", icon: Globe2 },
] as const;

export function Shell({ progress, children }: { progress: Progress; children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-24 pt-5 md:px-6">
      <header className="mb-6 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="text-xl font-semibold tracking-tight text-teal">Sân Học</span>
          <span className="text-sm text-muted">THCS</span>
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="rounded-full bg-gold px-3 py-1 font-semibold text-ink">{progress.xp} XP</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-clay px-3 py-1 font-medium text-surface">
            <Flame className="size-4" aria-hidden />
            {progress.streak} ngày
          </span>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <CelebrateHost />
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur">
        <ul className="mx-auto flex max-w-5xl overflow-x-auto">
          {NAV.map((item) => {
            const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
            const Icon = item.icon;
            return (
              <li key={item.to} className="min-w-[4.5rem] flex-1">
                <Link
                  to={item.to}
                  className={`flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium ${active ? "text-teal" : "text-muted"}`}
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
