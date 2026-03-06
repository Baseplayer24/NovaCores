// ------------------------------------------------------
// NovaCore — Monitor Pi Communication Module
// File: pi-comm-monitor.js
// ------------------------------------------------------



const zmq = require("zeromq");

// CHANGE THIS to the Box-Pi's IP address
const BOX_PI_IP = "192.168.1.50";
const BOX_PI_PORT = "5555";

// Create ZeroMQ request socket
const sock = new zmq.Request();

// Connect to Box-Pi
async function connect() {
  try {
    console.log(`Connecting to Box-Pi at ${BOX_PI_IP}:${BOX_PI_PORT}...`);
    await sock.connect(`tcp://${BOX_PI_IP}:${BOX_PI_PORT}`);
    console.log("Monitor Pi connected to Box-Pi");
  } catch (err) {
    console.error("Monitor Pi failed to connect:", err);
  }
}

// Send a message to Box-Pi
async function send(command, payload = {}) {
  const msg = {
    command,
    payload,
    timestamp: Date.now()
  };

  await sock.send(JSON.stringify(msg));

  const [reply] = await sock.receive();
  return JSON.parse(reply.toString());
}

module.exports = {
  connect,
  send
};


