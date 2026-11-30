// ============================================================
// English Quest — Student name gate
// Plain script (not a module) so it works instantly, before the
// Firebase module has loaded. Shares the same localStorage key
// ("eq_student_name") that results-service.js reads.
// Include this on every page BEFORE vocabulary.js / unit1-exercises.js.
// ============================================================
(function () {
  const KEY = "eq_student_name";
  // Teacher mode (turned on/off from the Teacher Dashboard, remembered on this device):
  // every section / stage is open, no name is asked and nothing is saved to the Dashboard.
  const TEACHER_KEY = "eq_teacher_mode";

  function isTeacher() {
    try { return localStorage.getItem(TEACHER_KEY) === "1"; } catch (e) { return false; }
  }
  function setTeacher(on) {
    try { on ? localStorage.setItem(TEACHER_KEY, "1") : localStorage.removeItem(TEACHER_KEY); } catch (e) {}
  }

  function getName() {
    try { return (localStorage.getItem(KEY) || "").trim(); } catch (e) { return ""; }
  }
  function setName(name) {
    try { localStorage.setItem(KEY, (name || "").trim()); } catch (e) {}
  }

  function renderBanner() {
    let bar = document.getElementById("eq-student-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "eq-student-bar";
      bar.style.cssText = "position:sticky;top:0;z-index:40;background:#232966;color:#fff;font-size:.82rem;font-weight:700;padding:7px 16px;display:flex;align-items:center;justify-content:center;gap:10px;font-family:var(--font-body, sans-serif);";
      document.body.prepend(bar);
    }
    if (isTeacher()) {
      bar.style.background = "#b5462f";
      bar.innerHTML = `👩‍🏫 Chế độ giáo viên — mở hết các phần, không lưu kết quả <button id="eq-teacher-off" style="background:none;border:1px solid rgba(255,255,255,.6);color:#fff;border-radius:999px;padding:3px 10px;font-size:.75rem;font-weight:700;cursor:pointer;">Tắt</button>`;
      document.getElementById("eq-teacher-off").addEventListener("click", () => {
        setTeacher(false);
        location.reload();
      });
      return;
    }
    const name = getName();
    bar.innerHTML = name
      ? `Xin chào, ${escapeHtml(name)} 👋 <button id="eq-change-name" style="background:none;border:1px solid rgba(255,255,255,.5);color:#fff;border-radius:999px;padding:3px 10px;font-size:.75rem;font-weight:700;cursor:pointer;">Đổi tên</button>`
      : "";
    const btn = document.getElementById("eq-change-name");
    if (btn) btn.addEventListener("click", promptForName);
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function promptForName() {
    let name = "";
    while (!name) {
      name = window.prompt("Em tên là gì? (Nhập tên để lưu kết quả học tập)", getName() || "");
      if (name === null) { name = getName(); break; } // cancelled — keep old name if any
      name = name.trim();
    }
    if (name) {
      setName(name);
      renderBanner();
      window.dispatchEvent(new CustomEvent("eq-student-changed", { detail: { name } }));
    }
    return getName();
  }

  // Public API used by vocabulary.js / unit1-exercises.js
  window.EQStudent = {
    getName,
    setName,
    isTeacher,
    setTeacher,
    // Ensures we have a name, prompting if needed. Call this before
    // starting a unit (not on every page load) so it doesn't nag.
    ensureName() {
      if (isTeacher()) return "";
      let name = getName();
      if (!name) promptForName();
      return getName();
    },
    // For shared-device situations: if a name is already saved, asks the
    // student to confirm it's still them ("Bạn có phải là X không?")
    // instead of silently reusing whatever name was saved last. "Không"
    // forces a fresh name entry. If no name is saved yet, behaves like
    // ensureName(). Call this at the start of each Unit/section.
    confirmStudent() {
      if (isTeacher()) return "";
      const name = getName();
      if (!name) return promptForName();
      const isStillThem = window.confirm(`Bạn có phải là ${name} không?`);
      if (isStillThem) return name;
      return promptForName();
    },
  };

  document.addEventListener("DOMContentLoaded", renderBanner);
})();
