# EduPlay – Sân chơi học tập (MVP)

Ứng dụng giáo dục PWA (Progressive Web App) dành cho học sinh THPT.

## Tính năng hiện có

### 1. 🐍 Sân chơi Python
- Viết và chạy code Python **thật** ngay trên trình duyệt (dùng Pyodide)
- Báo lỗi được dịch sang tiếng Việt dễ hiểu
- Có sẵn các ví dụ: Hello World, vòng lặp, list, hàm, dictionary

### 2. 🇬🇧 Từ vựng tiếng Anh + trò chơi
- 4 chủ đề: Trường học, Công nghệ, Môi trường, Hoạt động hàng ngày
- Flashcard lật mặt (từ – phiên âm – nghĩa – ví dụ)
- Trò chơi **Ghép từ**
- Quiz trắc nghiệm ngẫu nhiên
- Hệ thống điểm XP và huy hiệu

### 3. 🗺️ Bản đồ / Trò chơi Địa lý Việt Nam
- Đố vị trí tỉnh/thành theo vùng, khí hậu, địa danh nổi tiếng
- Xem thông tin chi tiết các tỉnh
- Chế độ Thử thách (8 câu nhanh)

### Hệ thống chung
- Điểm kinh nghiệm (XP)
- Chuỗi ngày học liên tiếp (streak)
- Huy hiệu (badge)
- Lưu tiến độ trên máy (localStorage)
- Hỗ trợ cài đặt như app trên điện thoại (PWA)

## Cách chạy

### Cách 1: Mở trực tiếp
1. Giải nén file `EduPlay-MVP.zip`
2. Mở file `edu-app/index.html` bằng trình duyệt (Chrome/Edge khuyến nghị)

> **Lưu ý**: Một số trình duyệt chặn module khi mở file://. Nên dùng cách 2.

### Cách 2: Chạy local server (khuyến nghị)
```bash
cd edu-app
python -m http.server 8080
# rồi mở http://localhost:8080
```

Hoặc dùng Live Server trong VS Code.

### Cài như app trên điện thoại
1. Mở trang web bằng Chrome trên Android / Safari trên iOS
2. Chọn “Thêm vào màn hình chính” / “Add to Home Screen”

## Công nghệ
- HTML + CSS + Vanilla JS
- Pyodide (Python in browser)
- PWA (manifest + service worker)
- localStorage để lưu tiến độ

## Hướng phát triển tiếp theo
- Thêm backend + tài khoản người dùng
- AI gợi ý bài tập theo điểm yếu
- Phòng thí nghiệm ảo Toán – Lý – Hóa
- Quản lý lớp & thi trực tuyến
- Hội thoại AI luyện nói tiếng Anh
- Dòng thời gian Lịch sử tương tác
- Hành trình khám phá Việt Nam liên môn
