// ------------------------------------------------------
// NovaCore OS — Frontend UI Logic (CLEAN + FIXED)
// Shared across all pages
// ------------------------------------------------------

const API_BASE = "http://localhost:3000/api";

/* ------------------------------------------------------
   NAVIGATION (GLOBAL)
------------------------------------------------------ */
function ncGo(page) {
  window.location.href = page;
}

/* ------------------------------------------------------
   STATUS BAR (TIME + DATE)
------------------------------------------------------ */
function updateStatusBar() {
  const timeEl = document.getElementById("statusTime");
  const dateEl = document.getElementById("statusDate");

  if (!timeEl || !dateEl) return;

  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  dateEl.textContent = now.toLocaleDateString([], { month: "short", day: "numeric" });
}

/* ------------------------------------------------------
   LOCKSCREEN CLOCK
------------------------------------------------------ */
function updateLockscreen() {
  const t = document.getElementById("lockTime");
  const d = document.getElementById("lockDate");

  if (!t || !d) return;

  const now = new Date();
  t.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  d.textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
}

/* ------------------------------------------------------
   DASHBOARD — SYSTEM INFO
------------------------------------------------------ */
async function loadSystemInfo() {
  const el = document.getElementById("systemInfo");
  if (!el) return;

  try {
    const res = await fetch(`${API_BASE}/system`);
    const data = await res.json();

    const usedMb = Math.round((data.totalMem - data.freeMem) / 1024 / 1024);
    const totalMb = Math.round(data.totalMem / 1024 / 1024);

    el.textContent = `CPU: ${data.cpuLoad.toFixed(2)} • RAM: ${usedMb}/${totalMb} MB • Uptime: ${Math.round(
      data.uptime / 60
    )} min`;
  } catch (err) {
    el.textContent = "System info unavailable";
  }
}

/* ------------------------------------------------------
   SWIPE-BACK GESTURE (GLOBAL)
------------------------------------------------------ */
function initSwipeBack() {
  let startX = null;

  document.addEventListener("touchstart", (e) => {
    if (e.touches[0].clientX < 30) startX = e.touches[0].clientX;
  });

  document.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const endX = e.changedTouches[0].clientX;
    if (endX - startX > 60) window.history.back();
    startX = null;
  });
}

/* ------------------------------------------------------
   INIT (RUNS ON EVERY PAGE)
------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  // Status bar
  updateStatusBar();
  setInterval(updateStatusBar, 1000);

  // Lockscreen clock
  updateLockscreen();
  setInterval(updateLockscreen, 1000);

  // Lockscreen swipe button
  const swipeBtn = document.getElementById("lockSwipe");
  if (swipeBtn) swipeBtn.addEventListener("click", () => ncGo("dashboard.html"));

  // Dashboard system info
  loadSystemInfo().catch(() => {});

  // Global swipe-back
  initSwipeBack();
});
