import { useState } from "react";
import axios from "axios";
import { Link, FileText } from "lucide-react";
import NotesDisplay from "./NotesDisplay";
import QuizDisplay from "./QuizDisplay";
import FlashcardDisplay from "./FlashcardDisplay";
import { jsPDF } from "jspdf";

function UploadForm() {

  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [flashcards, setFlashcards] = useState([]);
  const [mode, setMode] = useState("notes");

const handleSubmit = async () => {

  try {

    if (mode === "notes") {

      const response = await axios.post(
        "http://localhost:5000/api/notes",
        {
          youtubeUrl,
        }
      );

      setNotes(response.data.notes);

    }

    else if (mode === "quiz") {

      const response = await axios.post(
        "http://localhost:5000/api/quiz",
        {
          youtubeUrl,
        }
      );

      setQuiz(response.data.quiz);

    }

    else if (mode === "flashcards") {

  const response = await axios.post(
    "http://localhost:5000/api/flashcards",
    {
      youtubeUrl,
    }
  );

  setFlashcards(
    response.data.flashcards
  );

}

  } catch (error) {

    console.error(error);

  }

};


const downloadPDF = () => {

  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);

  doc.text("Syllabusify AI Notes", 20, 20);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  const lines =
    doc.splitTextToSize(notes, 170);

  doc.text(lines, 20, 40);

  doc.save("Syllabusify_Notes.pdf");
};

  return (
    <div className="max-w-5xl mx-auto">

      {/* Input Section */}

      <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-4 flex gap-4">

        <div className="flex items-center gap-3 flex-1">

          <Link className="text-gray-400" />

          <input
            type="text"
            placeholder="Paste YouTube URL..."
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="
              flex-1
              text-xl
              outline-none
              text-gray-700
            "
          />

        </div>

        <button
          onClick={handleSubmit}
          className="
            px-8
            py-4
            rounded-2xl
            text-white
            font-semibold
            text-lg
            bg-gradient-to-r
            from-purple-600
            to-pink-500
            hover:scale-105
            transition
            cursor-pointer
          "
        >
          Generate {mode.charAt(0).toUpperCase() + mode.slice(1)}
        </button>

      </div>

     {/* Feature Cards */}

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

  <div
  onClick={() => setMode("notes")}
  className={`
    rounded-3xl
    p-6
    shadow-lg
    border
    cursor-pointer
    transition
    hover:-translate-y-1

    ${
      mode === "notes"
        ? "bg-purple-50 border-purple-400"
        : "bg-white border-gray-200"
    }
  `}
>

    <div className="text-4xl mb-4">
      📝
    </div>

    <h3 className="text-xl font-bold text-slate-900">
      Notes
    </h3>

    <p className="text-gray-500 mt-2">
      Structured AI-generated study notes.
    </p>

  </div>

  <div
  onClick={() => setMode("quiz")}
  className={`
    rounded-3xl
    p-6
    shadow-lg
    border
    cursor-pointer
    transition
    hover:-translate-y-1

    ${
      mode === "quiz"
        ? "bg-purple-50 border-purple-400"
        : "bg-white border-gray-200"
    }
  `}
>

    <div className="text-4xl mb-4">
      🎯
    </div>

    <h3 className="text-xl font-bold text-slate-900">
      Quiz
    </h3>

    <p className="text-gray-500 mt-2">
      Practice with automatically generated questions.
    </p>

  </div>

  <div
  onClick={() => setMode("flashcards")}
  className={`
    rounded-3xl
    p-6
    shadow-lg
    border
    cursor-pointer
    transition
    hover:-translate-y-1

    ${
      mode === "flashcards"
        ? "bg-purple-50 border-purple-400"
        : "bg-white border-gray-200"
    }
  `}
>

    <div className="text-4xl mb-4">
      📚
    </div>

    <h3 className="text-xl font-bold text-slate-900">
      Flashcards
    </h3>

    <p className="text-gray-500 mt-2">
      Revise faster using AI-generated flashcards.
    </p>

  </div>

</div> 

      {/* Notes Card */}

      <div className="mt-10 bg-white rounded-3xl border border-gray-200 shadow-lg p-8 text-left">

        <div className="flex items-center gap-3 mb-6">

          <FileText className="text-purple-600" />

          <h2 className="text-3xl font-bold text-slate-900">
            Generate {mode.charAt(0).toUpperCase() + mode.slice(1)}
          </h2>

        </div>

        <div className="bg-gray-50 rounded-2xl p-12 min-h-[220px] flex items-center justify-center">
            {mode === "quiz" &&  (
                <QuizDisplay quiz={quiz} />

  

              )}


            {mode === "flashcards" && (
              <FlashcardDisplay
                flashcards={flashcards}
                                  />
            )}  

          {notes ? (
            <NotesDisplay notes={notes} />
        
          ) : (
            <div className="text-center">

              <div className="text-6xl mb-4">
                📝
              </div>

              <p className="text-xl font-semibold text-gray-700">
                Your generated {mode} will appear here.
              </p>

              <p className="text-gray-500 mt-2">
                Paste a lecture URL and click Generate.
              </p>

            </div>
          )}

        </div>

        {mode === "notes" && notes && (
  <div className="mt-6 flex justify-end">

    <button
      onClick={downloadPDF}
      className="
        px-6
        py-3
        rounded-xl
        text-white
        font-semibold
        bg-gradient-to-r
        from-purple-600
        to-pink-500
        hover:scale-105
        transition-all
        cursor-pointer
      "
    >
      📄 Download PDF
    </button>

  </div>
)}

      </div>

    </div>
  );
}

export default UploadForm;