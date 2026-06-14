const generateFlashcards = (transcript) => {

  const sentences =
    transcript.split(/[.!?]+/);

  return sentences
    .filter(sentence => sentence.trim().length > 30)
    .slice(0, 5)
    .map((sentence, index) => ({

      question: `What was discussed in topic ${index + 1}?`,

      answer: sentence.trim(),

    }));

};

module.exports = {
  generateFlashcards,
};