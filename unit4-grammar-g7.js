// ============================================================
// Grade 7 — Unit 4 (Music And Arts) — Grammar: comparisons (like, different from, (not) as ... as)
// Source: teacher Hien's slide (Remember!) + workbook screenshots.
// Bài 1 = 8 multiple-choice sentences; Bài 2 = sentences 1, 2, 4 of the "write sentences" exercise.
// Vietnamese translations: written by Claude, not in source — please review.
// "Dịch" in Bài 1 translates the question only (blank kept as ___); the whole translated
// sentence appears after the student answers. Bài 2 translates only about half the chunks.
// ============================================================

// ---- Bài 1: Choose the correct answer A, B, C or D (8 sentences) ----
const MCQ_ITEMS = [
  { id: 1, q: "My uncle's house is full of interesting pieces of art. It's ______ a museum.",
    options: ["similar", "like", "as", "than"], answer: "like",
    vi: "Nhà chú tôi có đầy những tác phẩm nghệ thuật thú vị. Nó ______ một viện bảo tàng.",
    viFull: "Nhà chú tôi có đầy những tác phẩm nghệ thuật thú vị. Nó giống như một viện bảo tàng." },
  { id: 2, q: "This film is not ______ the original story.",
    options: ["as interesting as", "as interesting than", "more interesting like", "as interesting like"], answer: "as interesting as",
    vi: "Bộ phim này không ______ câu chuyện gốc.",
    viFull: "Bộ phim này không thú vị bằng câu chuyện gốc." },
  { id: 3, q: "The audience ______ wildly when the band appeared on stage.",
    options: ["smiled", "sounded", "applauded", "cried"], answer: "applauded",
    vi: "Khán giả ______ nhiệt liệt khi ban nhạc xuất hiện trên sân khấu.",
    viFull: "Khán giả vỗ tay nhiệt liệt khi ban nhạc xuất hiện trên sân khấu." },
  { id: 4, q: "To ______ successfully, they have to practise the play many times.",
    options: ["perform", "play", "sing", "dance"], answer: "perform",
    vi: "Để ______ thành công, họ phải tập vở kịch nhiều lần.",
    viFull: "Để biểu diễn thành công, họ phải tập vở kịch nhiều lần." },
  { id: 5, q: "Turn the TV off. The show is ______.",
    options: ["exciting", "peaceful", "tiring", "boring"], answer: "boring",
    vi: "Tắt TV đi. Chương trình này ______.",
    viFull: "Tắt TV đi. Chương trình này thật chán." },
  { id: 6, q: "Mozart was one of the most famous ______ of classical music.",
    options: ["actors", "composers", "artists", "makers"], answer: "composers",
    vi: "Mozart là một trong những ______ nổi tiếng nhất của nhạc cổ điển.",
    viFull: "Mozart là một trong những nhà soạn nhạc nổi tiếng nhất của nhạc cổ điển." },
  { id: 7, q: "– Did you enjoy the play?<br>– Yes. It was ______ from the previous version.",
    options: ["like", "similar", "different", "same"], answer: "different",
    vi: "– Bạn có thích vở kịch không?<br>– Có. Nó ______ phiên bản trước.",
    viFull: "– Bạn có thích vở kịch không? – Có. Nó khác với phiên bản trước." },
  { id: 8, q: "Because I was sitting in the back row of the theatre, I couldn't see the ______.",
    options: ["painters", "musicians", "composers", "writers"], answer: "musicians",
    vi: "Vì tôi ngồi ở hàng ghế cuối của nhà hát nên tôi không nhìn thấy ______.",
    viFull: "Vì tôi ngồi ở hàng ghế cuối của nhà hát nên tôi không nhìn thấy các nhạc công." },
];

// ---- Bài 2: Write sentences (book's sentences 1, 2, 4) — cue words on top, chunks in the right form ----
// Only about half the chunks carry a Vietnamese meaning (vi: "" = not translated).
const SENTENCES = [
  {
    id: 1,
    cue: "painting / he / recently / painted / very much / like / old one.",
    chunks: [
      { en: "The painting", vi: "bức tranh" },
      { en: "he", vi: "" },
      { en: "recently painted", vi: "vừa mới vẽ" },
      { en: "is", vi: "" },
      { en: "very much like", vi: "" },
      { en: "the old one.", vi: "bức cũ" },
    ],
    answer: "The painting he recently painted is very much like the old one.",
    answerVi: "Bức tranh anh ấy vừa vẽ rất giống bức cũ.",
  },
  {
    id: 2,
    cue: "performance / she / give / last night / not like / other / performances.",
    chunks: [
      { en: "The performance", vi: "buổi biểu diễn" },
      { en: "she gave", vi: "" },
      { en: "last night", vi: "tối qua" },
      { en: "was not like", vi: "không giống" },
      { en: "the other performances.", vi: "" },
    ],
    answer: "The performance she gave last night was not like the other performances.",
    answerVi: "Buổi biểu diễn cô ấy diễn tối qua không giống những buổi biểu diễn khác.",
  },
  {
    id: 3,
    cue: "Music / arts / my / favourite subjects / school.",
    chunks: [
      { en: "Music and arts", vi: "âm nhạc và mỹ thuật" },
      { en: "are", vi: "" },
      { en: "my favourite subjects", vi: "những môn học yêu thích của tôi" },
      { en: "at school.", vi: "" },
    ],
    answer: "Music and arts are my favourite subjects at school.",
    answerVi: "Âm nhạc và mỹ thuật là những môn học yêu thích của tôi ở trường.",
  },
];

