import { useState } from "react";

function FlashcardDisplay({ flashcards }) {

  const [flippedCard, setFlippedCard] =
    useState(null);

  if (!flashcards || flashcards.length === 0) {
    return null;
  }

  const handleFlip = (index) => {

    if (flippedCard === index) {
      setFlippedCard(null);
    } else {
      setFlippedCard(index);
    }

  };

  return (

    <div className="grid gap-6">

      {flashcards.map((card, index) => (

        <div
          key={index}
          onClick={() => handleFlip(index)}
          className="
            bg-white
            border
            border-gray-200
            rounded-3xl
            shadow-sm
            p-8
            cursor-pointer
            hover:shadow-xl
            transition-all
            duration-300
          "
        >

          <div className="flex items-center justify-between mb-6">

            <div className="flex items-center gap-3">

              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-pink-100
                  text-pink-600
                  font-bold
                  flex
                  items-center
                  justify-center
                "
              >
                {index + 1}
              </div>

              <h3 className="font-bold text-xl">
                Flashcard
              </h3>

            </div>

            <span className="text-sm text-gray-400">
              Click to flip
            </span>

          </div>

          {flippedCard === index ? (

            <div
              className="
                bg-purple-50
                border
                border-purple-100
                rounded-2xl
                p-6
              "
            >

              <p className="font-bold text-purple-700 mb-3">
                Answer
              </p>

              <p className="text-gray-700 leading-7">
                {card.answer}
              </p>

            </div>

          ) : (

            <div
              className="
                bg-gray-50
                border
                border-gray-100
                rounded-2xl
                p-6
              "
            >

              <p className="font-bold text-gray-700 mb-3">
                Question
              </p>

              <p className="text-gray-700 leading-7">
                {card.question}
              </p>

            </div>

          )}

        </div>

      ))}

    </div>

  );
}

export default FlashcardDisplay;