// ============================================================
// Grade 7 — Unit 4 (Music And Arts) — Exercises data
// Source: teacher Hien's screenshots (pronunciation /ʃ/ /ʒ/, listening, Charlie Chaplin
// reading + its 5 questions). The 5 True/False sentences and all Vietnamese translations
// are Claude's — please review.
// Listening audio (made + uploaded by teacher Hien): g7-u4-listen-1.wav … g7-u4-listen-5.wav
// Scored sections: Pronunciation (5) + Listening (9 blanks) + Bonus (9 words)
// + Choose the correct answer (5) + True/False (5) = 33 total.
// Reading and Vocabulary are practice-only.
// AI voice: Pronunciation words + the vocabulary cards after the reading only.
// ============================================================

// ---- Pronunciation: find the word whose underlined part is pronounced differently ----
// Each word = [before, underlined part, after] so the underline matches the book.
const PRON_ITEMS = [
  { id: 1, words: [["", "s", "unburnt"], ["", "s", "culpture"], ["", "s", "ervice"], ["", "s", "ugar"]], answer: 3,
    why: "sugar đọc /ʃ/, các từ còn lại đọc /s/." },
  { id: 2, words: [["mea", "s", "ure"], ["plea", "s", "ure"], ["conclu", "s", "ion"], ["pen", "s", "ion"]], answer: 3,
    why: "pension đọc /ʃ/, các từ còn lại đọc /ʒ/." },
  { id: 3, words: [["deli", "c", "ious"], ["spe", "c", "ial"], ["con", "c", "entrate"], ["musi", "c", "ian"]], answer: 2,
    why: "concentrate đọc /s/, các từ còn lại đọc /ʃ/." },
  { id: 4, words: [["u", "s", "ually"], ["compo", "s", "er"], ["lei", "s", "ure"], ["ver", "s", "ion"]], answer: 1,
    why: "composer đọc /z/, các từ còn lại đọc /ʒ/." },
  { id: 5, words: [["pref", "er", ""], ["p", "er", "form"], ["paint", "er", ""], ["conc", "er", "t"]], answer: 0,
    why: "prefer đọc /ɜː/, các từ còn lại đọc /ə/." },
];

// ---- Listening: one audio file per sentence, 9 blanks in 5 sentences ----
// parts: plain strings and blanks { key, answer }
const LISTEN_ITEMS = [
  { id: 1, audio: "g7-u4-listen-1.wav", parts: [{ key: "1a", answer: "She" }, " likes to listen to country music in her ", { key: "1b", answer: "leisure" }, " time."] },
  { id: 2, audio: "g7-u4-listen-2.wav", parts: ["There is a live ", { key: "2a", answer: "show" }, " of rock on ", { key: "2b", answer: "television" }, " now."] },
  { id: 3, audio: "g7-u4-listen-3.wav", parts: ["The children are watching ", { key: "3a", answer: "Treasure" }, " Island in their room."] },
  { id: 4, audio: "g7-u4-listen-4.wav", parts: ["The new washing ", { key: "4a", answer: "machine" }, " looks ", { key: "4b", answer: "unusual" }, "."] },
  { id: 5, audio: "g7-u4-listen-5.wav", parts: ["It is a ", { key: "5a", answer: "pleasure" }, " to go ", { key: "5b", answer: "fishing" }, " at the weekend."] },
];

// ---- Bonus: put the 9 words from the listening into the right column ----
const BONUS_ITEMS = [
  { id: 1, word: "she", answer: "ʃ" },
  { id: 2, word: "leisure", answer: "ʒ" },
  { id: 3, word: "show", answer: "ʃ" },
  { id: 4, word: "television", answer: "ʒ" },
  { id: 5, word: "treasure", answer: "ʒ" },
  { id: 6, word: "machine", answer: "ʃ" },
  { id: 7, word: "unusual", answer: "ʒ" },
  { id: 8, word: "pleasure", answer: "ʒ" },
  { id: 9, word: "fishing", answer: "ʃ" },
];

