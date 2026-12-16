const RULES: Array<[RegExp, string]> = [
  [/IndentationError: expected an indented block/i, "Thiếu thụt lề sau dấu hai chấm. Dòng bên trong if, for, while hoặc def cần lùi vào (thường 4 dấu cách)."],
  [/IndentationError/i, "Lỗi thụt lề: các dòng trong cùng một khối phải thẳng hàng với nhau."],
  [/TabError/i, "Đừng trộn tab và dấu cách. Hãy dùng toàn dấu cách."],
  [/SyntaxError: invalid syntax/i, "Cú pháp chưa đúng. Kiểm tra dấu hai chấm, ngoặc tròn, ngoặc vuông và dấu nháy."],
  [/SyntaxError: unexpected EOF/i, "Code bị cụt — có thể thiếu ngoặc đóng hoặc dấu nháy."],
  [/SyntaxError: EOL while scanning string literal/i, "Chuỗi chữ chưa đóng dấu nháy."],
  [/SyntaxError/i, "Lỗi cú pháp. Đọc lại dòng được báo và so với mẫu bài."],
  [/NameError: name '(.+)' is not defined/i, "Chưa có tên “$1”. Kiểm tra chính tả, hoặc bạn quên tạo biến / hàm trước khi dùng."],
  [/NameError/i, "Dùng một tên chưa được tạo."],
  [/TypeError: unsupported operand type\(s\) for (.+): '(.+)' and '(.+)'/i, "Không thể dùng phép $1 giữa kiểu $2 và $3. Ví dụ: không cộng số với chữ nếu chưa đổi kiểu."],
  [/TypeError: can only concatenate str/i, "Muốn nối chữ với số thì đổi số thành chữ bằng str(...)."],
  [/TypeError: (.+) missing (\d+) required positional argument/i, "Hàm $1 còn thiếu $2 tham số bắt buộc."],
  [/TypeError/i, "Kiểu dữ liệu không phù hợp với phép tính hoặc hàm vừa gọi."],
  [/ZeroDivisionError/i, "Không chia được cho 0."],
  [/IndexError/i, "Chỉ số nằm ngoài danh sách. Nhớ: phần tử đầu là 0, phần tử cuối là độ dài trừ 1."],
  [/KeyError: '?(.+?)'?/i, "Từ điển không có khóa “$1”."],
  [/KeyError/i, "Không tìm thấy khóa trong từ điển."],
  [/ValueError/i, "Giá trị không hợp lệ với hàm này (ví dụ int(\"abc\") không đổi được thành số)."],
  [/AttributeError: '(.+)' object has no attribute '(.+)'/i, "Kiểu $1 không có thuộc tính hoặc phương thức “$2”."],
  [/AttributeError/i, "Đối tượng không có thuộc tính vừa gọi."],
  [/RecursionError/i, "Hàm gọi chính nó quá nhiều lần mà không có điểm dừng."],
  [/ModuleNotFoundError: No module named '(.+)'/i, "Không có thư viện “$1” trong sân chơi này. Hãy dùng thư viện có sẵn của Python."],
];

export function translatePythonError(raw: string): string {
  const text = raw.replace(/\u001b\[[0-9;]*m/g, "").trim();
  for (const [re, msg] of RULES) {
    const m = text.match(re);
    if (!m) continue;
    return msg.replace(/\$(\d+)/g, (_, i) => m[Number(i)] ?? "");
  }
  const line = text.split("\n").filter(Boolean).slice(-3).join("\n");
  return line ? `Python báo lỗi:\n${line}` : "Có lỗi khi chạy code.";
}
