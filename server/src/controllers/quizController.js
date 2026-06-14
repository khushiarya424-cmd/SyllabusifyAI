const extractVideoId =
  require("../utils/extractVideoId");

const {
  getTranscript,
} = require("../services/transcriptService");

const {
  generateQuiz,
} = require("../services/quizGenerator");

const generateQuizFromVideo =
  async (req, res) => {

    try {

      const { youtubeUrl } =
        req.body;

      const videoId =
        extractVideoId(youtubeUrl);

      const transcript =
        await getTranscript(videoId);

      const quiz =
        generateQuiz(transcript);

      res.json({
        success: true,
        quiz,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }
};

module.exports = {
  generateQuizFromVideo,
};