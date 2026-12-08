// ============================================================
// Grade 6 — Đề kiểm tra cuối học kỳ 1:  final-g6.html?de=1 (thêm đề: thêm vào EXAMS + nút trong final-g6.html + thẻ trong lessons-g6.html)
//
// Cùng cách chạy với final-g4.js (bài KIỂM TRA: làm một lần, không báo đúng/sai từng câu, nộp xong chấm điểm /10).
// Mỗi phần là một tab đánh số; section-lock.js mở khoá lần lượt.
// Mỗi phần chỉ có MỘT thẻ "Xong rồi!" (không có phần nhỏ) nên không cần data-part-done.
// Lưu lên Dashboard: unitId "g6-final<số đề>", section "exercises".
// Ảnh: img/g6-final<đề>-*.jpg (cắt từ đề cô Hiền gửi).
// EXAM.startNum: số câu đầu tiên (đề gốc bắt đầu từ câu 9) — đánh số liên tục qua các phần.
// Phần "type" có item.lead (vd "It's"): em gõ cả câu hoặc chỉ phần sau lead đều được.
// ============================================================

const EXAMS = {
  // Đề 1: đề cô Hiền gửi, phần LANGUAGE FOCUS → WRITING (câu 9–40), không kèm đáp án → đáp án tự soạn. 32 câu.
  // Đoạn văn "A lesson in school…" trong đề gốc đánh số (37)–(40) nhưng ô trả lời là 31–34 → dùng 31–34.
  1: {
    continuousNum: true,
    startNum: 9,
    parts: [
      {
        key: "pron", roman: "P1", name: "Pronunciation", type: "mcq",
        instruction: "Chọn từ có phần gạch chân phát âm KHÁC các từ còn lại.",
        items: [
          { q: "Phần gạch chân nào phát âm khác?", options: ["f[i]lm", "c[i]ty", "coff[ee]", "pol[i]ce"], answer: 3, explain: "police /pəˈliːs/ đọc /iː/ (âm dài, có trọng âm); film, city, coffee đọc /ɪ/ hoặc /i/ ngắn." },
          { q: "Phần gạch chân nào phát âm khác?", options: ["s[ee]", "t[ea]m", "sl[i]m", "str[ee]t"], answer: 2, explain: "slim đọc /ɪ/ (ngắn); see, team, street đọc /iː/ (dài)." },
        ],
      },
      {
        key: "sign", roman: "P2", name: "Signs and notices", type: "mcq",
        instruction: "Nhìn biển báo / thông báo và chọn nghĩa đúng A, B, C hoặc D.",
        oneCol: true,
        items: [
          { pic: "img/g6-final1-sign-1.jpg", q: "What is the meaning of the sign?", options: ["You can use your phone here.", "No mobile phones allowed.", "Always answer your phone in class.", "Phones must be charged before use."], answer: 1, explain: "Hình điện thoại bị gạch chéo → không được dùng điện thoại." },
          { pic: "img/g6-final1-sign-2.jpg", q: "What is the meaning of the message?", options: ["No eating or drinking allowed", "Return books on time", "Keep quiet in the library", "Computers are for research only"], answer: 2, explain: "LIBRARY – PLEASE KEEP QUIET: giữ trật tự trong thư viện." },
        ],
      },
      {
        key: "choose", roman: "P3", name: "Choose A, B, C or D", type: "mcq",
        instruction: "Chọn đáp án đúng A, B, C hoặc D để hoàn thành câu.",
        items: [
          { q: "If you travel to England, you can visit Buckingham ___.", options: ["palace", "square", "temple", "railway station"], answer: 0, explain: "Buckingham Palace: Cung điện Buckingham." },
          { q: "We live in a very ___ area. There are a lot of vehicles and noise.", options: ["quiet", "convenient", "noisy", "expensive"], answer: 2, explain: "Nhiều xe cộ và tiếng ồn → noisy (ồn ào)." },
          { q: "The summer camp is for students ___ between 10 and 15.", options: ["age", "aged", "aging", "ages"], answer: 1, explain: "aged + độ tuổi: students aged between 10 and 15 (học sinh từ 10 đến 15 tuổi)." },
          { q: "Tra Co beach is ___ beach in Viet Nam.", options: ["the longest", "longest", "longer", "long"], answer: 0, explain: "So sánh nhất của tính từ ngắn: the + adj-est → the longest." },
          { q: "You ___ travel alone to the mountain. Please remember to go in group.", options: ["must", "should", "mustn't", "don't"], answer: 2, explain: "Nhớ đi theo nhóm → KHÔNG ĐƯỢC đi một mình: mustn't." },
          { q: "People think Ayers rock is ___ in the evening when it's red.", options: ["good", "better", "best", "the best"], answer: 3, explain: "So sánh nhất của good là the best." },
          { q: "A ___ is a large thick bag for sleeping in, especially when you are camping.", options: ["sleeping bag", "sleepy bag", "bag sleeping", "bag sleepy"], answer: 0, explain: "sleeping bag: túi ngủ." },
          { q: "It is often rainy in Hue, ___ remember to bring along an umbrella.", options: ["but", "must", "or", "so"], answer: 3, explain: "Chỉ kết quả: trời hay mưa NÊN nhớ mang ô → so." },
          { q: "The Imperial City in Hue is the greatest ___.", options: ["tourist attraction", "tourist attractions", "tour attraction", "attraction tourist"], answer: 0, explain: "the greatest + danh từ số ít: tourist attraction (điểm thu hút khách du lịch)." },
          { q: "John goes to a/an ___ school. His classmates are from many countries.", options: ["boarding", "overseas", "international", "local"], answer: 2, explain: "Bạn cùng lớp đến từ nhiều nước → international school (trường quốc tế)." },
          { q: "I don't think he is ___. He didn't do anything in our group work last month.", options: ["shy", "friendly", "confident", "hard-working"], answer: 3, explain: "Không làm gì trong nhóm → không chăm chỉ (hard-working)." },
          { q: "Liam: \"How is your first day at school?\" – Susan: \"___\"", options: ["By bicycle.", "Five days a week.", "That sounds great!", "Really exciting!"], answer: 3, explain: "Hỏi ngày đầu tiên đi học thế nào → Really exciting! (Rất thú vị!)" },
          { q: "\"Why don't we go out for a drink?\" – \"___\"", options: ["That's good idea!", "No, I am not.", "Not at all.", "My pleasure."], answer: 0, explain: "Đáp lại lời rủ (Why don't we…?) → đồng ý: That's a good idea!" },
        ],
      },
      {
        key: "cloze", roman: "P4", name: "Read the passage and choose", type: "passage",
        instruction: "Đọc đoạn văn và chọn đáp án A, B, C hoặc D cho mỗi chỗ trống.",
        title: "Tra Co Beach",
        passage: "Tra Co Beach in Quang Ninh province is 9 kilometres from Mong Cai. It has the {1} and the most romantic beach in Viet Nam. Tourists can enjoy the {2} of white sand beaches and green sea water all year {3}. Visitors can {4} enjoy the sunset or sunrise in Con Mang islet. You can visit Tra Co Communal House, Linh Khanh Pagoda, and Tra Co Church. If tourists want some fresh {5}, they can find it from fishing boats. They can take part in \"Tra Co Festival\" from May 30 to June 6.",
        blankNums: { 1: 26, 2: 27, 3: 28, 4: 29, 5: 30 },
        items: [
          { blank: 1, options: ["long", "longer", "longest", "much longer"], answer: 2, explain: "the … and the most romantic → so sánh nhất: the longest." },
          { blank: 2, options: ["beauty", "beautiful", "of beauty", "pretty"], answer: 0, explain: "Sau the cần danh từ: the beauty of… (vẻ đẹp của…)." },
          { blank: 3, options: ["over", "long", "round", "longer"], answer: 2, explain: "all year round: quanh năm." },
          { blank: 4, options: ["be", "be able", "then", "also"], answer: 3, explain: "can also + V: cũng có thể." },
          { blank: 5, options: ["seafood", "menu", "air", "water"], answer: 0, explain: "Tìm được từ thuyền đánh cá → seafood (hải sản)." },
        ],
      },
      {
        key: "gap", roman: "P5", name: "Choose the missing sentences", type: "passage",
        instruction: "Bốn câu / cụm từ đã bị bỏ ra khỏi đoạn văn. Chọn A, B, C hoặc D cho mỗi chỗ trống (31)–(34).",
        title: "A lesson",
        oneCol: true,
        passage: "A lesson in school is a planned period of time for learning. {1}. A lesson may be either one section of a textbook or a short period of time during which learners are taught about a subject or taught how to perform an activity. {2}.\nAlso, {3}. Such a lesson can be either planned or accidental, enjoyable or painful. The slang phrase \"to teach someone a lesson\" means to punish or scold a person for a mistake they have made to make sure {4}.",
        blankNums: { 1: 31, 2: 32, 3: 33, 4: 34 },
        items: [
          { blank: 1, options: ["that he does not make the same mistake again.", "It involves one or more students being taught by a teacher.", "a lesson means a learner learning something he did not know before.", "Lessons are generally taught in a classroom but may instead take place in a situated learning environment."], answer: 1, explain: "Nói tiếp định nghĩa tiết học: có một hay nhiều học sinh được giáo viên dạy." },
          { blank: 2, options: ["that he does not make the same mistake again.", "It involves one or more students being taught by a teacher.", "a lesson means a learner learning something he did not know before.", "Lessons are generally taught in a classroom but may instead take place in a situated learning environment."], answer: 3, explain: "Nói về nơi diễn ra tiết học: thường ở lớp học nhưng cũng có thể ở môi trường thực tế." },
          { blank: 3, options: ["that he does not make the same mistake again.", "It involves one or more students being taught by a teacher.", "a lesson means a learner learning something he did not know before.", "Lessons are generally taught in a classroom but may instead take place in a situated learning environment."], answer: 2, explain: "Also, + mệnh đề viết thường: a lesson means… (nghĩa khác của 'lesson': bài học rút ra)." },
          { blank: 4, options: ["that he does not make the same mistake again.", "It involves one or more students being taught by a teacher.", "a lesson means a learner learning something he did not know before.", "Lessons are generally taught in a classroom but may instead take place in a situated learning environment."], answer: 0, explain: "to make sure that…: để chắc chắn rằng người đó không mắc lại lỗi cũ." },
        ],
      },
      {
        key: "order", roman: "P6", name: "Rearrange the words", type: "order",
        instruction: "Chạm vào các từ theo đúng thứ tự để tạo thành câu hoàn chỉnh.",
        items: [
          { given: ["much", "friend", "hard-working", "My", "me", "than", "is", "more"], end: ".", answer: ["My", "friend", "is", "much", "more", "hard-working", "than", "me"], explain: "much + so sánh hơn: much more hard-working than…" },
          { given: ["has", "long", "round", "black", "face", "and", "hair", "She", "a"], end: ".", answer: ["She", "has", "a", "round", "face", "and", "long", "black", "hair"], explain: "Tính từ chỉ độ dài (long) đứng trước màu sắc (black)." },
        ],
      },
      {
        key: "rewrite", roman: "P7", name: "Rewrite the sentences", type: "type",
        instruction: "Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng từ cho sẵn. Gõ phần còn lại của câu (gõ cả câu cũng được).",
        placeholder: "Gõ phần còn lại của câu…",
        items: [
          { orig: "This school is for girls only.", lead: "It's", q: "It's ___", accept: ["It's a girls' school.", "It's a school for girls only.", "It's a girls school.", "It's a girl's school.", "It's a school for girls.", "It's a school only for girls."], explain: "Trường chỉ dành cho nữ → It's a girls' school." },
          { orig: "It is essential that you do your homework before going to school.", lead: "You must", q: "You must ___", accept: ["You must do your homework before going to school.", "You must do your homework before you go to school."], explain: "It is essential that… (điều cần thiết là…) → You must + V." },
          { orig: "No student in the school is noisier than I am!", lead: "I am", q: "I am ___", accept: ["I am the noisiest student in the school.", "I am the noisiest student in the school!", "I am the noisiest student in my school.", "I am the noisiest in the school.", "I am the noisiest student of the school."], explain: "Không ai ồn hơn tôi → so sánh nhất: I am the noisiest student in the school." },
          { orig: "There are 50 students in my class.", lead: "My class", q: "My class ___", accept: ["My class has 50 students.", "My class has fifty students.", "My class has got 50 students.", "My class has got fifty students."], explain: "There are 50 students in my class → My class has 50 students." },
        ],
      },
    ],
  },
};

