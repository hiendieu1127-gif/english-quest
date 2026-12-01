// ============================================================
// Grade 7 — Unit 5 (Food And Drink) — Exercises data
// Source: teacher Hien's screenshots (pronunciation + the "Some interesting facts about
// Vietnamese food" reading and its 5 questions). The 3 sentence-ordering items and all
// Vietnamese translations are Claude's — checked by teacher Hien.
// Listening: not added yet — teacher Hien will send it later.
// Scored sections: Pronunciation (5) + Reading questions (5) + Sentence ordering (3) = 13 total.
// Reading and Vocabulary are practice-only.
// AI voice: Pronunciation words + the vocabulary cards after the reading only.
// ============================================================

// ---- Pronunciation: find the word whose underlined part has a different sound ----
// Each word = [before, underlined part, after] so the underline matches the book.
const PRON_ITEMS = [
  { id: 1, words: [["p", "a", "n"], ["h", "a", "m"], ["l", "a", "mb"], ["pl", "a", "te"]], answer: 3,
    why: "plate đọc /eɪ/, các từ còn lại (pan, ham, lamb) đọc /æ/." },
  { id: 2, words: [["p", "o", "t"], ["b", "o", "ttle"], ["r", "o", "ll"], ["h", "o", "t"]], answer: 2,
    why: "roll đọc /əʊ/, các từ còn lại (pot, bottle, hot) đọc /ɒ/." },
  { id: 3, words: [["d", "au", "ghter"], ["s", "au", "ce"], ["f", "au", "lt"], ["l", "au", "gh"]], answer: 3,
    why: "laugh đọc /ɑː/, các từ còn lại (daughter, sauce, fault) đọc /ɔː/." },
  { id: 4, words: [["w", "a", "s"], ["w", "a", "lk"], ["w", "a", "ter"], ["w", "a", "ll"]], answer: 0,
    why: "was đọc /ɒ/, các từ còn lại (walk, water, wall) đọc /ɔː/." },
  { id: 5, words: [["m", "or", "ning"], ["f", "or", "get"], ["p", "or", "k"], ["f", "or", "k"]], answer: 1,
    why: "forget đọc /ə/, các từ còn lại (morning, pork, fork) đọc /ɔː/." },
];

// ---- Reading (from the book, no Vietnamese translation) ----
const READING_HTML =
  "<b>SOME INTERESTING FACTS ABOUT VIETNAMESE FOOD</b>" +
  "<ul class=\"reading-facts\">" +
  "<li>Viet Nam is the second largest rice exporter in the world (only smaller than India).</li>" +
  "<li>People in Viet Nam eat the largest quantity of instant noodles in Asia. They even eat more instant " +
  "noodles than people in Japan, where instant noodles came from.</li>" +
  "<li>Viet Nam has many kinds of noodles, such as <i>pho</i>, <i>bun</i> (vermicelli), <i>mien</i> (glass " +
  "noodles), and <i>banh da</i> (rice noodles).</li>" +
  "<li><i>Nem ran</i> (spring roll) is the most popular dish in Viet Nam. It isn't usually served as an " +
  "everyday dish but mostly at a family gathering or an anniversary party.</li>" +
  "<li>Viet Nam has a large variety of <i>che</i> (sweet soup) with more than 100 kinds.</li>" +
  "<li>Viet Nam has nearly 200 kinds of cakes with various shapes and tastes. Some of <b><u>them</u></b> are " +
  "not made from butter and flour, like <i>banh chung</i> or <i>banh gai</i>.</li>" +
  "</ul>";

// ---- Vocabulary from the reading (practice only, tap to hear + flip for meaning) ----
const VOCAB_ITEMS = [
  { en: "rice exporter", vi: "nước xuất khẩu gạo" },
  { en: "the second largest", vi: "lớn thứ hai" },
  { en: "instant noodles", vi: "mì ăn liền" },
  { en: "quantity", vi: "số lượng" },
  { en: "vermicelli", vi: "bún" },
  { en: "glass noodles", vi: "miến" },
  { en: "serve (served)", vi: "phục vụ, dọn (món ăn)" },
  { en: "everyday dish", vi: "món ăn hằng ngày" },
  { en: "family gathering", vi: "buổi họp mặt gia đình" },
  { en: "anniversary party", vi: "tiệc kỷ niệm" },
  { en: "a large variety of", vi: "nhiều loại khác nhau" },
  { en: "sweet soup", vi: "chè" },
  { en: "nearly", vi: "gần, gần như" },
  { en: "various shapes and tastes", vi: "nhiều hình dạng và hương vị khác nhau" },
  { en: "be made from", vi: "được làm từ" },
];