// ---- Reading (from the book, no Vietnamese translation) ----
const READING_HTML =
  "Charlie Chaplin was an English actor, director, producer, and composer. He is known as the greatest " +
  "comic artist of the screen and one of the most important figures in motion-picture history.<br><br>" +
  "Chaplin was born in London in 1889. He learned to perform onstage and became a professional entertainer " +
  "at eight as a clog dancer. In 1908 he joined the Fred Karno Pantomime Troupe and quickly became " +
  "well-known. In 1910 he began to perform pantomime in the United States. He first appeared on screen in " +
  "1914. He created his world-famous character, the Tramp, and he played this classic role in more than 70 " +
  "films during his career. He also composed background music for most of his films. In 1972 Chaplin " +
  "received an Honorary Academy Award for “making motion pictures the art form of this century”. Chaplin " +
  "died in 1977 at his home in Switzerland.";

// ---- Vocabulary from the reading (practice only, tap to hear + flip for meaning) ----
const VOCAB_ITEMS = [
  { en: "actor", vi: "nam diễn viên" },
  { en: "director", vi: "đạo diễn" },
  { en: "producer", vi: "nhà sản xuất (phim)" },
  { en: "comic artist", vi: "nghệ sĩ hài" },
  { en: "screen", vi: "màn ảnh" },
  { en: "important figure", vi: "nhân vật quan trọng" },
  { en: "motion picture", vi: "phim điện ảnh" },
  { en: "perform onstage", vi: "biểu diễn trên sân khấu" },
  { en: "professional entertainer", vi: "nghệ sĩ giải trí chuyên nghiệp" },
  { en: "pantomime", vi: "kịch câm" },
  { en: "well-known", vi: "nổi tiếng" },
  { en: "character", vi: "nhân vật" },
  { en: "classic role", vi: "vai diễn kinh điển" },
  { en: "background music", vi: "nhạc nền" },
  { en: "receive an award", vi: "nhận giải thưởng" },
];

// ---- Choose the correct answer (5 items, from the book) — "Dịch" translates the question only ----
const MCQ_ITEMS = [
  { id: 1, q: "At eight, Chaplin became a professional entertainer as a ______.",
    vi: "Năm 8 tuổi, Chaplin trở thành một nghệ sĩ giải trí chuyên nghiệp với vai trò là một ______.",
    options: ["dancer", "actor", "composer"], answer: "dancer",
    viFull: "Năm 8 tuổi, Chaplin trở thành một nghệ sĩ giải trí chuyên nghiệp với vai trò là một vũ công." },
  { id: 2, q: "When did he start appearing in films?",
    vi: "Ông bắt đầu xuất hiện trong phim khi nào?",
    options: ["In 1910", "In 1914", "In 1972"], answer: "In 1914",
    viFull: "Ông bắt đầu xuất hiện trong phim vào năm 1914." },
  { id: 3, q: "In about how many films did he play <i>the Tramp</i>?",
    vi: "Ông đóng vai <i>the Tramp</i> trong khoảng bao nhiêu bộ phim?",
    options: ["Seventy", "Seventeen", "Twenty-five"], answer: "Seventy",
    viFull: "Ông đóng vai the Tramp trong khoảng bảy mươi bộ phim." },
  { id: 4, q: "Charlie Chaplin is very famous for ______.",
    vi: "Charlie Chaplin rất nổi tiếng với ______.",
    options: ["his short plays", "his background music", "his character <i>the Tramp</i>"], answer: "his character <i>the Tramp</i>",
    viFull: "Charlie Chaplin rất nổi tiếng với nhân vật the Tramp của ông." },
  { id: 5, q: "Which of the following is NOT true?",
    vi: "Điều nào sau đây KHÔNG đúng?",
    options: ["Charlie Chaplin was an English artist.", "He played classical music.", "He received an award in 1972."], answer: "He played classical music.",
    viFull: "Ông chơi nhạc cổ điển. (Bài đọc chỉ nói ông soạn nhạc nền cho phim.)" },
];

