// ------------------------------------------------------
// NovaCore OS — Frontend System JS (Offline Safe Version)
// No backend required — all system info is simulated
// ------------------------------------------------------

// ------------------------------------------------------
// POWER / LOCK HELPERS
// ------------------------------------------------------

function ncLock() { ncGo("lockscreen.html"); }
function ncRestart() { alert("Restart command would be sent here."); }
function ncPowerOff() { alert("Power off command would be sent here."); }

// ------------------------------------------------------
// TIME + DATE
// ------------------------------------------------------

function updateTime() {
  const now = new Date();

  const hh = now.getHours().toString().padStart(2, "0");
  const mm = now.getMinutes().toString().padStart(2, "0");

  const timeStr = `${hh}:${mm}`;
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });

  const statusTime = document.getElementById("statusTime");
  const statusDate = document.getElementById("statusDate");
  const bigTime = document.getElementById("bigTime");
  const bigDate = document.getElementById("bigDate");

  if (statusTime) statusTime.textContent = timeStr;
  if (statusDate) statusDate.textContent = dateStr;
  if (bigTime) bigTime.textContent = timeStr;
  if (bigDate) bigDate.textContent = dateStr;
}

// ------------------------------------------------------
// BRIGHTNESS
// ------------------------------------------------------

function ncSetBrightness(value) {
  const overlay = document.getElementById("brightnessOverlay");
  if (!overlay) return;
  const opacity = 1 - Number(value) / 100;
  overlay.style.opacity = opacity * 0.85;
}

// ------------------------------------------------------
// SOUNDCLOUD PLAYER
// ------------------------------------------------------

let scWidget = null;

function initSoundCloud() {
  const iframe = document.getElementById("scPlayer");
  if (!iframe || !window.SC) return;
  scWidget = SC.Widget(iframe);
}

function ncSetMusicVolume(value) {
  if (!scWidget) return;
  scWidget.setVolume(Number(value) / 100);
}

// ------------------------------------------------------
// WEATHER (offline placeholder)
// ------------------------------------------------------

function initWeather() {
  const loc = document.getElementById("weatherLocation");
  if (!loc) return;

  loc.textContent = "Cedar Rapids, IA";
  weatherMain.textContent = "72°";
  weatherSub.textContent = "Clear • Feels like 70°";
}

// ------------------------------------------------------
// SYSTEM INFO (offline simulated)
// ------------------------------------------------------

function initSystemInfo() {
  const cpu = document.getElementById("sysCpu");
  if (!cpu) return;

  function updateStats() {
    sysCpu.textContent = (Math.floor(Math.random() * 40) + 10) + "%";
    sysRam.textContent = (Math.floor(Math.random() * 50) + 20) + "%";
    sysTemp.textContent = (Math.floor(Math.random() * 20) + 35) + "°C";
    sysStorage.textContent = (Math.floor(Math.random() * 40) + 40) + "%";
    if (typeof sysNet !== "undefined") sysNet.textContent = "OK";
  }

  updateStats();
  setInterval(updateStats, 2000);
}

// ------------------------------------------------------
// BLUETOOTH (offline simulated)
// ------------------------------------------------------

async function scanBT() {
  const list = document.getElementById("btList");
  if (!list) return;

  list.innerHTML = "Scanning…";

  setTimeout(() => {
    list.innerHTML = `
      <div class="btDevice">
        Nova Speaker (AA:BB:CC)
        <button onclick="alert('Connected')">Connect</button>
        <button onclick="alert('Disconnected')">Disconnect</button>
      </div>
      <div class="btDevice">
        Nova Headphones (11:22:33)
        <button onclick="alert('Connected')">Connect</button>
        <button onclick="alert('Disconnected')">Disconnect</button>
      </div>
    `;
  }, 800);
}

// ------------------------------------------------------
// WIFI (offline simulated)
// ------------------------------------------------------

async function loadWifi() {
  document.getElementById("wifiSSID").textContent = "NovaCore WiFi";
  document.getElementById("wifiSignal").textContent = "-52 dBm";
}

// ------------------------------------------------------
// SYSTEM VOLUME (offline simulated)
// ------------------------------------------------------

async function setSystemVolume(v) {
  console.log("System volume set to", v);
}

// ------------------------------------------------------
// INIT
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  updateTime();
  setInterval(updateTime, 1000);

  initSoundCloud();
  initWeather();
  initSystemInfo();

  if (document.getElementById("wifiSSID")) {
    loadWifi();
  }
});

// ------------------------------------------------------
// APP STORE — LOCAL STORAGE MANAGER
// ------------------------------------------------------

function getInstalledApps() {
  const raw = localStorage.getItem("novaInstalledApps");
  if (!raw) return {};
  return JSON.parse(raw);
}

function saveInstalledApps(apps) {
  localStorage.setItem("novaInstalledApps", JSON.stringify(apps));
}

function installApp(id) {
  const apps = getInstalledApps();
  apps[id] = true;
  saveInstalledApps(apps);
}

function uninstallApp(id) {
  const apps = getInstalledApps();
  apps[id] = false;
  saveInstalledApps(apps);
}

function isAppInstalled(id) {
  const apps = getInstalledApps();
  return apps[id] === true;
}

function refreshAppsPage() {
  if (window.location.pathname.includes("apps.html")) {
    renderApps();
  }
}

// ------------------------------------------------------
// SWIPE‑BACK NAVIGATION (unchanged)
// ------------------------------------------------------

(function () {
    let startX = 0;
    let startY = 0;
    let isEdgeSwipe = false;
    let isMouseDown = false;

    const LEFT_ZONE = 40;
    const BOTTOM_ZONE = 120;
    const TRIGGER_DISTANCE = 60;

    document.addEventListener("touchstart", (e) => {
        const t = e.touches[0];
        startX = t.clientX;
        startY = t.clientY;

        const screenHeight = window.innerHeight;

        if (startX < LEFT_ZONE && startY > screenHeight - BOTTOM_ZONE) {
            isEdgeSwipe = true;
        } else {
            isEdgeSwipe = false;
        }
    });

    document.addEventListener("touchmove", (e) => {
        if (!isEdgeSwipe) return;

        const t = e.touches[0];
        const diffX = t.clientX - startX;

        if (diffX > TRIGGER_DISTANCE) {
            history.back();
            isEdgeSwipe = false;
        }
    });

    document.addEventListener("touchend", () => {
        isEdgeSwipe = false;
    });

    document.addEventListener("mousedown", (e) => {
        const screenHeight = window.innerHeight;

        startX = e.clientX;
        startY = e.clientY;

        if (startX < LEFT_ZONE && startY > screenHeight - BOTTOM_ZONE) {
            isMouseDown = true;
            isEdgeSwipe = true;
        } else {
            isMouseDown = false;
            isEdgeSwipe = false;
        }
    });

    document.addEventListener("mousemove", (e) => {
        if (!isMouseDown || !isEdgeSwipe) return;

        const diffX = e.clientX - startX;

        if (diffX > TRIGGER_DISTANCE) {
            history.back();
            isMouseDown = false;
            isEdgeSwipe = false;
        }
    });

    document.addEventListener("mouseup", () => {
        isMouseDown = false;
        isEdgeSwipe = false;
    });
})();
