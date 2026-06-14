const { YoutubeTranscript } = require("youtube-transcript");

const getTranscript = async (videoId) => {
  try {
    const transcript = await YoutubeTranscript.fetchTranscript(videoId);

    const fullText = transcript
      .map((item) => item.text)
      .join(" ");

    return fullText;

  } catch (error) {
    throw new Error("Transcript not available");
  }
};

module.exports = {
  getTranscript,
};