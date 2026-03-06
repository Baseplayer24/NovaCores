// service-worker.js — NovaCore OS Offline Engine

const CACHE_NAME = "novacore-cache-v1";


const FILES_TO_CACHE = [
  // Core OS HTML
  "lockscreen.html",
  "about.html",
  "admin.html",
  "aichat.html",
  "alexa.html",
  "allapps.html",
  "apps.html",
  "bluetooth.html",
  "browser.html",
  "calculator.html",
  "calendar.html",
  "cameras.html",
  "clock.html",
  "dashboard.html",
  "devconsole.html",
  "disney.html",
  "doorbell.html",
  "fan.html",
  "filemanager.html",
  "firestick.html",
  "fonts.html",
  "gallery.html",
  "games.html",
  "hulu.html",
  "icons.html",
  "lights.html",
  "logs.html",
  "music.html",
  "netflix.html",
  "netscan.html",
  "network.html",
  "notes.html",
  "notespro.html",
  "primevideo.html",
  "reminders.html",
  "settings.html",
  "smartHome.html",
  "spotify.html",
  "sysmonitor.html",
  "systeminfo.html",
  "taskmanager.html",
  "terminal.html",
  "themes.html",
  "thermostat.html",
  "todo.html",
  "twitch.html",
  "visualizer.html",
  "wallgen.html",
  "wallpapers.html",
  "weatherpro.html",
  "widgets.html",
  "youtube.html",

  // JS files
  "alexa.js",
  "apps.js",
  "apps_manager.js",
  "firestick.js",
  "network.js",
  "pi-comm-monitor.js",
  "system.js",
  "ui.js",

  // CSS
  "core.css",

  // PWA files
  "manifest.json",
  "icon-192.png",
  "icon-512.png",

  // Games
  "games/2048.html",
  "games/aimtrainer.html",
  "games/astrododger.html",
  "games/breakout.html",
  "games/brickblaster2.html",
  "games/colorswitch.html",
  "games/farming.html",
  "games/flappy.html",
  "games/idleminer.html",
  "games/lightsout.html",
  "games/match3.html",
  "games/memoryflip.html",
  "games/mines.html",
  "games/novatowers.html",
  "games/pipeflow.html",
  "games/pong.html",
  "games/quickmath.html",
  "games/reaction.html",
  "games/snake.html",
  "games/solitaire.html",
  "games/spaceinvaders.html",
  "games/sudoku.html",
  "games/tetris.html"
];

// Install — cache everything
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

// Activate — remove old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch — cache-first strategy
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
