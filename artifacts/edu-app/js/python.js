let pyodide = null;
let pyodideReady = false;

async function loadPyodide() {
  if (pyodideReady) return;
  const status = document.getElementById('python-status');
  if (status) status.textContent = 'Đang tải Python...';
  try {
    pyodide = await loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
    });
    pyodideReady = true;
    if (status) {
      status.textContent = 'Sẵn sàng ✓';
      status.className = 'status success';
    }
  } catch (err) {
    if (status) {
      status.textContent = 'Lỗi tải Python';
      status.className = 'status error';
    }
    console.error(err);
  }
}

function initPythonUI() {
  // Load examples
  const select = document.getElementById('python-examples');
  if (select && !select._bound) {
    select._bound = true;
    select.addEventListener('change', (e) => {
      const key = e.target.value;
      if (key && pythonExamples[key]) {
        document.getElementById('python-code').value = pythonExamples[key];
      }
    });
  }

  // Start loading Pyodide in background
  loadPyodide();
}

function translateError(errMsg) {
  let translated = errMsg;

  // Translate error type
  for (const [en, vi] of Object.entries(errorTranslations)) {
    if (errMsg.includes(en)) {
      translated = translated.replace(en, vi);
      break;
    }
  }

  // Common patterns
  translated = translated
    .replace(/name '(.+?)' is not defined/gi, "Tên '$1' chưa được định nghĩa")
    .replace(/unexpected EOF while parsing/gi, "Thiếu dấu đóng ngoặc hoặc khối lệnh chưa hoàn chỉnh")
    .replace(/invalid syntax/gi, "Cú pháp không hợp lệ")
    .replace(/list index out of range/gi, "Chỉ số danh sách vượt quá phạm vi")
    .replace(/division by zero/gi, "Không thể chia cho 0")
    .replace(/unsupported operand type/gi, "Kiểu dữ liệu không hỗ trợ phép toán này")
    .replace(/'(.+?)' object has no attribute '(.+?)'/gi, "Đối tượng '$1' không có thuộc tính '$2'")
    .replace(/expected an indented block/gi, "Cần thụt lề (indentation) cho khối lệnh")
    .replace(/unindent does not match any outer indentation level/gi, "Thụt lề không khớp với mức bên ngoài");

  return translated;
}

async function runPython() {
  const code = document.getElementById('python-code').value;
  const outputEl = document.getElementById('python-output');
  const status = document.getElementById('python-status');

  if (!code.trim()) {
    outputEl.textContent = '⚠️ Hãy viết code trước khi chạy!';
    return;
  }

  if (!pyodideReady) {
    outputEl.textContent = '⏳ Đang tải môi trường Python, vui lòng đợi vài giây rồi thử lại...';
    await loadPyodide();
    if (!pyodideReady) return;
  }

  status.textContent = 'Đang chạy...';
  status.className = 'status';
  outputEl.textContent = '';

  try {
    // Capture stdout
    pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
`);

    // Run user code
    await pyodide.runPythonAsync(code);

    // Get output
    const stdout = pyodide.runPython('sys.stdout.getvalue()');
    const stderr = pyodide.runPython('sys.stderr.getvalue()');

    if (stderr) {
      outputEl.textContent = '⚠️ Cảnh báo:\n' + stderr + '\n\n' + (stdout || '');
    } else {
      outputEl.textContent = stdout || '(Không có output – hãy dùng print() để in kết quả)';
    }

    status.textContent = 'Thành công ✓';
    status.className = 'status success';

    // Reward XP first successful run
    if (!state.badges.includes('first_code')) {
      state.badges.push('first_code');
      addXP(20, '– Chạy code Python đầu tiên!');
      saveState();
      updateBadges();
    } else {
      addXP(5, '– Chạy code thành công');
    }
  } catch (err) {
    const msg = err.message || String(err);
    const viMsg = translateError(msg);
    outputEl.textContent = '❌ Lỗi:\n' + viMsg + '\n\n--- Chi tiết gốc ---\n' + msg;
    status.textContent = 'Có lỗi';
    status.className = 'status error';
  }
}

function clearPython() {
  document.getElementById('python-code').value = '';
  document.getElementById('python-output').textContent = '';
  document.getElementById('python-status').textContent = '';
  document.getElementById('python-examples').value = '';
}
