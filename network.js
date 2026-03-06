// ------------------------------------------------------
// /api/network — Real network interface info from the Pi
// ------------------------------------------------------

const express = require("express");
const os = require("os");

const router = express.Router();

router.get("/", (req, res) => {
  const interfaces = os.networkInterfaces();

  const formatted = Object.keys(interfaces).map((name) => {
    return {
      name,
      addresses: interfaces[name].map((i) => ({
        family: i.family,
        address: i.address,
        mac: i.mac,
        internal: i.internal
      }))
    };
  });

  res.json({
    interfaces: formatted
  });
});

module.exports = router;