const EXAM_NUM = EXAMS[parseInt(new URLSearchParams(location.search).get("de"), 10)] ? parseInt(new URLSearchParams(location.search).get("de"), 10) : 1;
const EXAM = EXAMS[EXAM_NUM];
const UNIT_ID = "g6-final" + EXAM_NUM;
const UNIT_LABEL = `Khối 6 · Cuối HK1: Đề ${EXAM_NUM}`;

const POINT = 10 / EXAM.parts.reduce((t, p) => t + p.items.length, 0); // tổng 10 điểm chia đều cho các câu

// ============================================================
// Results saving — mỗi câu chỉ làm MỘT lần (bài kiểm tra, không có vòng làm lại)
// ============================================================
let eqStudent = "";
let eqAnswers = {};
let eqRetries = [];
let saveQueue = Promise.resolve();

function eqTotalItems() {
  return EXAM.parts.reduce((t, p) => t + p.items.length, 0);
}

function eqRecordAndSave(key, question, studentAnswer, correctAnswer, correct) {
  if (window.EQSectionLock && window.EQSectionLock.isReviewing()) return;
  if (eqAnswers[key]) return; // đã nộp câu này rồi — không sửa lại
  eqAnswers[key] = { question, studentAnswer, correctAnswer, correct };
  if (!window.EQResults || !eqStudent) return;
  const values = Object.values(eqAnswers);
  const payload = {
    student: eqStudent,
    unitId: UNIT_ID,
    unitLabel: UNIT_LABEL,
    section: "exercises",
    correct: values.filter(a => a.correct).length,
    total: eqTotalItems(),
    answers: values,
    retries: [],
  };
  saveQueue = saveQueue.then(() => window.EQResults.saveResult(payload).catch(() => {}));
}

