// ------------------------------------------------------
// /api/firestick — Fire TV Remote Control
// ------------------------------------------------------

const express = require("express");
const router = express.Router();

/* CONNECT TO FIRESTICK (placeholder) */
router.post("/connect", (req, res) => {
  res.json({
    status: "pending",
    message: "Fire Stick connection logic will go here."
  });
});

/* SEND REMOTE COMMAND */
router.post("/send", (req, res) => {
  const { command } = req.body;

  res.json({
    command,
    status: "Fire Stick command endpoint ready for real integration"
  });
});

module.exports = router;
