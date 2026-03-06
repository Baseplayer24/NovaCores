// ------------------------------------------------------
// NovaCore OS — App Manager (Shared Between App Store + Apps Page)
// ------------------------------------------------------

console.log("APPS MANAGER LOADED");

// The single shared LocalStorage key for all app installs
const STORAGE_KEY = "novaInstalledApps";

// Return installed apps object
function getInstalledApps() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

// Save installed apps object
function saveInstalledApps(apps) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
}

// Install an app
function installApp(id) {
  const apps = getInstalledApps();
  apps[id] = true;
  saveInstalledApps(apps);
}

// Uninstall an app
function uninstallApp(id) {
  const apps = getInstalledApps();
  apps[id] = false;
  saveInstalledApps(apps);
}

// Check if installed
function isAppInstalled(id) {
  const apps = getInstalledApps();
  return apps[id] === true;
}

// Called by App Store after install/uninstall
function refreshAppsPage() {
  if (window.location.pathname.includes("apps.html")) {
    if (typeof renderApps === "function") {
      renderApps();
    }
  }
}
