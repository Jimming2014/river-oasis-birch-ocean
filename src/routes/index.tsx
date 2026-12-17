import { Scene } from "@/components/scenes";
import { Shell } from "@/components/shell";
import { emptyProgress, loadProgress, touchDay, type Progress } from "@/lib/progress";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

const CARDS = [
  {
    to: "/python",
    title: "Sân chơi Python",
    text: "Viết code, chạy thật và được chấm bài. Lỗi giải thích bằng tiếng Việt.",
    kind: "python",
    chip: "bg-teal text-surface",
  },
  {
    to: "/toan",
    title: "Toán THCS",
    text: "Phần trăm, phương trình, diện tích, Pythagore và tỉ lệ thức.",
    kind: "toan",
    chip: "bg-teal-deep text-surface",
  },
  {
    to: "/ly",
    title: "Phòng thí nghiệm Lý",
    text: "Kéo vận tốc, dòng điện, lực rồi xem hình mô phỏng đổi theo.",
    kind: "ly",
    chip: "bg-sky text-surface",
  },
  {
    to: "/hoa",
    title: "Phòng thí nghiệm Hóa",
    text: "Bảng tuần hoàn, nguyên tử, nồng độ và phản ứng.",
    kind: "hoa",
    chip: "bg-clay text-surface",
  },
  {
    to: "/tieng-anh",
    title: "Từ vựng tiếng Anh",
    text: "Ghép từ, chọn nghĩa, nghe và chọn theo chủ đề.",
    kind: "anh",
    chip: "bg-gold text-ink",
  },
  {
    to: "/dia-ly",
    title: "Địa lý",
    text: "Đố tỉnh Việt Nam và bản đồ thế giới.",
    kind: "dia",
    chip: "bg-leaf text-surface",
  },
] as const;

const BADGE_LABEL: Record<string, string> = {
  "3-ngay": "Học 3 ngày liền",
  "7-ngay": "Học 7 ngày liền",
  "python-xong": "Xong 4 bài Python",
  "anh-50": "50 điểm tiếng Anh",
  "dia-10": "10 câu địa lý đúng",
  "ly-8": "Luyện Vật lý",
  "hoa-8": "Luyện Hóa học",
  "toan-8": "Luyện Toán",
};

function Home() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  useEffect(() => {
    setProgress(touchDay(loadProgress()));
  }, []);
  return (
    <Shell progress={progress}>
      <main>
        <section className="overflow-hidden rounded-[var(--radius-card)] bg-teal text-surface shadow-sm">
          <div className="grid items-center gap-2 md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-5">
              <p className="text-sm font-medium text-gold-soft">THCS · học bằng cách làm</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">Sân Học</h1>
              <p className="mt-2 max-w-md text-sm text-surface/85">
                Toán, Lý, Hóa, lập trình, tiếng Anh và địa lý. Điểm và chuỗi ngày lưu trên máy này.
              </p>
            </div>
            <div className="h-44 md:h-56">
              <Scene kind="hero" />
            </div>
          </div>
        </section>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {CARDS.map((card) => (
            <li key={card.to}>
              <Link
                to={card.to}
                className="grid h-full overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line transition duration-200 ease-out hover:-translate-y-0.5 md:grid-cols-[160px_1fr]"
              >
                <div className="h-40 md:h-full md:min-h-36">
                  <Scene kind={card.kind} />
                </div>
                <span className="flex flex-col justify-center gap-1 p-4">
                  <span className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${card.chip}`}>{card.title}</span>
                  <span className="text-sm text-muted">{card.text}</span>
                  <span className="mt-2 text-sm font-medium text-teal">Mở môn</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <section className="mt-4 rounded-[var(--radius-card)] bg-surface p-4 ring-1 ring-line">
          <h2 className="text-sm font-semibold text-clay">Huy hiệu</h2>
          {progress.badges.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Chưa có huy hiệu. Hoàn thành một bài để bắt đầu.</p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {progress.badges.map((b) => (
                <li key={b} className="rounded-full bg-leaf-soft px-3 py-1 text-sm font-medium text-leaf">
                  {BADGE_LABEL[b] ?? b}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </Shell>
  );
}