// ---- True / False (5 items, written from the passage) ----
const TF_ITEMS = [
  { en: "Charlie Chaplin was born in London.", vi: "Charlie Chaplin sinh ra ở London.", answer: "T" },
  { en: "He joined the Fred Karno Pantomime Troupe in 1910.", vi: "Ông gia nhập đoàn kịch câm Fred Karno vào năm 1910.", answer: "F" },
  { en: "He performed pantomime in the United States.", vi: "Ông đã biểu diễn kịch câm ở Mỹ.", answer: "T" },
  { en: "He didn't write any music for his films.", vi: "Ông không viết bản nhạc nào cho các bộ phim của mình.", answer: "F" },
  { en: "Chaplin died at his home in England in 1977.", vi: "Chaplin qua đời tại nhà riêng ở Anh vào năm 1977.", answer: "F" },
];

// ============================================================
// Results saving — same saveQueue-serialized pattern as unit3-exercises-g7.js.
// 33 scored items: 5 Pronunciation + 9 Listening + 9 Bonus + 5 Choose + 5 True/False.
// Score is based on the FIRST attempt only — retry rounds are saved separately.
// ============================================================
const UNIT_ID = "g7-unit4";
const UNIT_LABEL = "Unit 4: Music And Arts";
let eqStudent = "";
let eqAnswers = {};
let eqRetries = []; // answers given in retry rounds (Vòng 2, 3…) — scored separately from the first attempt
let saveQueue = Promise.resolve();

function listenBlanks() {
  return LISTEN_ITEMS.reduce((n, item) => n + item.parts.filter(p => typeof p === "object").length, 0);
}

function eqTotalItems() {
  return PRON_ITEMS.length + listenBlanks() + BONUS_ITEMS.length + MCQ_ITEMS.length + TF_ITEMS.length;
}

function eqRecordAndSave(key, question, studentAnswer, correctAnswer, correct) {
  // Review of a section that was already finished: practice only, the Dashboard keeps the first attempt.
  if (window.EQSectionLock && window.EQSectionLock.isReviewing()) return;
  // The FIRST attempt is the main score (L1). Answers in retry rounds ("làm lại các câu sai",
  // Vòng 2, 3…) never change it — they are saved separately as the retry score (L2/L3).
  if (eqAnswers[key]) eqRetries.push({ question, studentAnswer, correctAnswer, correct });
  else eqAnswers[key] = { question, studentAnswer, correctAnswer, correct };
  if (!window.EQResults || !eqStudent) return;
  const values = Object.values(eqAnswers);
  const correctCount = values.filter(a => a.correct).length;
  const payload = {
    student: eqStudent,
    unitId: UNIT_ID,
    unitLabel: UNIT_LABEL,
    section: "exercises",
    correct: correctCount,
    total: eqTotalItems(),
    answers: values,
    retries: eqRetries.slice(),
  };
  saveQueue = saveQueue.then(() => window.EQResults.saveResult(payload).catch(() => {}));
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Curly apostrophes from phone keyboards count as straight ones.
function normalize(s) {
  return s.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/[.?!,]/g, "");
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, "");
}

function renderDots(current, total) {
  let dots = "";
  for (let idx = 0; idx < total; idx++) {
    dots += `<span class="runner-dot ${idx < current ? "done" : idx === current ? "current" : ""}"></span>`;
  }
  return `<div class="runner-dots">${dots}</div>`;
}

// AI voice — used only by the Pronunciation words and the vocabulary cards after the reading.
function speakVocab(text) {
  if (!window.EQSpeak) return;
  window.EQSpeak.speak(text.trim() === "I" ? "aye" : text);
}

function retryHeader(round) {
  return round > 1
    ? `<div style="background:#fff3cd;color:#8a6b00;font-weight:700;padding:10px 16px;border-radius:12px;margin-bottom:14px;text-align:center;">🔄 Làm lại câu sai — Vòng ${round}</div>`
    : "";
}

