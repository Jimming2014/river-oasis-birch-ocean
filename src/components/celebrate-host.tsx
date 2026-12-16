import { useEffect, useState } from "react";

const COLORS = ["#e2a23a", "#0f6e6b", "#d4652f", "#3c7fd4", "#2f8f4e"];

export function CelebrateHost() {
  const [on, setOn] = useState(false);
  const [bits, setBits] = useState<Array<{ id: number; left: number; color: string; delay: number }>>([]);

  useEffect(() => {
    const onCheer = () => {
      const idBase = Date.now();
      setOn(true);
      setBits(
        Array.from({ length: 22 }, (_, i) => ({
          id: idBase + i,
          left: 4 + (i * 4.3) % 92,
          color: COLORS[i % COLORS.length],
          delay: (i % 6) * 0.04,
        })),
      );
      window.setTimeout(() => {
        setOn(false);
        setBits([]);
      }, 1200);
    };
    window.addEventListener("san-hoc-celebrate", onCheer);
    return () => window.removeEventListener("san-hoc-celebrate", onCheer);
  }, []);

  if (!on) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-live="polite">
      {bits.map((bit) => (
        <span
          key={bit.id}
          className="cheer absolute top-0 h-3 w-3 rounded-sm"
          style={{ left: `${bit.left}%`, background: bit.color, animationDelay: `${bit.delay}s` }}
        />
      ))}
      <div className="pop absolute left-1/2 top-[22%] -translate-x-1/2 rounded-[1.4rem] bg-leaf px-8 py-4 text-center shadow-lg ring-4 ring-gold">
        <p className="right-word text-4xl font-bold tracking-tight text-surface sm:text-6xl">
          <span>Đ</span><span>ú</span><span>n</span><span>g</span><span>!</span>
        </p>
        <p className="mt-1 text-sm font-medium text-gold-soft">Làm tốt lắm</p>
      </div>
      <style>{`
        @keyframes cheer {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(78vh) rotate(180deg); opacity: 0; }
        }
        .cheer { animation: cheer 0.95s ease-in forwards; }
        @keyframes pop {
          0% { transform: translateX(-50%) scale(0.55); opacity: 0; }
          55% { transform: translateX(-50%) scale(1.06); opacity: 1; }
          100% { transform: translateX(-50%) scale(1); opacity: 1; }
        }
        .pop { animation: pop 0.4s cubic-bezier(0.2, 0.9, 0.2, 1.2) forwards; }
        @keyframes letter {
          0% { transform: translateY(18px) scale(0.4); opacity: 0; }
          50% { transform: translateY(-8px) scale(1.18); opacity: 1; }
          70% { transform: translateY(0) scale(0.96); }
          100% { transform: translateY(0) scale(1); opacity: 1; filter: drop-shadow(0 0 10px #f8ebc8); }
        }
        .right-word span {
          display: inline-block;
          animation: letter 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .right-word span:nth-child(2) { animation-delay: 0.06s; }
        .right-word span:nth-child(3) { animation-delay: 0.12s; }
        .right-word span:nth-child(4) { animation-delay: 0.18s; }
        .right-word span:nth-child(5) { animation-delay: 0.24s; }
      `}</style>
    </div>
  );
}