// ============================================================
// Helpers
// ============================================================
const LETTERS = ["A", "B", "C", "D", "E"];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function shuffleNotSame(arr) {
  if (arr.length < 2) return arr.slice();
  let out = shuffle(arr), guard = 0;
  while (out.every((x, i) => x === arr[i]) && guard++ < 20) out = shuffle(arr);
  return out;
}
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
// "[j]am" → j gạch chân + in đậm (phần Odd one out)
function underlined(s) {
  return escapeHtml(s).replace(/\[([^\]]+)\]/g, "<u><b>$1</b></u>");
}
function plain(s) {
  return String(s).replace(/[\[\]]/g, "");
}
function fmt(n) {
  return String(Math.round(n * 100) / 100).replace(".", ",");
}
// "0,5" / "0,625" when exact, otherwise "≈ 0,43"
function pointLabel() {
  const exact = Math.round(POINT * 1000) / 1000;
  return Math.abs(exact - POINT) < 1e-9 ? String(exact).replace(".", ",") : "≈ " + fmt(POINT);
}
function renderDots(current, total) {
  let dots = "";
  for (let i = 0; i < total; i++) dots += `<span class="runner-dot ${i < current ? "done" : i === current ? "current" : ""}"></span>`;
  return `<div class="runner-dots">${dots}</div>`;
}
function optionsHtml(options, oneCol, pics) {
  if (pics) return `<div class="mt-pic-options" style="margin-top:12px;">
    ${pics.map((src, idx) => `<button type="button" class="mcq-option mt-pic-option" data-idx="${idx}"><span class="mcq-letter">${LETTERS[idx]}</span><img src="${src}" alt="${escapeHtml(options[idx] || "")}"></button>`).join("")}
  </div>`;
  return `<div class="${oneCol ? "q-options" : "mcq-options"}" style="margin-top:12px;">
    ${options.map((o, idx) => `<button type="button" class="mcq-option" data-idx="${idx}"><span class="mcq-letter">${LETTERS[idx]}</span><span>${underlined(o)}</span></button>`).join("")}
  </div>`;
}
// Tap an option = chọn (đổi được cho tới khi bấm "Câu tiếp theo"); no right/wrong shown during the test
// Tiếng "đúng rồi" quen thuộc — kêu cho MỌI lựa chọn (đúng lẫn sai), nên không lộ đáp án
function pickSound() {
  window.EQSound && window.EQSound.correct();
}
function bindPick(host, onPick) {
  host.querySelectorAll(".mcq-option").forEach(b => b.addEventListener("click", () => {
    pickSound();
    host.querySelectorAll(".mcq-option").forEach(x => x.classList.toggle("mt-picked", x === b));
    onPick(Number(b.dataset.idx));
  }));
}