function addNextButton(afterEl, onClick) {
  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "btn btn-primary btn-sm";
  nextBtn.textContent = "Tiếp theo →";
  nextBtn.style.marginTop = "14px";
  afterEl.insertAdjacentElement("afterend", nextBtn);
  nextBtn.addEventListener("click", onClick);
}

// ---- Shared "section complete" screen (Xong rồi! + optional "next section" button) ----
// Every scored section here is its own tab (no sub-parts), so no card needs data-part-done.
function showSectionComplete(host, message, hasNext, mascotType) {
  window.EQMascot && window.EQMascot.show("mascot-box", mascotType || "complete_exercise");
  host.innerHTML = `
    <div class="stage-complete">
      <div class="badge-circle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h3>Xong rồi!</h3>
      <p>${message}</p>
      ${hasNext ? `<p style="color:#6b6b76;margin-top:4px;">Sẵn sàng cho dạng bài tiếp theo chưa?</p><button type="button" class="btn btn-primary section-next-btn" style="margin-top:14px;">Dạng bài tiếp theo →</button>` : ""}
    </div>`;
  if (hasNext) {
    host.querySelector(".section-next-btn").addEventListener("click", () => {
      const activePanel = document.querySelector(".ex-panel.active");
      const crumbs = Array.from(document.querySelectorAll(".eq-crumb"));
      const idx = crumbs.findIndex(c => c.dataset.target === activePanel.id);
      if (idx >= 0 && idx < crumbs.length - 1) switchPanel(crumbs[idx + 1].dataset.target);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  eqStudent = window.EQStudent ? window.EQStudent.confirmStudent() : "";
  if (window.EQResults && eqStudent) {
    window.EQResults.markInProgress({
      student: eqStudent,
      unitId: UNIT_ID,
      unitLabel: UNIT_LABEL,
      section: "exercises",
    }).catch(() => {});
  }
  runPronRound(PRON_ITEMS, 1);
  runListenRound(LISTEN_ITEMS, 1);
  runBonusRound(BONUS_ITEMS, 1);
  renderReading();
  renderVocab();
  runMCQRound(MCQ_ITEMS, 1);
  runTFRound(TF_ITEMS.map((t, idx) => ({ ...t, origIdx: idx })), 1);
  setupCrumbNav();
});

// ---- 1. Pronunciation (scored: 5) — one question at a time, AI voice reads each word ----
function runPronRound(items, round) {
  const host = document.getElementById("pron-wrap");
  if (!host) return;
  const total = items.length;
  let i = 0;
  const wrongItems = [];
  const letters = ["A", "B", "C", "D"];

  function render() {
    const item = items[i];
    const plain = item.words.map(w => w.join(""));
    host.innerHTML = `
      ${retryHeader(round)}
      ${renderDots(i, total)}
      <div class="mcq-def">Câu ${item.id}</div>
      <div class="pron-listen-row">
        ${plain.map((w, idx) => `<button type="button" class="pron-listen" data-idx="${idx}">🔊 ${letters[idx]}. ${w}</button>`).join("")}
      </div>
      <div class="mcq-options" id="pron-options">
        ${item.words.map((w, idx) => `<button type="button" class="mcq-option" data-idx="${idx}"><span class="mcq-letter">${letters[idx]}</span><span>${w[0]}<u class="pron-ed">${w[1]}</u>${w[2]}</span></button>`).join("")}
      </div>
      <div class="fitb-feedback" id="pron-feedback"></div>`;

    host.querySelectorAll(".pron-listen").forEach(btn => {
      btn.addEventListener("click", () => speakVocab(plain[Number(btn.dataset.idx)]));
    });

    let answered = false;
    const optionButtons = host.querySelectorAll(".mcq-option");
    const feedback = host.querySelector("#pron-feedback");
    optionButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.idx);
        const correct = chosen === item.answer;
        optionButtons.forEach(b => {
          b.disabled = true;
          if (Number(b.dataset.idx) === item.answer) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());
        window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
        feedback.innerHTML = (correct ? "✓ Chính xác! " : `Đáp án đúng: ${letters[item.answer]}. `) + item.why;
        feedback.className = correct ? "fitb-feedback ok" : "fitb-feedback no";
        eqRecordAndSave(`pron-${item.id}`, `Pronunciation ${item.id}: ${plain.join(", ")}`, plain[chosen], plain[item.answer], correct);
        if (!correct) wrongItems.push(item);
        addNextButton(feedback, () => {
          i++;
          if (i < total) render();
          else if (wrongItems.length) runPronRound(wrongItems, round + 1);
          else showSectionComplete(host, "Em đã hoàn thành phần Pronunciation.", true, "complete_exercise");
        });
      });
    });
  }
  render();
}

