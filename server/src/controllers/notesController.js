const extractVideoId = require("../utils/extractVideoId");

const {
  getTranscript,
} = require("../services/transcriptService");

const {
  generateNotes: generateStudyNotes,
} = require("../services/notesGenerator");

const generateNotes = async (req, res) => {

  try {

    console.log("CONTROLLER HIT");

    const { youtubeUrl } = req.body;

    console.log("URL RECEIVED:");
    console.log(youtubeUrl);

    const videoId =
      extractVideoId(youtubeUrl);

    console.log("VIDEO ID:");
    console.log(videoId);

    if (!videoId) {
      return res.status(400).json({
        success: false,
        message: "Invalid YouTube URL",
      });
    }

    console.log("FETCHING TRANSCRIPT");

    const transcript =
      await getTranscript(videoId);

    console.log("TRANSCRIPT FETCHED");

    const notes =
      generateStudyNotes(transcript);

    res.json({
      success: true,
      notes,
    });

  } catch (error) {

    console.error("FULL ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  generateNotes,
};