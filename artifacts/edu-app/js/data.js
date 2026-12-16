// ===== DỮ LIỆU TỪ VỰNG TIẾNG ANH =====
const vocabTopics = [
  {
    id: "school",
    name: "Trường học",
    emoji: "🏫",
    words: [
      { en: "classroom", phonetic: "/ˈklæs.ruːm/", vi: "lớp học", example: "We study in the classroom." },
      { en: "homework", phonetic: "/ˈhəʊm.wɜːk/", vi: "bài tập về nhà", example: "I have a lot of homework today." },
      { en: "teacher", phonetic: "/ˈtiː.tʃər/", vi: "giáo viên", example: "My teacher is very kind." },
      { en: "student", phonetic: "/ˈstjuː.dənt/", vi: "học sinh", example: "She is a good student." },
      { en: "exam", phonetic: "/ɪɡˈzæm/", vi: "kỳ thi", example: "The final exam is next week." },
      { en: "library", phonetic: "/ˈlaɪ.brər.i/", vi: "thư viện", example: "I borrow books from the library." },
      { en: "subject", phonetic: "/ˈsʌb.dʒekt/", vi: "môn học", example: "Math is my favorite subject." },
      { en: "notebook", phonetic: "/ˈnəʊt.bʊk/", vi: "vở ghi", example: "Please write in your notebook." }
    ]
  },
  {
    id: "technology",
    name: "Công nghệ",
    emoji: "💻",
    words: [
      { en: "computer", phonetic: "/kəmˈpjuː.tər/", vi: "máy tính", example: "I use a computer every day." },
      { en: "software", phonetic: "/ˈsɒft.weər/", vi: "phần mềm", example: "This software is free." },
      { en: "internet", phonetic: "/ˈɪn.tə.net/", vi: "mạng internet", example: "The internet is very useful." },
      { en: "website", phonetic: "/ˈweb.saɪt/", vi: "trang web", example: "Visit our official website." },
      { en: "password", phonetic: "/ˈpɑːs.wɜːd/", vi: "mật khẩu", example: "Don't share your password." },
      { en: "download", phonetic: "/ˌdaʊnˈləʊd/", vi: "tải xuống", example: "Download the app now." },
      { en: "application", phonetic: "/ˌæp.lɪˈkeɪ.ʃən/", vi: "ứng dụng", example: "This is a useful application." },
      { en: "data", phonetic: "/ˈdeɪ.tə/", vi: "dữ liệu", example: "We need more data." }
    ]
  },
  {
    id: "environment",
    name: "Môi trường",
    emoji: "🌍",
    words: [
      { en: "pollution", phonetic: "/pəˈluː.ʃən/", vi: "ô nhiễm", example: "Air pollution is a serious problem." },
      { en: "recycle", phonetic: "/ˌriːˈsaɪ.kəl/", vi: "tái chế", example: "We should recycle plastic bottles." },
      { en: "climate", phonetic: "/ˈklaɪ.mət/", vi: "khí hậu", example: "Climate change affects everyone." },
      { en: "forest", phonetic: "/ˈfɒr.ɪst/", vi: "rừng", example: "Protect the tropical forest." },
      { en: "energy", phonetic: "/ˈen.ə.dʒi/", vi: "năng lượng", example: "Solar energy is clean." },
      { en: "waste", phonetic: "/weɪst/", vi: "rác thải", example: "Reduce plastic waste." },
      { en: "protect", phonetic: "/prəˈtekt/", vi: "bảo vệ", example: "We must protect wildlife." },
      { en: "environment", phonetic: "/ɪnˈvaɪ.rən.mənt/", vi: "môi trường", example: "Save the environment." }
    ]
  },
  {
    id: "daily",
    name: "Hoạt động hàng ngày",
    emoji: "⏰",
    words: [
      { en: "wake up", phonetic: "/weɪk ʌp/", vi: "thức dậy", example: "I wake up at 6 a.m." },
      { en: "breakfast", phonetic: "/ˈbrek.fəst/", vi: "bữa sáng", example: "I have breakfast every morning." },
      { en: "commute", phonetic: "/kəˈmjuːt/", vi: "đi lại (đến chỗ làm/học)", example: "My commute takes 30 minutes." },
      { en: "schedule", phonetic: "/ˈʃed.juːl/", vi: "lịch trình", example: "Check your schedule carefully." },
      { en: "exercise", phonetic: "/ˈek.sə.saɪz/", vi: "tập thể dục", example: "I exercise three times a week." },
      { en: "relax", phonetic: "/rɪˈlæks/", vi: "thư giãn", example: "I like to relax on weekends." },
      { en: "hobby", phonetic: "/ˈhɒb.i/", vi: "sở thích", example: "Reading is my hobby." },
      { en: "routine", phonetic: "/ruːˈtiːn/", vi: "thói quen hàng ngày", example: "Having a morning routine is good." }
    ]
  }
];