// ---- Reading questions: choose A, B or C (5 items, from the book) — "Dịch" translates the question only ----
const MCQ_ITEMS = [
  { id: 1, q: "India ______ in the world.",
    vi: "Ấn Độ ______ trên thế giới.",
    options: ["is the largest rice exporter", "has the smallest rice production", "is the second largest rice exporter"], answer: "is the largest rice exporter",
    viFull: "Ấn Độ là nước xuất khẩu gạo lớn nhất trên thế giới." },
  { id: 2, q: "The Japanese eat ______.",
    vi: "Người Nhật ăn ______.",
    options: ["the largest quantity of instant noodles in Asia", "more instant noodles than the Vietnamese", "a smaller quantity of instant noodles than the Vietnamese"], answer: "a smaller quantity of instant noodles than the Vietnamese",
    viFull: "Người Nhật ăn ít mì ăn liền hơn người Việt Nam." },
  { id: 3, q: "In Viet Nam, spring roll is served ______.",
    vi: "Ở Việt Nam, nem rán được dọn ra ______.",
    options: ["as an everyday dish", "only to elderly people", "mostly on special occasions"], answer: "mostly on special occasions",
    viFull: "Ở Việt Nam, nem rán chủ yếu được dọn ra vào những dịp đặc biệt." },
  { id: 4, q: "The word “<b><u>them</u></b>” in the text refers to ______.",
    vi: "Từ “them” trong bài đọc chỉ ______.",
    options: ["shapes", "cakes", "tastes"], answer: "cakes",
    viFull: "Từ “them” trong bài đọc chỉ các loại bánh (cakes)." },
  { id: 5, q: "Which of the following is NOT true according to the text?",
    vi: "Theo bài đọc, điều nào sau đây KHÔNG đúng?",
    options: ["There are more than 100 kinds of <i>che</i> in Viet Nam.", "Viet Nam has a large variety of noodles and <i>che</i>.", "The Vietnamese always make their cakes from butter and flour."], answer: "The Vietnamese always make their cakes from butter and flour.",
    viFull: "Người Việt Nam luôn làm bánh từ bơ và bột mì. (Sai — bánh chưng, bánh gai không làm từ bơ và bột mì.)" },
];

// ---- Sentence ordering (3 sentences from the reading) — tap chunks in order ----
// Only about half the chunks carry a Vietnamese meaning (vi: "" = not translated).
const ORDER_ITEMS = [
  {
    id: 1,
    chunks: [
      { en: "Viet Nam", vi: "Việt Nam" },
      { en: "is", vi: "" },
      { en: "the second largest", vi: "lớn thứ hai" },
      { en: "rice exporter", vi: "nước xuất khẩu gạo" },
      { en: "in", vi: "" },
      { en: "the world.", vi: "" },
    ],
    answer: "Viet Nam is the second largest rice exporter in the world.",
    answerVi: "Việt Nam là nước xuất khẩu gạo lớn thứ hai trên thế giới.",
  },
  {
    id: 2,
    chunks: [
      { en: "Nem ran", vi: "" },
      { en: "is mostly served", vi: "chủ yếu được dọn ra" },
      { en: "at", vi: "" },
      { en: "a family gathering", vi: "buổi họp mặt gia đình" },
      { en: "or", vi: "" },
      { en: "an anniversary party.", vi: "tiệc kỷ niệm" },
    ],
    answer: "Nem ran is mostly served at a family gathering or an anniversary party.",
    answerVi: "Nem rán chủ yếu được dọn ra trong buổi họp mặt gia đình hoặc tiệc kỷ niệm.",
  },
  {
    id: 3,
    chunks: [
      { en: "Some cakes", vi: "một số loại bánh" },
      { en: "are not made", vi: "không được làm" },
      { en: "from", vi: "" },
      { en: "butter", vi: "" },
      { en: "and", vi: "" },
      { en: "flour.", vi: "bột mì" },
    ],
    answer: "Some cakes are not made from butter and flour.",
    answerVi: "Một số loại bánh không được làm từ bơ và bột mì.",
  },
];

// ============================================================
// Results saving — same saveQueue-serialized pattern as unit4-exercises-g7.js.
// 13 scored items: 5 Pronunciation + 5 Reading questions + 3 Sentence ordering.
// Score is based on the FIRST attempt only — retry rounds are saved separately.
// ============================================================
const UNIT_ID = "g7-unit5";
const UNIT_LABEL = "Unit 5: Food And Drink";
let eqStudent = "";
let eqAnswers = {};
let eqRetries = []; // answers given in retry rounds (Vòng 2, 3…) — scored separately from the first attempt
let saveQueue = Promise.resolve();

function eqTotalItems() {
  return PRON_ITEMS.length + MCQ_ITEMS.length + ORDER_ITEMS.length;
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
  renderReading();
  renderVocab();
  runMCQRound(MCQ_ITEMS, 1);
  runOrderRound(ORDER_ITEMS, 1);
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

// ---- 2. Reading (practice only) ----
function renderReading() {
  const el = document.getElementById("reading-text");
  if (el) el.innerHTML = READING_HTML;
  const toVocabBtn = document.getElementById("reading-to-vocab-btn");
  toVocabBtn && toVocabBtn.addEventListener("click", () => switchPanel("panel-vocab"));
}

// ---- 3. Vocabulary (practice only): 3-column flip-card grid, always with audio ----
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

// ---- 4. Reading questions (scored: 5) — "Dịch" translates the question only ----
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
          else showSectionComplete(host, "Em đã hoàn thành phần Reading questions.", true, "complete_exercise");
        });
      });
    });
  }
  render();
}

