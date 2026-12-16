import{a as e,i as t,n,r,t as i}from"./progress-DjedzZLB.js";import{c as a,o,s}from"./index-nXIubHC_.js";var c=a(s()),l=[{id:`chao`,title:`In lời chào`,hint:`Dùng print(...) để hiện chữ ra màn hình. Chuỗi nằm trong dấu nháy.`,starter:`# In đúng dòng: Xin chào THCS
print("Xin chào THCS")
`,check:`
out = user_out.strip()
if out == "Xin chào THCS":
    print("PASS")
else:
    print("Cần in đúng một dòng: Xin chào THCS")
`},{id:`tong`,title:`Hàm tính tổng`,hint:`def tong(a, b): rồi return a + b. Không cần in bên trong hàm.`,starter:`def tong(a, b):
    return a + b
`,check:`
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
`},{id:`chan`,title:`Số chẵn`,hint:`Số chẵn chia hết cho 2: n % 2 == 0. Hàm trả về True hoặc False.`,starter:`def la_chan(n):
    return n % 2 == 0
`,check:`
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
`},{id:`ds`,title:`Trung bình danh sách`,hint:`Tổng các phần tử chia cho số phần tử. Danh sách rỗng thì trả về 0.`,starter:`def trung_binh(ds):
    if not ds:
        return 0
    return sum(ds) / len(ds)
`,check:`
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
`}],u=[[/IndentationError: expected an indented block/i,`Thiếu thụt lề sau dấu hai chấm. Dòng bên trong if, for, while hoặc def cần lùi vào (thường 4 dấu cách).`],[/IndentationError/i,`Lỗi thụt lề: các dòng trong cùng một khối phải thẳng hàng với nhau.`],[/TabError/i,`Đừng trộn tab và dấu cách. Hãy dùng toàn dấu cách.`],[/SyntaxError: invalid syntax/i,`Cú pháp chưa đúng. Kiểm tra dấu hai chấm, ngoặc tròn, ngoặc vuông và dấu nháy.`],[/SyntaxError: unexpected EOF/i,`Code bị cụt — có thể thiếu ngoặc đóng hoặc dấu nháy.`],[/SyntaxError: EOL while scanning string literal/i,`Chuỗi chữ chưa đóng dấu nháy.`],[/SyntaxError/i,`Lỗi cú pháp. Đọc lại dòng được báo và so với mẫu bài.`],[/NameError: name '(.+)' is not defined/i,`Chưa có tên “$1”. Kiểm tra chính tả, hoặc bạn quên tạo biến / hàm trước khi dùng.`],[/NameError/i,`Dùng một tên chưa được tạo.`],[/TypeError: unsupported operand type\(s\) for (.+): '(.+)' and '(.+)'/i,`Không thể dùng phép $1 giữa kiểu $2 và $3. Ví dụ: không cộng số với chữ nếu chưa đổi kiểu.`],[/TypeError: can only concatenate str/i,`Muốn nối chữ với số thì đổi số thành chữ bằng str(...).`],[/TypeError: (.+) missing (\d+) required positional argument/i,`Hàm $1 còn thiếu $2 tham số bắt buộc.`],[/TypeError/i,`Kiểu dữ liệu không phù hợp với phép tính hoặc hàm vừa gọi.`],[/ZeroDivisionError/i,`Không chia được cho 0.`],[/IndexError/i,`Chỉ số nằm ngoài danh sách. Nhớ: phần tử đầu là 0, phần tử cuối là độ dài trừ 1.`],[/KeyError: '?(.+?)'?/i,`Từ điển không có khóa “$1”.`],[/KeyError/i,`Không tìm thấy khóa trong từ điển.`],[/ValueError/i,`Giá trị không hợp lệ với hàm này (ví dụ int("abc") không đổi được thành số).`],[/AttributeError: '(.+)' object has no attribute '(.+)'/i,`Kiểu $1 không có thuộc tính hoặc phương thức “$2”.`],[/AttributeError/i,`Đối tượng không có thuộc tính vừa gọi.`],[/RecursionError/i,`Hàm gọi chính nó quá nhiều lần mà không có điểm dừng.`],[/ModuleNotFoundError: No module named '(.+)'/i,`Không có thư viện “$1” trong sân chơi này. Hãy dùng thư viện có sẵn của Python.`]];function d(e){let t=e.replace(/\u001b\[[0-9;]*m/g,``).trim();for(let[e,n]of u){let r=t.match(e);if(r)return n.replace(/\$(\d+)/g,(e,t)=>r[Number(t)]??``)}let n=t.split(`
`).filter(Boolean).slice(-3).join(`
`);return n?`Python báo lỗi:\n${n}`:`Có lỗi khi chạy code.`}var f=`https://cdn.jsdelivr.net/pyodide/v0.26.4/full/`,p=null;function m(){return window.loadPyodide?Promise.resolve():new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`${f}pyodide.js`,n.onload=()=>e(),n.onerror=()=>t(Error(`Không tải được môi trường Python. Kiểm tra mạng rồi thử lại.`)),document.head.appendChild(n)})}function h(){return p||=(async()=>(await m(),window.loadPyodide({indexURL:f})))().catch(e=>{throw p=null,e}),p}async function g(e,t){let n=await h(),r=`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
try:
${e.replace(/\t/g,`    `).split(`
`).map(e=>`    `+e).join(`
`)||`    pass`}
except Exception as _e:
    sys.stdout = sys.__stdout__
    raise
user_out = sys.stdout.getvalue()
`;try{await n.runPythonAsync(r)}catch(e){return{output:``,errorVi:d(e instanceof Error?e.message:String(e)),passed:!1,reason:``}}let i=String(await n.runPythonAsync(`user_out`));if(!t)return{output:i,errorVi:null,passed:null,reason:``};try{await n.runPythonAsync(`
sys.stdout = StringIO()
${t}
_verdict = sys.stdout.getvalue().strip()
`)}catch(e){return{output:i,errorVi:d(e instanceof Error?e.message:String(e)),passed:!1,reason:``}}let a=String(await n.runPythonAsync(`_verdict`)).trim();return a===`PASS`?{output:i,errorVi:null,passed:!0,reason:`Đạt bài tập.`}:{output:i,errorVi:null,passed:!1,reason:a||`Chưa đạt. Đọc gợi ý và thử lại.`}}var _=o();function v(){let[a,o]=(0,c.useState)(n),[s,u]=(0,c.useState)(l[0].id),[d,f]=(0,c.useState)(!1),[p,m]=(0,c.useState)(l[0].starter),[h,v]=(0,c.useState)(`idle`),[y,b]=(0,c.useState)(null);(0,c.useEffect)(()=>{o(t(r()))},[]);let x=l.find(e=>e.id===s)??l[0];function S(e){let t=l.find(t=>t.id===e)??l[0];u(t.id),f(!1),m(t.starter),b(null)}async function C(){v(e=>e===`idle`?`loading`:`running`),v(`running`);try{let e=await g(p,d?null:x.check);if(b(e),v(`idle`),e.passed&&a&&!a.pythonDone.includes(x.id)){let e=[...a.pythonDone,x.id],t={...a,pythonDone:e};t=i(t,20,e.length>=l.length?`python-xong`:void 0),o(t)}}catch(e){b({output:``,errorVi:e instanceof Error?e.message:`Không chạy được.`,passed:!1,reason:``}),v(`idle`)}}return(0,_.jsx)(e,{progress:a,children:(0,_.jsxs)(`main`,{className:`grid gap-4 lg:grid-cols-[220px_1fr]`,children:[(0,_.jsxs)(`aside`,{className:`flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible`,children:[l.map(e=>{let t=a.pythonDone.includes(e.id),n=!d&&e.id===x.id;return(0,_.jsxs)(`button`,{type:`button`,onClick:()=>S(e.id),className:`tap shrink-0 rounded-xl px-3 text-left text-sm ring-1 ${n?`bg-teal text-surface ring-teal`:`bg-surface text-ink ring-line`}`,children:[(0,_.jsx)(`span`,{className:`block font-medium`,children:e.title}),(0,_.jsx)(`span`,{className:`text-xs ${n?`text-surface/80`:`text-muted`}`,children:t?`Đã đạt`:`Chưa đạt`})]},e.id)}),(0,_.jsx)(`button`,{type:`button`,onClick:()=>{f(!0),b(null)},className:`tap shrink-0 rounded-xl px-3 text-left text-sm ring-1 ${d?`bg-teal text-surface ring-teal`:`bg-surface ring-line`}`,children:`Chạy tự do`})]}),(0,_.jsxs)(`section`,{className:`min-w-0`,children:[(0,_.jsx)(`h1`,{className:`text-xl font-semibold`,children:d?`Chạy tự do`:x.title}),!d&&(0,_.jsx)(`p`,{className:`mt-1 text-sm text-muted`,children:x.hint}),(0,_.jsx)(`label`,{className:`mt-3 block text-sm font-medium`,htmlFor:`code`,children:`Code của bạn`}),(0,_.jsx)(`textarea`,{id:`code`,value:p,onChange:e=>m(e.target.value),spellCheck:!1,className:`mt-1 h-56 w-full resize-y rounded-xl bg-ink p-3 font-mono text-sm text-surface outline-none ring-1 ring-ink`}),(0,_.jsxs)(`div`,{className:`mt-3 flex flex-wrap gap-2`,children:[(0,_.jsx)(`button`,{type:`button`,onClick:C,disabled:h!==`idle`,className:`tap rounded-xl bg-teal px-4 font-medium text-surface disabled:opacity-60`,children:h===`idle`?`Chạy`:`Đang chạy…`}),!d&&(0,_.jsx)(`button`,{type:`button`,onClick:()=>{m(x.starter),b(null)},className:`tap rounded-xl bg-surface px-4 ring-1 ring-line`,children:`Mã mẫu`})]}),h===`loading`||h===`running`?(0,_.jsx)(`p`,{className:`mt-3 text-sm text-muted`,children:`Lần đầu cần tải Python (vài MB). Các lần sau sẽ nhanh hơn.`}):null,y&&(0,_.jsxs)(`div`,{className:`mt-4 space-y-3`,children:[y.errorVi&&(0,_.jsx)(`div`,{className:`rounded-xl bg-bad-soft p-3 text-sm whitespace-pre-wrap text-bad`,children:y.errorVi}),y.passed===!0&&(0,_.jsxs)(`div`,{className:`rounded-xl bg-ok-soft p-3 text-sm font-medium text-ok`,children:[y.reason,` +20 XP`]}),y.passed===!1&&y.reason&&!y.errorVi&&(0,_.jsx)(`div`,{className:`rounded-xl bg-clay-soft p-3 text-sm text-ink`,children:y.reason}),(0,_.jsxs)(`div`,{children:[(0,_.jsx)(`p`,{className:`text-xs font-medium uppercase tracking-wide text-muted`,children:`Kết quả in ra`}),(0,_.jsx)(`pre`,{className:`mt-1 min-h-16 overflow-x-auto rounded-xl bg-surface p-3 font-mono text-sm ring-1 ring-line`,children:y.output||`(không in gì)`})]})]})]})]})})}export{v as component};