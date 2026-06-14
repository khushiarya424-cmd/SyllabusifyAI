const extractVideoId =
  require("../utils/extractVideoId");

const {
  getTranscript,
} = require("../services/transcriptService");

const {
  generateFlashcards,
} = require("../services/flashcardGenerator");

const generateFlashcardsFromVideo =
  async (req, res) => {

    try {

      const { youtubeUrl } = req.body;

      const videoId =
        extractVideoId(youtubeUrl);

      const transcript =
        await getTranscript(videoId);

      const flashcards =
        generateFlashcards(transcript);

      res.json({
        success: true,
        flashcards,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

};

module.exports = {
  generateFlashcardsFromVideo,
};