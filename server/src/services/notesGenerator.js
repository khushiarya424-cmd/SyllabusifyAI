const generateNotes = (transcript) => {

  const sentences =
    transcript.split(/[.!?]+/);

  const importantPoints =
    sentences
      .filter(sentence => sentence.length > 20)
      .slice(0, 10);

  return `
# Study Notes

## Key Points

${importantPoints
  .map(point => `• ${point.trim()}`)
  .join("\n\n")}

## Summary

These notes were automatically generated from the lecture transcript.
`;
};

module.exports = {
  generateNotes,
};