// ---- 5. Sentence ordering (scored: 3) — tap chunks in order, "Dịch" shows about half the chunk meanings ----
function sameSentence(a, b) {
  const clean = s => s.trim().replace(/\s+/g, " ").replace(/\s*\.$/, "");
  return clean(a) === clean(b);
}

function runOrderRound(items, round) {
  const host = document.getElementById("order-wrap");
  if (!host) return;
  const total = items.length;
  let i = 0;
  const wrongItems = [];

  function render() {
    const item = items[i];
    const shuffled = shuffle(item.chunks.map((c, idx) => ({ ...c, origIdx: idx })));
    host.innerHTML = `
      ${retryHeader(round)}
      ${renderDots(i, total)}
      <div class="quiz-item">
        <div class="sentence-cue">Câu ${item.id}</div>
        <button type="button" class="eq-translate-btn" id="sentence-translate">🔤 Dịch</button>
        <div class="sentence-answer-strip" id="sentence-strip"></div>
        <div class="sentence-chunks" id="sentence-pool">
          ${shuffled.map(c => `<div class="sentence-chunk" data-orig="${c.origIdx}">${c.en}${c.vi ? `<span class="chunk-vi">${c.vi}</span>` : ""}</div>`).join("")}
        </div>
        <div class="fitb-row" style="margin-top:14px;">
          <button class="btn btn-secondary btn-sm" id="sentence-reset">Làm lại</button>
          <button class="btn btn-primary btn-sm" id="sentence-check">Kiểm tra</button>
        </div>
        <div class="fitb-feedback" id="sentence-feedback"></div>
      </div>`;

    const strip = host.querySelector("#sentence-strip");
    const pool = host.querySelector("#sentence-pool");
    const feedback = host.querySelector("#sentence-feedback");
    const translateBtn = host.querySelector("#sentence-translate");
    const resetBtn = host.querySelector("#sentence-reset");
    const checkBtn = host.querySelector("#sentence-check");
    let placed = [];
    let checked = false;

    translateBtn.addEventListener("click", () => {
      const showing = pool.classList.toggle("show-vi");
      translateBtn.textContent = showing ? "🔤 Ẩn nghĩa" : "🔤 Dịch";
    });

    function renderStrip() {
      strip.innerHTML = placed.map(p => `<div class="sentence-chunk placed" data-orig="${p.origIdx}" title="Chạm để bỏ ra">${p.en}</div>`).join("");
      strip.querySelectorAll(".sentence-chunk.placed").forEach(el => {
        el.addEventListener("click", () => {
          if (checked) return;
          const origIdx = Number(el.dataset.orig);
          const idx = placed.findIndex(p => p.origIdx === origIdx);
          if (idx === -1) return;
                    placed.splice(idx, 1);
          const poolEl = pool.querySelector(`.sentence-chunk[data-orig="${origIdx}"]`);
          poolEl && poolEl.classList.remove("used");
          renderStrip();
        });
      });
    }

    pool.querySelectorAll(".sentence-chunk").forEach(chunkEl => {
      chunkEl.addEventListener("click", () => {
        if (checked || chunkEl.classList.contains("used")) return;
        const origIdx = Number(chunkEl.dataset.orig);
                placed.push({ origIdx, en: item.chunks[origIdx].en });
        chunkEl.classList.add("used");
        renderStrip();
      });
    });

    resetBtn.addEventListener("click", () => {
      if (checked) return;
      placed = [];
      pool.querySelectorAll(".sentence-chunk").forEach(c => c.classList.remove("used"));
      renderStrip();
    });

    checkBtn.addEventListener("click", () => {
      if (checked || placed.length === 0) return;
      checked = true;
      const built = placed.map(c => c.en).join(" ");
      const correct = [item.answer, ...(item.also || [])].some(a => sameSentence(built, a));
      window.EQSound && (correct ? window.EQSound.correct() : window.EQSound.wrong());
      window.EQMascot && window.EQMascot.show("mascot-box", correct ? "correct" : "wrong");
      feedback.innerHTML =
        (correct
          ? `<span style="color:#3fae4f;font-weight:700;">✓ Chính xác!</span>`
          : `<span style="color:#e05c5c;font-weight:700;">Chưa đúng. Đáp án đúng:</span>`) +
        `<div style="color:#222;font-weight:800;margin-top:6px;">${item.answer}</div>` +
        `<div style="color:#666;margin-top:2px;">${item.answerVi}</div>`;
      feedback.className = "fitb-feedback";
      eqRecordAndSave(`order-${item.id}`, `Sentence ordering ${item.id}: ${item.chunks.map(c => c.en).join(" / ")}`, built, item.answer, correct);
      if (!correct) wrongItems.push(item);
      resetBtn.disabled = true;
      checkBtn.disabled = true;
      addNextButton(feedback, () => {
        i++;
        if (i < total) render();
        else if (wrongItems.length) runOrderRound(wrongItems, round + 1);
        else showSectionComplete(host, "Em đã hoàn thành hết phần Exercises của Unit 5.", false, "complete_unit");
      });
    });
  }
  render();
}

// ---- Numbered-pill navigation between the 5 sections ----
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
