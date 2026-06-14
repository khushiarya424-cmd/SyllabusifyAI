const { GoogleGenerativeAI } =
  require("@google/generative-ai");


const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

const generateNotesFromTranscript =
  async (transcript) => {

    const model =
      genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
      });

    const prompt = `
You are an expert study assistant.

Convert the following transcript into:

1. Structured notes
2. Headings
3. Bullet points
4. Key takeaways

Transcript:

${transcript}
`;

    const result =
      await model.generateContent(prompt);

    return result.response.text();
};

module.exports = {
  generateNotesFromTranscript,
};