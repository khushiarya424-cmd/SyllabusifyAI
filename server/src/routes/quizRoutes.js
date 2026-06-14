const express = require("express");

const router = express.Router();

const {
  generateQuizFromVideo,
} = require("../controllers/quizController");

router.post(
  "/quiz",
  generateQuizFromVideo
);

module.exports = router;