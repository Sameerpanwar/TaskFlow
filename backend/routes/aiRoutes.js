const express = require("express");
const router = express.Router();

const { generateAIContent } = require("../controllers/aiController");
const protect = require("../middleware/authMiddleware");

router.post("/generate", protect, generateAIContent);

module.exports = router;