// ============================================================
// Runner: one pass, each question answered once, "Câu tiếp theo →" commits the answer
// ============================================================
function runPart(host, part, onComplete) {
  const items = part.items;
  let i = 0;
  function show() {
    const item = items[i];
    let getRec = null;
    const last = i === items.length - 1;
    host.innerHTML = "";
    const body = document.createElement("div");
    host.appendChild(body);
    const nav = document.createElement("div");
    nav.style.marginTop = "16px";
    nav.innerHTML = `<button type="button" class="btn btn-primary btn-sm" disabled>${last ? "Nộp phần này ✓" : "Câu tiếp theo →"}</button>`;
    host.appendChild(nav);
    const nextBtn = nav.querySelector("button");
    RENDERERS[part.type](body, item, {
      top: renderDots(i, items.length),
      ready(fn) { getRec = fn; nextBtn.disabled = !fn; },
    });
    nextBtn.addEventListener("click", () => {
      if (!getRec) return;
      const rec = getRec();
      eqRecordAndSave(item.id, rec.question, rec.studentAnswer, rec.correctAnswer, rec.correct);
      i++;
      if (i < items.length) { show(); host.scrollIntoView({ behavior: "smooth", block: "start" }); }
      else onComplete();
    });
  }
  show();
}

// ============================================================
// Choose the correct answer (A–D / A–B): question line (q) + optional answer line (a), one has ___
// ============================================================
// Listening: play the uploaded file (item.audio); if it is missing, the browser voice reads the script. At most 2 times per question
const LISTEN_MAX = 2;
const listenUsed = {}; // item id -> times played
function listenHtml(item) {
  return item.listen || item.audio ? `<button type="button" class="q-listen-btn" id="q-listen">🔊 Nghe</button>` : "";
}
function bindListen(host, item) {
  const btn = host.querySelector("#q-listen");
  if (!btn) return;
  const label = () => {
    const left = LISTEN_MAX - (listenUsed[item.id] || 0);
    btn.textContent = left > 0 ? `🔊 Nghe (còn ${left} lượt)` : "🔇 Đã nghe đủ 2 lần";
    btn.disabled = left <= 0;
  };
  label();
  btn.addEventListener("click", () => {
    if ((listenUsed[item.id] || 0) >= LISTEN_MAX) return;
    listenUsed[item.id] = (listenUsed[item.id] || 0) + 1;
    btn.disabled = true;
    btn.textContent = "🔊 Đang đọc…";
    const speakScript = () => {
      if (!item.listen) { // no file and no script: don't use up a play
        listenUsed[item.id]--;
        btn.disabled = false;
        btn.textContent = "⚠️ Chưa có file nghe — báo cô nhé";
        return;
      }
      const lines = item.listen.slice();
      (function next() {
        if (!lines.length) { label(); return; }
        window.EQSpeak.speak(lines.shift(), () => setTimeout(next, 500));
      })();
    };
    if (!item.audio) return speakScript();
    // try <name>.wav, then <name>.mp3, then fall back to the browser voice
    const exts = [".wav", ".mp3"];
    (function tryFile() {
      if (!exts.length) return speakScript();
      const a = new Audio(item.audio + exts.shift());
      let failed = false;
      const fail = () => { if (!failed) { failed = true; tryFile(); } };
      a.addEventListener("ended", label);
      a.addEventListener("error", fail);
      a.play().catch(fail);
    })();
  });
}

