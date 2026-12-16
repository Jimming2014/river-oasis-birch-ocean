export type Lesson = {
  id: string;
  title: string;
  hint: string;
  starter: string;
  /** Runs after student code. Variable user_out is the printed text. Print exactly PASS or a short reason. */
  check: string;
};

export const LESSONS: Lesson[] = [
  {
    id: "chao",
    title: "In lời chào",
    hint: "Dùng print(...) để hiện chữ ra màn hình. Chuỗi nằm trong dấu nháy.",
    starter: '# In đúng dòng: Xin chào THCS\nprint("Xin chào THCS")\n',
    check: `
out = user_out.strip()
if out == "Xin chào THCS":
    print("PASS")
else:
    print("Cần in đúng một dòng: Xin chào THCS")
`,
  },
  {
    id: "tong",
    title: "Hàm tính tổng",
    hint: "def tong(a, b): rồi return a + b. Không cần in bên trong hàm.",
    starter: "def tong(a, b):\n    return a + b\n",
    check: `
ok = True
msg = ""
try:
    if tong(2, 3) != 5 or tong(-1, 1) != 0 or tong(10, 20) != 30:
        ok = False
        msg = "Hàm tong chưa trả về đúng tổng của hai số."
except Exception as e:
    ok = False
    msg = "Chưa có hàm tong(a, b) chạy được."
print("PASS" if ok else msg)
`,
  },
  {
    id: "chan",
    title: "Số chẵn",
    hint: "Số chẵn chia hết cho 2: n % 2 == 0. Hàm trả về True hoặc False.",
    starter: "def la_chan(n):\n    return n % 2 == 0\n",
    check: `
ok = True
try:
    if la_chan(4) is not True or la_chan(7) is not False or la_chan(0) is not True:
        ok = False
        msg = "la_chan phải trả True với số chẵn và False với số lẻ."
    else:
        msg = ""
except Exception:
    ok = False
    msg = "Chưa có hàm la_chan(n) chạy được."
print("PASS" if ok else msg)
`,
  },
  {
    id: "ds",
    title: "Trung bình danh sách",
    hint: "Tổng các phần tử chia cho số phần tử. Danh sách rỗng thì trả về 0.",
    starter: "def trung_binh(ds):\n    if not ds:\n        return 0\n    return sum(ds) / len(ds)\n",
    check: `
ok = True
try:
    if trung_binh([2, 4, 6]) != 4 or trung_binh([]) != 0:
        ok = False
        msg = "trung_binh([2, 4, 6]) phải là 4 và danh sách rỗng phải là 0."
    else:
        msg = ""
except Exception:
    ok = False
    msg = "Hàm trung_binh(ds) chưa chạy đúng."
print("PASS" if ok else msg)
`,
  },
];