// ---- 2. Listening (scored: 9 blanks) — one audio per sentence, all blanks checked together ----
// Retry round: only the blanks still wrong are open again (saved as retries, not re-scored).
function runListenRound(items, round, wrongKeys) {
  const host = document.getElementById("listen-wrap");
  if (!host) return;
  const isOpen = key => !wrongKeys || wrongKeys.has(key);

  function sentenceHtml(item) {
    return item.parts.map(p => {
      if (typeof p === "string") return p;
      return isOpen(p.key)
        ? `<input type="text" class="fitb-input listen-blank" data-key="${p.key}" autocomplete="off" autocapitalize="off" spellcheck="false">`
        : `<b class="listen-done">${p.answer}</b>`;
    }).join("");
  }

  host.innerHTML = `
    ${retryHeader(round)}
    <p class="tf-vi" style="margin:0 0 12px;">Bấm ▶ để nghe từng câu (nghe lại bao nhiêu lần cũng được), rồi điền từ còn thiếu vào chỗ trống.</p>
    ${items.map(item => `
      <div class="tf-item listen-item">
        <audio class="q-audio" controls preload="none" src="${item.audio}"></audio>
        <span class="verb-num">${item.id}.</span> ${sentenceHtml(item)}
        <div class="fitb-feedback" id="listen-feedback-${item.id}"></div>
      </div>`).join("")}
    <div class="fitb-row" style="margin-top:12px;">
      <button class="btn btn-primary btn-sm" id="listen-check">Kiểm tra</button>
    </div>
    <div class="fitb-feedback" id="listen-feedback"></div>`;

  if (round > 1) host.scrollIntoView({ behavior: "smooth", block: "start" });

  const inputs = Array.from(host.querySelectorAll(".listen-blank"));
  const checkBtn = host.querySelector("#listen-check");
  const feedback = host.querySelector("#listen-feedback");
  inputs.forEach(inp => inp.addEventListener("keydown", e => { if (e.key === "Enter") checkBtn.click(); }));

  checkBtn.addEventListener("click", () => {
    if (inputs.some(inp => !inp.value.trim())) {
      feedback.textContent = "Em điền hết các ô trống rồi bấm Kiểm tra nhé.";
      feedback.className = "fitb-feedback no";
      return;
    }
    checkBtn.disabled = true;
    host.querySelectorAll("audio").forEach(a => a.pause());
    const newWrong = new Set();
    items.forEach(item => {
      const blanks = item.parts.filter(p => typeof p === "object" && isOpen(p.key));
      const wrongHere = [];
      blanks.forEach(p => {
        const inp = host.querySelector(`.listen-blank[data-key="${p.key}"]`);
        const ok = normalize(inp.value) === normalize(p.answer);
        inp.disabled = true;
        inp.style.borderColor = ok ? "#3fae4f" : "#e05c5c";
        const question = `Listening ${item.id}: ` + item.parts.map(x => typeof x === "string" ? x : (x.key === p.key ? "___" : "…")).join("");
        eqRecordAndSave(`listen-${p.key}`, question, inp.value.trim(), p.answer, ok);
        if (!ok) { newWrong.add(p.key); wrongHere.push(p.answer); }
      });
      const fb = document.getElementById(`listen-feedback-${item.id}`);
      if (!blanks.length) return;
      fb.textContent = wrongHere.length ? `Đáp án đúng: ${blanks.map(p => p.answer).join(" – ")}` : "✓ Chính xác!";
      fb.className = wrongHere.length ? "fitb-feedback no" : "fitb-feedback ok";
    });
    const allCorrect = newWrong.size === 0;
    window.EQSound && (allCorrect ? window.EQSound.correct() : window.EQSound.wrong());
    window.EQMascot && window.EQMascot.show("mascot-box", allCorrect ? "correct" : "wrong");
    feedback.textContent = allCorrect
      ? "✓ Chính xác hết!"
      : `Đúng ${inputs.length - newWrong.size}/${inputs.length}. Bấm Tiếp theo để nghe lại và làm lại các chỗ sai.`;
    feedback.className = allCorrect ? "fitb-feedback ok" : "fitb-feedback no";
    addNextButton(feedback, () => {
      if (!allCorrect) {
        const retryItems = items.filter(item => item.parts.some(p => typeof p === "object" && newWrong.has(p.key)));
        runListenRound(retryItems, round + 1, newWrong);
      } else showSectionComplete(host, "Em đã hoàn thành phần Listening.", true, "complete_exercise");
    });
  });
}

