// ------------------------------------------------------
// /api/alexa — Alexa Voice Service Integration
// ------------------------------------------------------

const express = require("express");
const router = express.Router();

// Placeholder for real AVS tokens
let alexaAccessToken = null;

/* LOGIN (placeholder) */
router.get("/login", (req, res) => {
  res.json({
    message: "Alexa login flow will be implemented here.",
    status: "pending"
  });
});

/* SEND VOICE COMMAND (placeholder) */
router.post("/command", (req, res) => {
  const { text } = req.body;

  res.json({
    sent: text,
    status: "Alexa command endpoint ready for real AVS integration"
  });
});

module.exports = router;
