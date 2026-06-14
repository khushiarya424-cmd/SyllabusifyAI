const generateQuiz = (transcript) => {

  const sentences =
    transcript.split(/[.!?]+/);

  return sentences
    .filter(s => s.trim().length > 30)
    .slice(0, 5)
    .map((sentence, index) => ({

      question: `What was discussed in point ${index + 1}?`,

      answer: sentence.trim()

    }));
};

module.exports = {
  generateQuiz,
};