// ============================================================
// Results saving — 11 scored items: 8 Bài 1 + 3 Bài 2
// ============================================================
const UNIT_ID = "g7-unit4";
const UNIT_LABEL = "Unit 4: Music And Arts";
let eqStudent = "";
let eqAnswers = {};
let eqRetries = []; // retry-round answers (Vòng 2, 3…) — never change the first-attempt score
let saveQueue = Promise.resolve();

function eqTotalItems() {
  return MCQ_ITEMS.length + SENTENCES.length;
}

function eqRecordAndSave(key, question, studentAnswer, correctAnswer, correct) {
  // Review of a section that was already finished: practice only, the Dashboard keeps the first attempt.
  if (window.EQSectionLock && window.EQSectionLock.isReviewing()) return;
  if (eqAnswers[key]) eqRetries.push({ question, studentAnswer, correctAnswer, correct });
  else eqAnswers[key] = { question, studentAnswer, correctAnswer, correct };
  if (!window.EQResults || !eqStudent) return;
  const values = Object.values(eqAnswers);
  const payload = {
    student: eqStudent,
    unitId: UNIT_ID,
    unitLabel: UNIT_LABEL,
    section: "grammar",
    correct: values.filter(a => a.correct).length,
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

function renderDots(current, total) {
  let dots = "";
  for (let idx = 0; idx < total; idx++) {
    dots += `<span class="runner-dot ${idx < current ? "done" : idx === current ? "current" : ""}"></span>`;
  }
  return `<div class="runner-dots">${dots}</div>`;
}

// AI voice is turned off in this page.
function speakChunk() {}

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
    window.EQResults.markInProgress({ student: eqStudent, unitId: UNIT_ID, unitLabel: UNIT_LABEL, section: "grammar" }).catch(() => {});
  }
  runMCQRound(MCQ_ITEMS, 1);
  runSentenceRound(SENTENCES, 1);
  setupCrumbNav();
});

// ---- Bài 1 — one sentence at a time, 4 choices (A–D) ----
function runMCQRound(items, round) {
  const host = document.getElementById("mcq-wrap");
  if (!host) return;
  const total = items.length;
  let i = 0;
  const wrongItems = [];
  const letters = ["A", "B", "C", "D"];

  function render() {
    const item = items[i];
    host.innerHTML = `
      ${retryHeader(round)}
      ${renderDots(i, total)}
      <div class="mcq-def">${item.id}. ${item.q}</div>
      <div style="text-align:center;"><button type="button" class="eq-translate-btn" id="mcq-translate">🔤 Dịch</button></div>
      <div class="mcq-def-vi" id="mcq-vi" style="display:none;">${item.vi}</div>
      <div class="mcq-options">
        ${item.options.map((opt, idx) => `<button type="button" class="mcq-option" data-idx="${idx}"><span class="mcq-letter">${letters[idx]}</span>${opt}</button>`).join("")}
      </div>
      <div class="fitb-feedback" id="mcq-feedback"></div>`;

    const viEl = host.querySelector("#mcq-vi");
    const trBtn = host.querySelector("#mcq-translate");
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
          (correct ? `✓ Chính xác! ` : `Đáp án đúng: `) + `<b>${letters[answerIdx]}. ${item.answer}</b>` +
          `<div style="color:#555;font-weight:600;margin-top:6px;">${item.viFull}</div>`;
        feedback.className = correct ? "fitb-feedback ok" : "fitb-feedback no";
        eqRecordAndSave(`mcq-${item.id}`, `Bài 1.${item.id}: ${item.q.replace(/<br>/g, " ")}`, chosen, item.answer, correct);
        if (!correct) wrongItems.push(item);
        addNextButton(feedback, () => {
          i++;
          if (i < total) render();
          else if (wrongItems.length) runMCQRound(wrongItems, round + 1);
          else showSectionComplete(host, "Em đã hoàn thành Bài 1.", true, "complete_exercise");
        });
      });
    });
  }
  render();
}

// ---- Bài 2 — tap chunks in order ----
function sameSentence(a, b) {
  const clean = s => s.trim().replace(/\s+/g, " ").replace(/\s*\.$/, "");
  return clean(a) === clean(b);
}

function runSentenceRound(items, round) {
  const host = document.getElementById("sentence-runner");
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
        <div class="sentence-cue">${item.id}. ${item.cue}</div>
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
          speakChunk(placed[idx].en);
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
        speakChunk(item.chunks[origIdx].en);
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
      eqRecordAndSave(`sentence-${item.id}`, "Bài 2." + item.id + ": " + item.cue, built, item.answer, correct);
      if (!correct) wrongItems.push(item);
      resetBtn.disabled = true;
      checkBtn.disabled = true;
      addNextButton(feedback, () => {
        i++;
        if (i < total) render();
        else if (wrongItems.length) runSentenceRound(wrongItems, round + 1);
        else showSectionComplete(host, "Em đã hoàn thành hết phần Grammar của Unit 4.", false, "complete_unit");
      });
    });
  }
  render();
}

// ---- Numbered-pill navigation ----
function switchPanel(targetId) {
  document.querySelectorAll(".ex-panel").forEach(p => p.classList.remove("active"));
  document.getElementById(targetId).classList.add("active");
  document.querySelectorAll(".eq-crumb").forEach(c => c.classList.toggle("active", c.dataset.target === targetId));
  window.scrollTo({ top: document.getElementById("eq-crumb-row").offsetTop - 90, behavior: "smooth" });
}

function setupCrumbNav() {
  document.querySelectorAll(".eq-crumb").forEach(c => c.addEventListener("click", () => switchPanel(c.dataset.target)));
  switchPanel("panel-mcq");
}
