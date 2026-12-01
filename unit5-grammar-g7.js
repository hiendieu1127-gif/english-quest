// ============================================================
// Grade 7 — Unit 5 (Food And Drink) — Grammar: some, a lot of / lots of, any · How many / How much
// Source: teacher Hien's slides (theory) + workbook screenshots.
// Bài 1 = "Choose the correct words or phrases" (6 sentences, 8 choices: 4 and 6 have two).
// Bài 2 = "Choose the best answer A, B or C" (8 sentences; 6–8 rewritten as How many / How much
//         on teacher Hien's request).
// "Dịch" translates the question only (blank kept as ___); the whole translated sentence
// appears after the student answers. AI voice is off on this page.
// ============================================================

// ---- Bài 1: Choose the correct words or phrases (8 choices) ----
const CHOOSE_ITEMS = [
  { id: "1", q: "I have ______ food for you if you want some.",
    options: ["some", "any"], answer: "some",
    vi: "Tôi có ___ đồ ăn cho bạn nếu bạn muốn.",
    viFull: "Tôi có một ít đồ ăn cho bạn nếu bạn muốn." },
  { id: "2", q: "There is ______ pepper in my omelette. Too much. I don't like it.",
    options: ["a lot of", "some"], answer: "a lot of",
    vi: "Có ___ hạt tiêu trong món trứng tráng của tôi. Nhiều quá. Tôi không thích.",
    viFull: "Có nhiều hạt tiêu trong món trứng tráng của tôi. Nhiều quá. Tôi không thích." },
  { id: "3", q: "Can I have ______ sauce in my spaghetti? But not too much.",
    options: ["some", "a lot of"], answer: "some",
    vi: "Tôi có thể cho ___ nước sốt vào mì Ý không? Nhưng đừng nhiều quá.",
    viFull: "Tôi có thể cho một ít nước sốt vào mì Ý không? Nhưng đừng nhiều quá." },
  { id: "4a", q: "I need to buy ______ oil because there isn't (some / any) oil in the kitchen.",
    options: ["some", "any"], answer: "some",
    vi: "Tôi cần mua ___ dầu ăn vì trong bếp không còn ___ dầu ăn.",
    viFull: "Tôi cần mua một ít dầu ăn vì trong bếp không còn chút dầu ăn nào." },
  { id: "4b", q: "I need to buy some oil because there isn't ______ oil in the kitchen.",
    options: ["some", "any"], answer: "any",
    vi: "Tôi cần mua ___ dầu ăn vì trong bếp không còn ___ dầu ăn.",
    viFull: "Tôi cần mua một ít dầu ăn vì trong bếp không còn chút dầu ăn nào." },
  { id: "5", q: "She is a warm and friendly girl. She has ______ friends.",
    options: ["lots of", "some"], answer: "lots of",
    vi: "Cô ấy là một cô gái ấm áp và thân thiện. Cô ấy có ___ bạn bè.",
    viFull: "Cô ấy là một cô gái ấm áp và thân thiện. Cô ấy có rất nhiều bạn bè." },
  { id: "6a", q: "I need ______ sugar for the cakes. Is there (any / a lot of) sugar in the jar?",
    options: ["some", "any"], answer: "some",
    vi: "Tôi cần ___ đường để làm bánh. Có ___ đường trong lọ không?",
    viFull: "Tôi cần một ít đường để làm bánh. Có chút đường nào trong lọ không?" },
  { id: "6b", q: "I need some sugar for the cakes. Is there ______ sugar in the jar?",
    options: ["any", "a lot of"], answer: "any",
    vi: "Tôi cần ___ đường để làm bánh. Có ___ đường trong lọ không?",
    viFull: "Tôi cần một ít đường để làm bánh. Có chút đường nào trong lọ không?" },
];