function renderMcqItem(host, item, ctx) {
  const blank = `<span class="q-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
  const line = s => escapeHtml(s).replace("___", blank);
  host.innerHTML = `
    ${ctx.top}
    ${listenHtml(item)}
    ${item.pic ? `<img class="q-pic mt-pic" src="${item.pic}" alt="">` : ""}
    <p class="q-stem">${item.num}. ${line(item.q)}</p>
    ${item.a ? `<p class="q-stem mt-answer-line">${line(item.a)}</p>` : ""}
    ${optionsHtml(item.options, !!item.part.oneCol, item.optPics)}`;
  const right = item.options[item.answer];
  const full = s => (s.includes("___") ? s.replace("___", right) : s);
  const question = item.part.key === "pron" ? "Pronunciation: " + item.options.map(plain).join(" / ") : item.optPics ? `${item.part.name} — câu ${item.num}` : (full(item.q) + (item.a ? " " + full(item.a) : "")).trim();
  bindListen(host, item);
  bindPick(host, chosen => ctx.ready(() => ({
    question,
    studentAnswer: `${LETTERS[chosen]}. ${plain(item.options[chosen])}`,
    correctAnswer: `${LETTERS[item.answer]}. ${plain(right)}`,
    correct: chosen === item.answer,
  })));
}

// ============================================================
// Listen and complete — type the missing word (case, curly quotes and spaces ignored)
// ============================================================
function renderTypeItem(host, item, ctx) {
  const norm = t => String(t).toLowerCase().replace(/[‘’]/g, "'").replace(/[?.!,]+$/, "").replace(/\s+/g, " ").trim();
  const blank = `<span class="q-blank" id="q-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
  host.innerHTML = `
    ${ctx.top}
    ${listenHtml(item)}
    ${item.part.passage ? `<div class="book-dialogue"><div style="font-weight:800;text-align:center;margin-bottom:4px;">${escapeHtml(item.part.title || "")}</div>${escapeHtml(item.part.passage)}</div>` : ""}
    ${item.pic ? `<img class="q-pic mt-pic" src="${item.pic}" alt="">` : ""}
    ${item.orig ? `<p class="q-stem">${item.num}. ${escapeHtml(item.orig)}</p><p class="q-stem mt-answer-line">→ ${escapeHtml(item.q).replace("___", blank)}</p>`
                : `<p class="q-stem">${item.num}. ${escapeHtml(item.q).replace("___", blank)}</p>`}
    <input type="text" class="mt-fix-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${escapeHtml(item.part.placeholder || "Gõ từ còn thiếu…")}">`;
  bindListen(host, item);
  const input = host.querySelector(".mt-fix-input");
  const blankEl = host.querySelector("#q-blank");
  input.addEventListener("input", () => {
    const typed = input.value.trim();
    // em gõ cả câu ("It's a girls' school") hoặc chỉ phần sau lead ("a girls' school") đều được
    const full = item.lead && !norm(typed).startsWith(norm(item.lead) + " ") ? item.lead + " " + typed : typed;
    const rest = item.lead ? full.slice(item.lead.length).trim() : full;
    if (blankEl) blankEl.textContent = rest || "\u00a0\u00a0\u00a0\u00a0\u00a0";
    if (!typed) return ctx.ready(null);
    ctx.ready(() => ({
      question: item.orig ? `${item.orig} → ${item.accept[0]}` : item.q.includes("___") ? item.q.replace("___", item.accept[0]) : `${item.q} → ${item.accept[0]}`,
      studentAnswer: full,
      correctAnswer: item.accept[0],
      correct: item.accept.some(a => norm(a) === norm(full)),
    }));
  });
}

// ============================================================
// Odd one out
// ============================================================
function renderOddItem(host, item, ctx) {
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}. ${escapeHtml(item.part.prompt || "Từ nào khác loại?")}</p>
    ${optionsHtml(item.options)}`;
  bindPick(host, chosen => ctx.ready(() => ({
    question: "Odd one out: " + item.options.map(plain).join(" / "),
    studentAnswer: `${LETTERS[chosen]}. ${plain(item.options[chosen])}`,
    correctAnswer: `${LETTERS[item.answer]}. ${plain(item.options[item.answer])}`,
    correct: chosen === item.answer,
  })));
}

// ============================================================
// Read and match — question + the same answer list every time
// ============================================================
function renderMatchItem(host, item, ctx) {
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}. ${escapeHtml(item.q)}</p>
    ${optionsHtml(item.options, true)}`;
  bindPick(host, chosen => ctx.ready(() => ({
    question: item.q,
    studentAnswer: `${LETTERS[chosen]}. ${item.options[chosen]}`,
    correctAnswer: `${LETTERS[item.answer]}. ${item.options[item.answer]}`,
    correct: chosen === item.answer,
  })));
}

