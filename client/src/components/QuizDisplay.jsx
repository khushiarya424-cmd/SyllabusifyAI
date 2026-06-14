function QuizDisplay({ quiz }) {

  if (!quiz || quiz.length === 0) {
    return null;
  }

  return (

    <div className="space-y-6">

      {quiz.map((item, index) => (

        <div
          key={index}
          className="
            bg-white
            rounded-2xl
            border
            border-gray-200
            shadow-sm
            p-6
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-10
                h-10
                rounded-full
                bg-purple-100
                text-purple-700
                font-bold
                flex
                items-center
                justify-center
              "
            >
              {index + 1}
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              {item.question}
            </h3>

          </div>

          <div
            className="
              mt-5
              p-4
              rounded-xl
              bg-gray-50
              border
              border-gray-100
            "
          >

            <p className="text-gray-700 leading-7">
              {item.answer}
            </p>

          </div>

        </div>

      ))}

    </div>

  );
}

export default QuizDisplay;