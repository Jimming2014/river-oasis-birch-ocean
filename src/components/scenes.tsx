const SRC = {
  python: "/art/python.jpg",
  ly: "/art/ly.jpg",
  hoa: "/art/hoa.jpg",
  anh: "/art/anh.jpg",
  dia: "/art/dia.jpg",
  hero: "/art/hero.jpg",
  toan: "/art/toan.jpg",
} as const;

export function Scene({ kind }: { kind: keyof typeof SRC }) {
  return <img src={SRC[kind]} alt="" className="h-full w-full object-cover" />;
}
