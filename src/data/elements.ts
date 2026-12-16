export type Category =
  | "kiem"
  | "kiem-tho"
  | "chuyen-tiep"
  | "hau-chuyen-tiep"
  | "a-kim"
  | "phi-kim"
  | "halogen"
  | "khi-hiem"
  | "lantan"
  | "actini";

export type ElementInfo = {
  z: number;
  sym: string;
  name: string;
  mass: number;
  col: number;
  row: number;
  cat: Category;
};

export const CATEGORY_LABEL: Record<Category, string> = {
  kiem: "Kim loại kiềm",
  "kiem-tho": "Kim loại kiềm thổ",
  "chuyen-tiep": "Kim loại chuyển tiếp",
  "hau-chuyen-tiep": "Kim loại hậu chuyển tiếp",
  "a-kim": "Á kim",
  "phi-kim": "Phi kim",
  halogen: "Halogen",
  "khi-hiem": "Khí hiếm",
  lantan: "Họ lantan",
  actini: "Họ actini",
};

/** Lớp vỏ đơn giản cho mô hình (2, 8, 8, 18…), không phải cấu hình orbital. */
export function shellsOf(z: number): number[] {
  const caps = [2, 8, 8, 18, 18, 32, 32];
  const shells: number[] = [];
  let left = z;
  for (const cap of caps) {
    if (left <= 0) break;
    const n = Math.min(cap, left);
    shells.push(n);
    left -= n;
  }
  return shells;
}