// ---- Bài 2: Choose the best answer A, B or C (8 sentences) ----
const MCQ_ITEMS = [
  { id: "1", q: "We haven't got ______ rice left for breakfast.",
    options: ["some", "no", "any"], answer: "any",
    vi: "Chúng tôi không còn ___ gạo cho bữa sáng.",
    viFull: "Chúng tôi không còn chút gạo nào cho bữa sáng." },
  { id: "2", q: "There ______ cans of orange juice in the fridge.",
    options: ["are some", "are any", "is some"], answer: "are some",
    vi: "___ lon nước cam trong tủ lạnh.",
    viFull: "Có vài lon nước cam trong tủ lạnh." },
  { id: "3", q: "Ann has ______ dresses. She's always buying new ones.",
    options: ["lots of", "some", "any"], answer: "lots of",
    vi: "Ann có ___ váy. Cô ấy lúc nào cũng mua váy mới.",
    viFull: "Ann có rất nhiều váy. Cô ấy lúc nào cũng mua váy mới." },
  { id: "4", q: "______ organic food in the supermarket?",
    options: ["Were there any", "Were there some", "Was there any"], answer: "Was there any",
    vi: "___ thực phẩm hữu cơ trong siêu thị không?",
    viFull: "Đã có thực phẩm hữu cơ nào trong siêu thị không?" },
  { id: "5", q: "This morning he didn't have ______ cup of tea as usual.",
    options: ["some", "no", "a"], answer: "a",
    vi: "Sáng nay anh ấy không uống ___ tách trà như thường lệ.",
    viFull: "Sáng nay anh ấy không uống một tách trà như thường lệ." },
  { id: "6", q: "______ eggs do we need for the pancakes?",
    options: ["How much", "How many", "How long"], answer: "How many",
    vi: "Chúng ta cần ___ quả trứng để làm bánh kếp?",
    viFull: "Chúng ta cần bao nhiêu quả trứng để làm bánh kếp?" },
  { id: "7", q: "______ milk do you drink every day?",
    options: ["How many", "How much", "How often"], answer: "How much",
    vi: "Bạn uống ___ sữa mỗi ngày?",
    viFull: "Bạn uống bao nhiêu sữa mỗi ngày?" },
  { id: "8", q: "How ______ is a bowl of pho? – It's 40,000 dong.",
    options: ["many", "much", "long"], answer: "much",
    vi: "Một bát phở giá ___? – 40.000 đồng.",
    viFull: "Một bát phở giá bao nhiêu? – 40.000 đồng." },
];

// ============================================================
// Results saving — 16 scored items: 8 Bài 1 + 8 Bài 2
// ============================================================
const UNIT_ID = "g7-unit5";
const UNIT_LABEL = "Unit 5: Food And Drink";
let eqStudent = "";
let eqAnswers = {};
let eqRetries = []; // retry-round answers (Vòng 2, 3…) — never change the first-attempt score
let saveQueue = Promise.resolve();

function eqTotalItems() {
  return CHOOSE_ITEMS.length + MCQ_ITEMS.length;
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

function renderDots(current, total) {
  let dots = "";
  for (let idx = 0; idx < total; idx++) {
    dots += `<span class="runner-dot ${idx < current ? "done" : idx === current ? "current" : ""}"></span>`;
  }
  return `<div class="runner-dots">${dots}</div>`;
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

// Each Bài is its own tab (no sub-parts), so no card needs data-part-done.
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

const BAI1 = { hostId: "choose-wrap", keyPrefix: "choose", label: "Bài 1", oneCol: false,
  doneMsg: "Em đã hoàn thành Bài 1.", hasNext: true, mascot: "complete_exercise" };
const BAI2 = { hostId: "mcq-wrap", keyPrefix: "mcq", label: "Bài 2", oneCol: true,
  doneMsg: "Em đã hoàn thành hết phần Grammar của Unit 5.", hasNext: false, mascot: "complete_unit" };

document.addEventListener("DOMContentLoaded", () => {
  eqStudent = window.EQStudent ? window.EQStudent.confirmStudent() : "";
  if (window.EQResults && eqStudent) {
    window.EQResults.markInProgress({ student: eqStudent, unitId: UNIT_ID, unitLabel: UNIT_LABEL, section: "grammar" }).catch(() => {});
  }
  runMCQRound(CHOOSE_ITEMS, 1, BAI1);
  runMCQRound(MCQ_ITEMS, 1, BAI2);
  setupCrumbNav();
});

// ---- One sentence at a time, 2 or 3 choices ----
function runMCQRound(items, round, cfg) {
  const host = document.getElementById(cfg.hostId);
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
      <div style="text-align:center;"><button type="button" class="eq-translate-btn">🔤 Dịch</button></div>
      <div class="mcq-def-vi" style="display:none;">${item.vi}</div>
      <div class="mcq-options${cfg.oneCol ? " mcq-options-1col" : ""}">
        ${item.options.map((opt, idx) => `<button type="button" class="mcq-option" data-idx="${idx}"><span class="mcq-letter">${letters[idx]}</span>${opt}</button>`).join("")}
      </div>
      <div class="fitb-feedback"></div>`;

    const viEl = host.querySelector(".mcq-def-vi");
    const trBtn = host.querySelector(".eq-translate-btn");
    trBtn.addEventListener("click", () => {
      const on = viEl.style.display === "none";
      viEl.style.display = on ? "block" : "none";
      trBtn.textContent = on ? "🔤 Ẩn nghĩa" : "🔤 Dịch";
    });

    let answered = false;
    const optionButtons = host.querySelectorAll(".mcq-option");
    const feedback = host.querySelector(".fitb-feedback");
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
        eqRecordAndSave(`${cfg.keyPrefix}-${item.id}`, `${cfg.label}.${item.id}: ${item.q}`, chosen, item.answer, correct);
        if (!correct) wrongItems.push(item);
        addNextButton(feedback, () => {
          i++;
          if (i < total) render();
          else if (wrongItems.length) runMCQRound(wrongItems, round + 1, cfg);
          else showSectionComplete(host, cfg.doneMsg, cfg.hasNext, cfg.mascot);
        });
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
  switchPanel("panel-choose");
}