// ============================================================
// Passage / dialogue — fill a blank from the box ({n} in the text) or True/False
// ============================================================
const passagePicked = {}; // "part-blank" -> the word the student chose (shown in later questions)
function renderPassageItem(host, item, ctx) {
  const part = item.part;
  const shown = n => (part.blankNums && part.blankNums[n]) || n; // số câu in trong đề (26, 27…)
  const text = escapeHtml(part.passage).replace(/\{(\d+)\}/g, (m, n) => {
    n = Number(n);
    if (n === 0) return `<u><b>(0) ${escapeHtml(part.example)}</b></u>`;
    if (n === item.blank) return `<b>(${shown(n)})</b> <span class="q-blank" id="q-blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
    const f = passagePicked[part.key + "-" + n];
    return f ? `<b>(${shown(n)})</b> <span style="color:#5b7cfa;font-weight:800;">${escapeHtml(f)}</span>`
             : `<b>(${shown(n)})</b> <span style="color:#aaa;letter-spacing:1px;">______</span>`;
  }).replace(/\n/g, "<br>");
  const boxHtml = part.box ? `<div class="mt-box">${part.box.map(w => `<span class="${part.example && w === part.example ? "used" : ""}">${escapeHtml(w)}</span>`).join("")}</div>` : "";
  const prompt = item.blank ? `${item.num}. Chỗ trống (${shown(item.blank)}) điền gì?` : `${item.num}. ${escapeHtml(item.q)}`;
  host.innerHTML = `
    ${ctx.top}
    ${boxHtml}
    <div class="book-dialogue"><div style="font-weight:800;text-align:center;margin-bottom:4px;">${escapeHtml(part.title)}</div>${text}</div>
    <p class="q-stem" style="margin-top:12px;">${prompt}</p>
    ${optionsHtml(item.options, !!part.oneCol)}`;
  bindPick(host, chosen => {
    const blankEl = host.querySelector("#q-blank");
    if (blankEl) blankEl.textContent = item.options[chosen];
    ctx.ready(() => {
      if (item.blank) passagePicked[part.key + "-" + item.blank] = item.options[chosen];
      return {
        question: item.blank ? `${part.title} — chỗ trống (${shown(item.blank)})` : item.q,
        studentAnswer: item.options[chosen],
        correctAnswer: item.options[item.answer],
        correct: chosen === item.answer,
      };
    });
  });
}

// ============================================================
// Underline and correct the mistakes — tap the wrong word, then pick the correction
// ============================================================
function renderFixItem(host, item, ctx) {
  const words = item.sentence.split(/\s+/);
  const bare = w => w.replace(/[?.!,]$/, "");
  // so sánh không phân biệt hoa/thường, dấu nháy cong/thẳng, khoảng trắng thừa, dấu câu cuối
  const norm = t => String(t).toLowerCase().replace(/[‘’]/g, "'").replace(/[?.!,]+$/, "").replace(/\s+/g, " ").trim();
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}.</p>
    <div class="mt-fix-sentence">
      ${words.map((w, i) => `<button type="button" class="mt-fix-word" data-i="${i}">${escapeHtml(w)}</button>`).join(" ")}
    </div>
    <p class="q-vi" style="margin-top:10px;">① Chạm vào từ sai &nbsp; ② Gõ từ sửa đúng vào ô dưới:</p>
    <input type="text" class="mt-fix-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ đúng…">`;
  const input = host.querySelector(".mt-fix-input");
  let pickedWord = -1;
  function update() {
    const typed = input.value.trim();
    if (pickedWord < 0 || !typed) return ctx.ready(null);
    ctx.ready(() => ({
      question: item.sentence,
      studentAnswer: `${bare(words[pickedWord])} → ${typed}`,
      correctAnswer: `${bare(words[item.wrong])} → ${item.fixTo}`,
      correct: pickedWord === item.wrong && (norm(typed) === norm(item.fixTo) || norm(typed) === norm(item.correct)),
    }));
  }
  host.querySelectorAll(".mt-fix-word").forEach(b => b.addEventListener("click", () => {
    pickSound();
    pickedWord = Number(b.dataset.i);
    host.querySelectorAll(".mt-fix-word").forEach(x => x.classList.toggle("picked", x === b));
    update();
    input.focus();
  }));
  input.addEventListener("input", update);
}

// ============================================================
// Reorder the words — tap words in order; the end mark (? / .) stays at the end
// ============================================================
function renderOrderItem(host, item, ctx) {
  const answerText = item.full || item.answer.join(" ") + item.end;
  const shuffled = shuffleNotSame(item.given.map((en, idx) => ({ en, origIdx: idx })));
  host.innerHTML = `
    ${ctx.top}
    <p class="q-stem">${item.num}. ${escapeHtml(item.given.join(" / "))} / ${item.end}</p>
    <div class="sentence-answer-strip" id="order-strip"></div>
    <div class="sentence-chunks" id="order-pool">
      ${shuffled.map(c => `<div class="sentence-chunk" data-orig="${c.origIdx}">${escapeHtml(c.en)}</div>`).join("")}
    </div>
    <div class="fitb-row" style="margin-top:12px;">
      <button class="btn btn-secondary btn-sm" id="order-reset">Xếp lại từ đầu</button>
    </div>`;
  const strip = host.querySelector("#order-strip");
  const pool = host.querySelector("#order-pool");
  let placed = [];
  function update() {
    if (placed.length < item.given.length) return ctx.ready(null);
    const built = placed.map(c => c.en).join(" ") + item.end;
    const right = placed.map(c => c.en).join(" ") === item.answer.join(" ");
    ctx.ready(() => ({ question: answerText, studentAnswer: built, correctAnswer: answerText, correct: right }));
  }
  function renderStrip() {
    strip.innerHTML = placed.map(p => `<div class="sentence-chunk placed" data-orig="${p.origIdx}" title="Chạm để bỏ ra">${escapeHtml(p.en)}</div>`).join("") +
      `<span class="mt-endmark">${item.end}</span>`;
    strip.querySelectorAll(".sentence-chunk.placed").forEach(el => el.addEventListener("click", () => {
      const origIdx = Number(el.dataset.orig);
      placed = placed.filter(p => p.origIdx !== origIdx);
      const poolEl = pool.querySelector(`.sentence-chunk[data-orig="${origIdx}"]`);
      poolEl && poolEl.classList.remove("used");
      renderStrip();
    }));
    update();
  }
  renderStrip();
  pool.querySelectorAll(".sentence-chunk").forEach(el => el.addEventListener("click", () => {
    if (el.classList.contains("used")) return;
    const origIdx = Number(el.dataset.orig);
    pickSound();
    placed.push({ origIdx, en: item.given[origIdx] });
    el.classList.add("used");
    renderStrip();
  }));
  host.querySelector("#order-reset").addEventListener("click", () => {
    placed = [];
    pool.querySelectorAll(".sentence-chunk").forEach(c => c.classList.remove("used"));
    renderStrip();
  });
}

const RENDERERS = { type: renderTypeItem, mcq: renderMcqItem, odd: renderOddItem, match: renderMatchItem, passage: renderPassageItem, fix: renderFixItem, order: renderOrderItem };

// ============================================================
// Result: số câu đúng / sai, điểm /10, từng câu em chọn gì – đáp án đúng – giải thích
// ============================================================
function resultHtml() {
  const total = eqTotalItems();
  const answered = Object.keys(eqAnswers).length;
  const right = Object.values(eqAnswers).filter(a => a.correct).length;
  const wrong = answered - right;
  const score = right * POINT;
  const missing = total - answered;
  const rows = EXAM.parts.map(p => `
    <h4 class="mt-res-part">${p.roman}. ${escapeHtml(p.name)}</h4>
    ${p.items.map(it => {
      const a = eqAnswers[it.id];
      if (!a) return `<div class="mt-res-row miss"><b>${it.num}.</b> Chưa làm</div>`;
      return `<div class="mt-res-row ${a.correct ? "ok" : "no"}">
        <div><b>${it.num}.</b> ${a.correct ? "✓" : "✗"} ${escapeHtml(a.question)}</div>
        <div class="mt-res-ans">Em chọn: <b>${escapeHtml(a.studentAnswer)}</b>${a.correct ? "" : ` &nbsp;·&nbsp; Đáp án đúng: <b>${escapeHtml(a.correctAnswer)}</b>`}</div>
        ${it.explain && !a.correct ? `<div class="mt-res-ex">Giải thích: ${escapeHtml(it.explain)}</div>` : ""}
      </div>`;
    }).join("")}`).join("");
  return `
    <div class="mt-result">
      <div class="mt-score-big">${fmt(score)}<span>/10 điểm</span></div>
      <div class="mt-count"><span class="ok">✓ Đúng: ${right} câu</span><span class="no">✗ Sai: ${wrong} câu</span>${missing ? `<span>Chưa làm: ${missing}</span>` : ""}</div>
      <p style="color:#666;font-size:.9rem;margin:6px 0 0;">Tổng ${total} câu · mỗi câu ${pointLabel()} điểm</p>
    </div>
    ${writingHtml()}
    <div class="mt-res-list">${rows}</div>`;
}

// Writing Task 2 — không tính điểm: em tự viết, có thể xem bài tham khảo. Bản nháp chỉ giữ trên máy em.
const WRITING_DRAFT_KEY = "eq-g6-final" + EXAM_NUM + "-writing";
function writingHtml() {
  const w = EXAM.writing;
  if (!w) return "";
  let draft = "";
  try { draft = localStorage.getItem(WRITING_DRAFT_KEY) || ""; } catch (e) {}
  return `
    <div class="runner-card mt-writing" style="margin:0 0 16px;">
      <p class="eq-instruction">${escapeHtml(w.label || "Writing · Task 2")}. ${escapeHtml(w.title)} <span style="font-weight:600;color:#555;">(Không tính điểm — em tự viết nhé.)</span></p>
      <p style="margin:0 0 4px;font-weight:700;">${escapeHtml(w.intro || "Use the questions below to help you:")}</p>
      <ul style="margin:0 0 10px 18px;">${w.questions.map(q => `<li>${escapeHtml(q)}</li>`).join("")}</ul>
      <textarea class="mt-fix-input mt-writing-input" rows="6" style="max-width:100%;resize:vertical;" placeholder="${escapeHtml(w.placeholder || "Viết câu trả lời bằng tiếng Anh…")}">${escapeHtml(draft)}</textarea>
      <button type="button" class="q-listen-btn mt-writing-sample-btn" style="margin-top:10px;">Xem bài viết tham khảo</button>
      <p class="mt-writing-sample book-dialogue" style="display:none;">${escapeHtml(w.sample).replace(/\n/g, "<br>")}</p>
    </div>`;
}
function bindWriting(host) {
  const ta = host.querySelector(".mt-writing-input");
  ta && ta.addEventListener("input", () => { try { localStorage.setItem(WRITING_DRAFT_KEY, ta.value); } catch (e) {} });
  const btn = host.querySelector(".mt-writing-sample-btn");
  btn && btn.addEventListener("click", () => {
    const box = host.querySelector(".mt-writing-sample");
    const open = box.style.display === "none";
    box.style.display = open ? "block" : "none";
    btn.textContent = open ? "Ẩn bài viết tham khảo" : "Xem bài viết tham khảo";
  });
}

function showPartDone(host, part, isLast) {
  window.EQMascot && window.EQMascot.show("mascot-box", isLast ? "complete_unit" : "complete_exercise");
  host.innerHTML = `
    <div class="stage-complete">
      <div class="badge-circle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h3>Xong rồi!</h3>
      <p>${isLast ? `Em đã làm xong Đề ${EXAM_NUM}. Đây là kết quả của em:` : `Em đã làm xong phần ${part.roman}.`}</p>
      ${isLast ? "" : `<button type="button" class="btn btn-primary section-next-btn" style="margin-top:14px;">Sang phần sau →</button>`}
    </div>
    ${isLast ? resultHtml() : ""}`;
  if (isLast) bindWriting(host);
  const btn = host.querySelector(".section-next-btn");
  btn && btn.addEventListener("click", () => {
    const idx = EXAM.parts.indexOf(part);
    switchPanel("panel-" + EXAM.parts[idx + 1].key);
  });
}

// A part already handed in: bài kiểm tra chỉ làm một lần — show the note (and the result once everything is done)
function showLocked(host) {
  const allDone = EXAM.parts.every(p => p.items.every(it => eqAnswers[it.id]));
  host.innerHTML = `<p class="mt-locked">🔒 Em đã nộp phần này rồi. Bài kiểm tra chỉ làm một lần.</p>` +
    (allDone ? resultHtml() : "");
  if (allDone) bindWriting(host);
}

// ============================================================
// Parts → tabs + panels (built right away, before section-lock.js runs)
// ============================================================
// Each question gets a key unique in the page: "<part key>-<n>" (choose-1, odd-1, order-1, fix-1…)
let runningNum = 0;
EXAM.parts.forEach(part => {
  part.items.forEach((it, idx) => {
    it.id = `${part.key}-${idx + 1}`;
    it.num = EXAM.continuousNum ? (EXAM.startNum || 1) + runningNum++ : idx + 1;
    it.part = part;
    if (part.type === "match") it.options = part.answersList;
  });
});

(function buildPage() {
  const row = document.getElementById("eq-crumb-row");
  const panels = document.getElementById("mt-panels");
  row.innerHTML = EXAM.parts.map((p, i) =>
    `<button class="eq-crumb" data-target="panel-${p.key}"><span class="eq-crumb-num">${i + 1}</span>${p.roman}. ${escapeHtml(p.name)}</button>`).join("");
  panels.innerHTML = EXAM.parts.map(p => `
    <div class="ex-panel" id="panel-${p.key}">
      <div class="runner-card">
        <p class="eq-instruction">${p.roman}. ${escapeHtml(p.name)}. <span style="font-weight:600;color:#555;">${escapeHtml(p.instruction)}</span></p>
        <div id="${p.key}-wrap"></div>
      </div>
    </div>`).join("");
  document.getElementById("exam-meta").textContent =
    `${eqTotalItems()} câu · mỗi câu ${pointLabel()} điểm · tổng 10 điểm`;
})();

const startedPanels = new Set();
function switchPanel(targetId) {
  document.querySelectorAll(".ex-panel").forEach(p => p.classList.toggle("active", p.id === targetId));
  document.querySelectorAll(".eq-crumb").forEach(c => c.classList.toggle("active", c.dataset.target === targetId));
  const part = EXAM.parts.find(p => "panel-" + p.key === targetId);
  const host = document.getElementById(part.key + "-wrap");
  const handedIn = part.items.every(it => eqAnswers[it.id]);
  if (handedIn || (window.EQSectionLock && window.EQSectionLock.isReviewing())) {
    // keep the result card the student has just reached; otherwise show the lock note
    if (!host.querySelector(".mt-result")) showLocked(host);
  } else if (!startedPanels.has(targetId)) {
    startedPanels.add(targetId);
    const isLast = EXAM.parts[EXAM.parts.length - 1] === part;
    runPart(host, part, () => showPartDone(host, part, isLast));
  }
  const row = document.getElementById("eq-crumb-row");
  window.scrollTo({ top: row.offsetTop - 90, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  document.title = `Đề ${EXAM_NUM} · Kiểm tra cuối HK1 · English Quest`;
  document.getElementById("exam-title").textContent = `Đề kiểm tra cuối học kỳ 1 (Đề ${EXAM_NUM})`;
  document.querySelectorAll(".mt-switch a").forEach(a => a.classList.toggle("active", a.dataset.de === String(EXAM_NUM)));

  eqStudent = window.EQStudent ? window.EQStudent.confirmStudent() : "";
  if (window.EQResults && eqStudent) {
    window.EQResults.markInProgress({ student: eqStudent, unitId: UNIT_ID, unitLabel: UNIT_LABEL, section: "exercises" }).catch(() => {});
  }
  document.querySelectorAll(".eq-crumb").forEach(c => c.addEventListener("click", () => switchPanel(c.dataset.target)));
  // Wait until section-lock.js knows what was already handed in (it opens the next unfinished part itself)
  (function startWhenReady() {
    if (document.body.classList.contains("section-lock-loading")) { setTimeout(startWhenReady, 100); return; }
    if (!document.querySelector(".ex-panel.active")) switchPanel("panel-" + EXAM.parts[0].key);
  })();
});
