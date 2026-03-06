// ------------------------------------------------------
// NovaCore OS — Backend Server (Node.js)
// ------------------------------------------------------

const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ------------------------------------------------------
// SERVE FRONTEND
// ------------------------------------------------------

app.use(express.static(path.join(__dirname, "public")));


// ------------------------------------------------------
// PI-TO-PI COMMUNICATION (Monitor → Core)
// ------------------------------------------------------

const piComm = require("./pi-comm-monitor");
piComm.connect();

app.get("/api/box/send", async (req, res) => {
  const cmd = req.query.cmd;
  const payload = req.query.payload ? JSON.parse(req.query.payload) : {};

  const reply = await piComm.send(cmd, payload);
  res.json(reply);
});


// ------------------------------------------------------
// BLUETOOTH
// ------------------------------------------------------

app.get("/api/bluetooth/scan", (req, res) => {
  exec("bluetoothctl scan on", (err) => {
    if (err) return res.json({ error: true, devices: [] });

    setTimeout(() => {
      exec("bluetoothctl devices", (err2, out) => {
        if (err2) return res.json({ error: true, devices: [] });

        const devices = out
          .split("\n")
          .filter(l => l.includes("Device"))
          .map(l => {
            const parts = l.split(" ");
            return {
              mac: parts[1],
              name: parts.slice(2).join(" ")
            };
          });

        res.json({ error: false, devices });
      });
    }, 3000);
  });
});

app.post("/api/bluetooth/connect", (req, res) => {
  const mac = req.query.mac;
  exec(`bluetoothctl connect ${mac}`, (err) => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
});

app.post("/api/bluetooth/disconnect", (req, res) => {
  const mac = req.query.mac;
  exec(`bluetoothctl disconnect ${mac}`, (err) => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
});


// ------------------------------------------------------
// WIFI STATUS
// ------------------------------------------------------

app.get("/api/wifi/status", (req, res) => {
  exec("iwgetid -r", (err, ssidOut) => {
    const ssid = ssidOut ? ssidOut.trim() : "Unknown";

    exec("iwconfig wlan0", (err2, out) => {
      let signal = "N/A";
      if (!err2 && out) {
        const match = out.match(/Signal level=(-?\d+)/);
        if (match) signal = match[1];
      }

      res.json({ ssid, signal });
    });
  });
});


// ------------------------------------------------------
// SYSTEM VOLUME
// ------------------------------------------------------

app.post("/api/volume", (req, res) => {
  const vol = req.query.value || "50";
  exec(`amixer set Master ${vol}%`, () => {
    res.json({ success: true });
  });
});


// ------------------------------------------------------
// WEATHER — Visual Crossing
// ------------------------------------------------------

const VC_KEY = "YOUR_VISUAL_CROSSING_KEY";

app.get("/api/weather", (req, res) => {
  const city = req.query.city || "Cedar Rapids";

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=us&key=${VC_KEY}&contentType=json`;

  exec(`curl "${url}"`, (err, out) => {
    if (err) return res.json({ error: true });

    try {
      const data = JSON.parse(out);

      res.json({
        city: data.address,
        temp: Math.round(data.currentConditions.temp),
        feels: Math.round(data.currentConditions.feelslike),
        desc: data.currentConditions.conditions
      });
    } catch {
      res.json({ error: true });
    }
  });
});


// ------------------------------------------------------
// START SERVER
// ------------------------------------------------------

app.listen(PORT, () => {
  console.log(`NovaCore backend running at http://localhost:${PORT}`);
});