// ---- 3. Bonus (scored: 9) — put each word from the listening into the /ʃ/ or /ʒ/ column ----
const bonusPlaced = { "ʃ": [], "ʒ": [] };
function runBonusRound(items, round) {
  const host = document.getElementById("bonus-wrap");
  if (!host) return;
  const total = items.length;
  let i = 0;
  const wrongItems = [];
  const placed = bonusPlaced; // shared across rounds so words already sorted stay in their column

  function columnsHtml() {
    return `
      <div class="bonus-cols">
        <div class="bonus-col"><div class="bonus-col-head">/ʃ/</div>${placed["ʃ"].map(w => `<span class="bonus-word">${w}</span>`).join("")}</div>
        <div class="bonus-col"><div class="bonus-col-head">/ʒ/</div>${placed["ʒ"].map(w => `<span class="bonus-word">${w}</span>`).join("")}</div>
      </div>`;
  }

  function render() {
    const item = items[i];
    host.innerHTML = `
      ${retryHeader(round)}
      ${renderDots(i, total)}
      <div class="mcq-def bonus-target">${item.word}</div>
      <p class="tf-vi" style="text-align:center;">Từ này thuộc cột nào?</p>
      <div class="bonus-choices">
        <button type="button" class="mcq-option bonus-choice" data-sound="ʃ">/ʃ/</button>
        <button type="button" class="mcq-option bonus-choice" data-sound="ʒ">/ʒ/</button>
      </div>
      <div class="fitb-feedback" id="bonus-feedback"></div>
      ${columnsHtml()}`;

    let answered = false;
    const buttons = host.querySelectorAll(".bonus-choice");
    const feedback = host.querySelector("#bonus-feedback");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = btn.dataset.sound;
        const correct = chosen === item.answer;
        buttons.forEach(b => {
          b.disabled = true;
          if (b.dataset.sound === item.answer) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());
        window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
        feedback.innerHTML = correct
          ? `✓ Chính xác! <b>${item.word}</b> thuộc cột /${item.answer}/.`
          : `Chưa đúng. <b>${item.word}</b> thuộc cột /${item.answer}/.`;
        feedback.className = correct ? "fitb-feedback ok" : "fitb-feedback no";
        eqRecordAndSave(`bonus-${item.id}`, `Bonus: ${item.word} — /ʃ/ hay /ʒ/?`, `/${chosen}/`, `/${item.answer}/`, correct);
        if (correct) placed[item.answer].push(item.word);
        else wrongItems.push(item);
        host.querySelector(".bonus-cols").outerHTML = columnsHtml();
        addNextButton(feedback, () => {
          i++;
          if (i < total) render();
          else if (wrongItems.length) runBonusRound(wrongItems, round + 1);
          else showSectionComplete(host, "Em đã hoàn thành phần Bonus.", true, "complete_exercise");
        });
      });
    });
  }
  render();
}

