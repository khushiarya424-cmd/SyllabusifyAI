const express = require("express");

const router = express.Router();

const {
  generateFlashcardsFromVideo,
} = require("../controllers/flashcardController");

router.post(
  "/flashcards",
  generateFlashcardsFromVideo
);

module.exports = router;