// ===== DỮ LIỆU ĐỊA LÝ VIỆT NAM =====
const provinces = [
  { name: "Hà Nội", region: "Đồng bằng sông Hồng", climate: "Nhiệt đới gió mùa", population: "~8.5 triệu", famous: "Thủ đô, Hồ Gươm, Phố cổ" },
  { name: "TP. Hồ Chí Minh", region: "Đông Nam Bộ", climate: "Nhiệt đới cận xích đạo", population: "~9.5 triệu", famous: "Trung tâm kinh tế, Chợ Bến Thành" },
  { name: "Đà Nẵng", region: "Duyên hải Nam Trung Bộ", climate: "Nhiệt đới gió mùa", population: "~1.2 triệu", famous: "Cầu Rồng, biển Mỹ Khê" },
  { name: "Huế", region: "Bắc Trung Bộ", climate: "Nhiệt đới gió mùa", population: "~1.1 triệu", famous: "Kinh thành, sông Hương" },
  { name: "Hải Phòng", region: "Đồng bằng sông Hồng", climate: "Nhiệt đới gió mùa", population: "~2 triệu", famous: "Cảng biển lớn, Đồ Sơn" },
  { name: "Cần Thơ", region: "Đồng bằng sông Cửu Long", climate: "Nhiệt đới gió mùa", population: "~1.2 triệu", famous: "Chợ nổi Cái Răng" },
  { name: "Nha Trang", region: "Duyên hải Nam Trung Bộ", climate: "Nhiệt đới", population: "~0.5 triệu", famous: "Biển đẹp, tháp Chàm" },
  { name: "Đà Lạt", region: "Tây Nguyên", climate: "Ôn đới hải dương", population: "~0.4 triệu", famous: "Thành phố ngàn hoa" },
  { name: "Quảng Ninh", region: "Đông Bắc", climate: "Nhiệt đới gió mùa", population: "~1.3 triệu", famous: "Vịnh Hạ Long" },
  { name: "Lào Cai", region: "Tây Bắc", climate: "Nhiệt đới gió mùa miền núi", population: "~0.7 triệu", famous: "Sa Pa, Fansipan" },
  { name: "Nghệ An", region: "Bắc Trung Bộ", climate: "Nhiệt đới gió mùa", population: "~3.4 triệu", famous: "Quê Bác Hồ, Cửa Lò" },
  { name: "Bình Dương", region: "Đông Nam Bộ", climate: "Nhiệt đới cận xích đạo", population: "~2.5 triệu", famous: "Khu công nghiệp" },
  { name: "An Giang", region: "Đồng bằng sông Cửu Long", climate: "Nhiệt đới gió mùa", population: "~1.9 triệu", famous: "Núi Cấm, Châu Đốc" },
  { name: "Thanh Hóa", region: "Bắc Trung Bộ", climate: "Nhiệt đới gió mùa", population: "~3.6 triệu", famous: "Sầm Sơn, Thành nhà Hồ" },
  { name: "Khánh Hòa", region: "Duyên hải Nam Trung Bộ", climate: "Nhiệt đới", population: "~1.2 triệu", famous: "Nha Trang, Cam Ranh" }
];

const geoQuizTypes = [
  { type: "province_region", question: (p) => `Tỉnh/thành nào thuộc vùng ${p.region}?` },
  { type: "famous", question: (p) => `Địa danh nổi tiếng nào gắn với ${p.name}?` },
  { type: "climate", question: (p) => `Khí hậu đặc trưng của ${p.name} là gì?` }
];

// Python examples
const pythonExamples = {
  hello: `# Chương trình Hello World
print("Xin chào EduPlay!")
print("Chào mừng bạn đến với Python!")`,

  sum: `# Tính tổng từ 1 đến n
n = 10
tong = 0
for i in range(1, n + 1):
    tong += i
print(f"Tổng từ 1 đến {n} là: {tong}")`,

  list: `# Làm việc với danh sách (list)
mon_hoc = ["Toán", "Lý", "Hóa", "Tin", "Anh"]
print("Các môn học:")
for mon in mon_hoc:
    print("-", mon)
print(f"Tổng số môn: {len(mon_hoc)}")`,

  function: `# Định nghĩa và gọi hàm
def chao(ten):
    return f"Xin chào, {ten}! Chúc bạn học tốt."

print(chao("Minh"))
print(chao("Lan"))`,

  dict: `# Dictionary - từ điển
hoc_sinh = {
    "tên": "Nguyễn Văn A",
    "lớp": "12A1",
    "điểm": 8.5
}
print("Thông tin học sinh:")
for key, value in hoc_sinh.items():
    print(f"  {key}: {value}")`
};

// Error translation map (common Python errors → Vietnamese)
const errorTranslations = {
  "SyntaxError": "Lỗi cú pháp",
  "NameError": "Lỗi tên biến/hàm chưa được định nghĩa",
  "TypeError": "Lỗi kiểu dữ liệu",
  "ValueError": "Lỗi giá trị không hợp lệ",
  "IndexError": "Lỗi chỉ số vượt quá phạm vi danh sách",
  "KeyError": "Lỗi khóa không tồn tại trong dictionary",
  "ZeroDivisionError": "Lỗi chia cho 0",
  "IndentationError": "Lỗi thụt lề (indentation)",
  "AttributeError": "Lỗi thuộc tính không tồn tại",
  "ImportError": "Lỗi không tìm thấy module",
  "ModuleNotFoundError": "Lỗi không tìm thấy module",
  "FileNotFoundError": "Lỗi không tìm thấy tệp",
  "RuntimeError": "Lỗi thời gian chạy",
  "RecursionError": "Lỗi đệ quy quá sâu",
  "MemoryError": "Lỗi hết bộ nhớ"
};