// ---- 4. Reading (practice only) ----
function renderReading() {
  const el = document.getElementById("reading-text");
  if (el) el.innerHTML = READING_HTML;
  const toVocabBtn = document.getElementById("reading-to-vocab-btn");
  toVocabBtn && toVocabBtn.addEventListener("click", () => switchPanel("panel-vocab"));
}

// ---- 5. Vocabulary (practice only): 3-column flip-card grid, always with audio ----
function renderVocab() {
  const host = document.getElementById("vocab-grid");
  if (!host) return;
  host.innerHTML = VOCAB_ITEMS.map((v, idx) => `
    <div class="vocab-card" data-idx="${idx}">
      <div class="vocab-front">🔊 ${v.en}<span class="vocab-hint">chạm để nghe &amp; xem nghĩa</span></div>
      <div class="vocab-back">${v.vi}</div>
    </div>`).join("");
  host.querySelectorAll(".vocab-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.dataset.idx);
      speakVocab(VOCAB_ITEMS[idx].en);
      card.classList.toggle("flipped");
    });
  });
}

// ---- 6. Choose the correct answer (scored: 5) — "Dịch" translates the question only ----
function runMCQRound(items, round) {
  const host = document.getElementById("mcq-wrap");
  if (!host) return;
  const total = items.length;
  let i = 0;
  const wrongItems = [];
  const letters = ["A", "B", "C"];

  function render() {
    const item = items[i];
    host.innerHTML = `
      ${retryHeader(round)}
      ${renderDots(i, total)}
      <div class="mcq-def">${item.id}. ${item.q}</div>
      <div style="text-align:center;"><button type="button" class="eq-translate-btn" id="mcq-translate">🔤 Dịch</button></div>
      <div class="mcq-def-vi" id="mcq-vi" style="display:none;">${item.vi}</div>
      <div class="mcq-options mcq-options-1col">
        ${item.options.map((opt, idx) => `<button type="button" class="mcq-option" data-idx="${idx}"><span class="mcq-letter">${letters[idx]}</span><span>${opt}</span></button>`).join("")}
      </div>
      <div class="fitb-feedback" id="mcq-feedback"></div>`;

    const trBtn = host.querySelector("#mcq-translate");
    const viEl = host.querySelector("#mcq-vi");
    trBtn.addEventListener("click", () => {
      const on = viEl.style.display === "none";
      viEl.style.display = on ? "block" : "none";
      trBtn.textContent = on ? "🔤 Ẩn nghĩa" : "🔤 Dịch";
    });

    let answered = false;
    const optionButtons = host.querySelectorAll(".mcq-option");
    const feedback = host.querySelector("#mcq-feedback");
    const answerIdx = item.options.indexOf(item.answer);
    optionButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = item.options[Number(btn.dataset.idx)];
        const correct = chosen === item.answer;
        optionButtons.forEach(b => {
          b.disabled = true;
          if (Number(b.dataset.idx) === answerIdx) b.classList.add("correct");
        });
        if (!correct) btn.classList.add("wrong");
        window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());
        window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
        // Only now: the correct answer + the whole sentence translated.
        trBtn.style.display = "none";
        viEl.style.display = "none";
        feedback.innerHTML =
          (correct ? "✓ Chính xác! " : "Đáp án đúng: ") + `<b>${letters[answerIdx]}. ${item.answer}</b>` +
          `<div style="color:#555;font-weight:600;margin-top:6px;">${item.viFull}</div>`;
        feedback.className = correct ? "fitb-feedback ok" : "fitb-feedback no";
        eqRecordAndSave(`mcq-${item.id}`, stripTags(item.q), stripTags(chosen), stripTags(item.answer), correct);
        if (!correct) wrongItems.push(item);
        addNextButton(feedback, () => {
          i++;
          if (i < total) render();
          else if (wrongItems.length) runMCQRound(wrongItems, round + 1);
          else showSectionComplete(host, "Em đã hoàn thành phần Choose the correct answer.", true, "complete_exercise");
        });
      });
    });
  }
  render();
}