const RAW: Array<[number, string, string, number, number, number, Category]> = [
  [1, "H", "Hiđro", 1.01, 1, 1, "phi-kim"],
  [2, "He", "Heli", 4.0, 18, 1, "khi-hiem"],
  [3, "Li", "Liti", 6.94, 1, 2, "kiem"],
  [4, "Be", "Beri", 9.01, 2, 2, "kiem-tho"],
  [5, "B", "Bo", 10.81, 13, 2, "a-kim"],
  [6, "C", "Cacbon", 12.01, 14, 2, "phi-kim"],
  [7, "N", "Nitơ", 14.01, 15, 2, "phi-kim"],
  [8, "O", "Oxi", 16.0, 16, 2, "phi-kim"],
  [9, "F", "Flo", 19.0, 17, 2, "halogen"],
  [10, "Ne", "Neon", 20.18, 18, 2, "khi-hiem"],
  [11, "Na", "Natri", 22.99, 1, 3, "kiem"],
  [12, "Mg", "Magie", 24.31, 2, 3, "kiem-tho"],
  [13, "Al", "Nhôm", 26.98, 13, 3, "hau-chuyen-tiep"],
  [14, "Si", "Silic", 28.09, 14, 3, "a-kim"],
  [15, "P", "Photpho", 30.97, 15, 3, "phi-kim"],
  [16, "S", "Lưu huỳnh", 32.07, 16, 3, "phi-kim"],
  [17, "Cl", "Clo", 35.45, 17, 3, "halogen"],
  [18, "Ar", "Argon", 39.95, 18, 3, "khi-hiem"],
  [19, "K", "Kali", 39.1, 1, 4, "kiem"],
  [20, "Ca", "Canxi", 40.08, 2, 4, "kiem-tho"],
  [21, "Sc", "Scandi", 44.96, 3, 4, "chuyen-tiep"],
  [22, "Ti", "Titan", 47.87, 4, 4, "chuyen-tiep"],
  [23, "V", "Vanadi", 50.94, 5, 4, "chuyen-tiep"],
  [24, "Cr", "Crom", 52.0, 6, 4, "chuyen-tiep"],
  [25, "Mn", "Mangan", 54.94, 7, 4, "chuyen-tiep"],
  [26, "Fe", "Sắt", 55.85, 8, 4, "chuyen-tiep"],
  [27, "Co", "Coban", 58.93, 9, 4, "chuyen-tiep"],
  [28, "Ni", "Niken", 58.69, 10, 4, "chuyen-tiep"],
  [29, "Cu", "Đồng", 63.55, 11, 4, "chuyen-tiep"],
  [30, "Zn", "Kẽm", 65.38, 12, 4, "chuyen-tiep"],
  [31, "Ga", "Gali", 69.72, 13, 4, "hau-chuyen-tiep"],
  [32, "Ge", "Germani", 72.63, 14, 4, "a-kim"],
  [33, "As", "Asen", 74.92, 15, 4, "a-kim"],
  [34, "Se", "Selen", 78.97, 16, 4, "phi-kim"],
  [35, "Br", "Brom", 79.9, 17, 4, "halogen"],
  [36, "Kr", "Krypton", 83.8, 18, 4, "khi-hiem"],
  [37, "Rb", "Rubidi", 85.47, 1, 5, "kiem"],
  [38, "Sr", "Stronti", 87.62, 2, 5, "kiem-tho"],
  [39, "Y", "Ytri", 88.91, 3, 5, "chuyen-tiep"],
  [40, "Zr", "Zirconi", 91.22, 4, 5, "chuyen-tiep"],
  [41, "Nb", "Niobi", 92.91, 5, 5, "chuyen-tiep"],
  [42, "Mo", "Molypden", 95.95, 6, 5, "chuyen-tiep"],
  [43, "Tc", "Tecneti", 98, 7, 5, "chuyen-tiep"],
  [44, "Ru", "Ruteni", 101.1, 8, 5, "chuyen-tiep"],
  [45, "Rh", "Rodi", 102.9, 9, 5, "chuyen-tiep"],
  [46, "Pd", "Paladi", 106.4, 10, 5, "chuyen-tiep"],
  [47, "Ag", "Bạc", 107.9, 11, 5, "chuyen-tiep"],
  [48, "Cd", "Cadimi", 112.4, 12, 5, "chuyen-tiep"],
  [49, "In", "Indi", 114.8, 13, 5, "hau-chuyen-tiep"],
  [50, "Sn", "Thiếc", 118.7, 14, 5, "hau-chuyen-tiep"],
  [51, "Sb", "Antimon", 121.8, 15, 5, "a-kim"],
  [52, "Te", "Telu", 127.6, 16, 5, "a-kim"],
  [53, "I", "Iot", 126.9, 17, 5, "halogen"],
  [54, "Xe", "Xenon", 131.3, 18, 5, "khi-hiem"],
  [55, "Cs", "Xesi", 132.9, 1, 6, "kiem"],
  [56, "Ba", "Bari", 137.3, 2, 6, "kiem-tho"],
  [57, "La", "Lantan", 138.9, 1, 8, "lantan"],
  [58, "Ce", "Xeri", 140.1, 2, 8, "lantan"],
  [59, "Pr", "Prazeodim", 140.9, 3, 8, "lantan"],
  [60, "Nd", "Neodim", 144.2, 4, 8, "lantan"],
  [61, "Pm", "Prometi", 145, 5, 8, "lantan"],
  [62, "Sm", "Samari", 150.4, 6, 8, "lantan"],
  [63, "Eu", "Europi", 152.0, 7, 8, "lantan"],
  [64, "Gd", "Gadolini", 157.3, 8, 8, "lantan"],
  [65, "Tb", "Tebi", 158.9, 9, 8, "lantan"],
  [66, "Dy", "Đysprosi", 162.5, 10, 8, "lantan"],
  [67, "Ho", "Holmi", 164.9, 11, 8, "lantan"],
  [68, "Er", "Erbi", 167.3, 12, 8, "lantan"],
  [69, "Tm", "Tuli", 168.9, 13, 8, "lantan"],
  [70, "Yb", "Ytecbi", 173.0, 14, 8, "lantan"],
  [71, "Lu", "Luteti", 175.0, 15, 8, "lantan"],
  [72, "Hf", "Hafni", 178.5, 4, 6, "chuyen-tiep"],
  [73, "Ta", "Tantal", 180.9, 5, 6, "chuyen-tiep"],
  [74, "W", "Vonfram", 183.8, 6, 6, "chuyen-tiep"],
  [75, "Re", "Reni", 186.2, 7, 6, "chuyen-tiep"],
  [76, "Os", "Osmi", 190.2, 8, 6, "chuyen-tiep"],
  [77, "Ir", "Iridi", 192.2, 9, 6, "chuyen-tiep"],
  [78, "Pt", "Platin", 195.1, 10, 6, "chuyen-tiep"],
  [79, "Au", "Vàng", 197.0, 11, 6, "chuyen-tiep"],
  [80, "Hg", "Thủy ngân", 200.6, 12, 6, "chuyen-tiep"],
  [81, "Tl", "Tali", 204.4, 13, 6, "hau-chuyen-tiep"],
  [82, "Pb", "Chì", 207.2, 14, 6, "hau-chuyen-tiep"],
  [83, "Bi", "Bismut", 209.0, 15, 6, "hau-chuyen-tiep"],
  [84, "Po", "Poloni", 209, 16, 6, "a-kim"],
  [85, "At", "Astatin", 210, 17, 6, "halogen"],
  [86, "Rn", "Radon", 222, 18, 6, "khi-hiem"],
  [87, "Fr", "Franxi", 223, 1, 7, "kiem"],
  [88, "Ra", "Radi", 226, 2, 7, "kiem-tho"],
  [89, "Ac", "Actini", 227, 1, 9, "actini"],
  [90, "Th", "Thori", 232.0, 2, 9, "actini"],
  [91, "Pa", "Protactini", 231.0, 3, 9, "actini"],
  [92, "U", "Urani", 238.0, 4, 9, "actini"],
  [93, "Np", "Neptuni", 237, 5, 9, "actini"],
  [94, "Pu", "Plutoni", 244, 6, 9, "actini"],
  [95, "Am", "Amerixi", 243, 7, 9, "actini"],
  [96, "Cm", "Curi", 247, 8, 9, "actini"],
  [97, "Bk", "Berkeli", 247, 9, 9, "actini"],
  [98, "Cf", "Californi", 251, 10, 9, "actini"],
  [99, "Es", "Einsteini", 252, 11, 9, "actini"],
  [100, "Fm", "Fecmi", 257, 12, 9, "actini"],
  [101, "Md", "Mendelevi", 258, 13, 9, "actini"],
  [102, "No", "Nobeli", 259, 14, 9, "actini"],
  [103, "Lr", "Lorenxi", 266, 15, 9, "actini"],
  [104, "Rf", "Rutherfordi", 267, 4, 7, "chuyen-tiep"],
  [105, "Db", "Dubni", 268, 5, 7, "chuyen-tiep"],
  [106, "Sg", "Seaborgi", 269, 6, 7, "chuyen-tiep"],
  [107, "Bh", "Bohri", 270, 7, 7, "chuyen-tiep"],
  [108, "Hs", "Hassi", 269, 8, 7, "chuyen-tiep"],
  [109, "Mt", "Meitneri", 278, 9, 7, "chuyen-tiep"],
  [110, "Ds", "Darmstadti", 281, 10, 7, "chuyen-tiep"],
  [111, "Rg", "Roentgeni", 282, 11, 7, "chuyen-tiep"],
  [112, "Cn", "Copernixi", 285, 12, 7, "chuyen-tiep"],
  [113, "Nh", "Nihoni", 286, 13, 7, "hau-chuyen-tiep"],
  [114, "Fl", "Flerovi", 289, 14, 7, "hau-chuyen-tiep"],
  [115, "Mc", "Moscovi", 290, 15, 7, "hau-chuyen-tiep"],
  [116, "Lv", "Livermori", 293, 16, 7, "hau-chuyen-tiep"],
  [117, "Ts", "Tennessin", 294, 17, 7, "halogen"],
  [118, "Og", "Oganeson", 294, 18, 7, "khi-hiem"],
];

export const ELEMENTS: ElementInfo[] = RAW.map(([z, sym, name, mass, col, row, cat]) => ({
  z,
  sym,
  name,
  mass,
  col,
  row,
  cat,
}));

export const CAT_CLASS: Record<Category, string> = {
  kiem: "bg-clay text-surface",
  "kiem-tho": "bg-gold text-ink",
  "chuyen-tiep": "bg-sky-soft text-ink",
  "hau-chuyen-tiep": "bg-teal text-surface",
  "a-kim": "bg-leaf-soft text-ink",
  "phi-kim": "bg-leaf text-surface",
  halogen: "bg-sky text-surface",
  "khi-hiem": "bg-ink text-surface",
  lantan: "bg-gold-soft text-ink",
  actini: "bg-clay-soft text-ink",
};