// ---- 7. True / False (scored: 5) — meaning hidden behind "Dịch" (question only) ----
function runTFRound(items, round) {
  const host = document.getElementById("tf-list");
  if (!host) return;
  const total = items.length;
  let answeredCount = 0;
  const wrongItems = [];

  host.innerHTML = retryHeader(round) + items.map((t, idx) => `
    <div class="tf-item" data-idx="${idx}">
      <div>${t.origIdx + 1}. ${t.en}</div>
      <button type="button" class="eq-translate-btn" data-idx="${idx}">🔤 Dịch</button>
      <div class="tf-vi" id="tf-vi-${idx}" style="display:none;">${t.vi}</div>
      <div class="tf-btn-row">
        <button type="button" class="tf-btn" data-choice="T">T</button>
        <button type="button" class="tf-btn" data-choice="F">F</button>
      </div>
      <div class="fitb-feedback" id="tf-feedback-${idx}"></div>
    </div>`).join("");

  if (round > 1) host.scrollIntoView({ behavior: "smooth", block: "start" });

  host.querySelectorAll(".eq-translate-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const viEl = document.getElementById(`tf-vi-${idx}`);
      const showing = viEl.style.display !== "none";
      viEl.style.display = showing ? "none" : "block";
      btn.textContent = showing ? "🔤 Dịch" : "🔤 Ẩn nghĩa";
    });
  });

  host.querySelectorAll(".tf-item").forEach((itemEl) => {
    const idx = Number(itemEl.dataset.idx);
    const t = items[idx];
    let answered = false;
    itemEl.querySelectorAll(".tf-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const choice = btn.dataset.choice;
        const correct = choice === t.answer;
        itemEl.querySelectorAll(".tf-btn").forEach(b => {
          if (b.dataset.choice === t.answer) b.classList.add("selected-correct");
        });
        if (!correct) btn.classList.add("selected-wrong");
        window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());
        window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
        const feedback = document.getElementById(`tf-feedback-${idx}`);
        feedback.textContent = correct ? "✓ Chính xác!" : `Đáp án đúng: ${t.answer}`;
        feedback.className = correct ? "fitb-feedback ok" : "fitb-feedback no";

        eqRecordAndSave(`tf-${t.origIdx}`, t.en, choice, t.answer, correct);
        if (!correct) wrongItems.push(t);

        answeredCount++;
        if (answeredCount === total) {
          setTimeout(() => {
            if (wrongItems.length > 0) runTFRound(wrongItems, round + 1);
            else showSectionComplete(host, "Em đã hoàn thành hết phần Exercises của Unit 4.", false, "complete_unit");
          }, 900);
        }
      });
    });
  });
}

// ---- Numbered-pill navigation between the 7 sections ----
function switchPanel(targetId) {
  document.querySelectorAll(".ex-panel").forEach(p => p.classList.remove("active"));
  document.getElementById(targetId).classList.add("active");
  document.querySelectorAll(".eq-crumb").forEach(c => c.classList.toggle("active", c.dataset.target === targetId));
  window.scrollTo({ top: document.getElementById("eq-crumb-row").offsetTop - 90, behavior: "smooth" });
}

function setupCrumbNav() {
  document.querySelectorAll(".eq-crumb").forEach(c => {
    c.addEventListener("click", () => switchPanel(c.dataset.target));
  });
  document.querySelectorAll(".eq-back-link").forEach(link => {
    link.addEventListener("click", () => switchPanel(link.dataset.target));
  });
  switchPanel("panel-pron");
}
