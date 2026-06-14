import UploadForm from "./components/UploadForm";

function App() {
  return (
    
    <div className="min-h-screen bg-[#fafafa]">
        

      {/* Navbar */}
      <nav className="h-20 border-b border-gray-200 bg-white flex items-center justify-between px-12">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500"></div>

          <h1 className="text-3xl font-bold text-purple-700">
            Syllabusify AI
          </h1>
        </div>

        <div className="flex gap-10 text-gray-600">
          <button>Notes</button>
          <button>Flashcards</button>
          <button>Quizzes</button>
          <button>About</button>
        </div>
      </nav>

      {/* Hero Section */}

      <div className="max-w-6xl mx-auto px-8">

        <div className="text-center pt-24">

          <div className="inline-flex px-6 py-3 rounded-full bg-purple-100 text-purple-700 font-medium">
            ✨ Smarter Learning, Faster Results
          </div>

          <p className="mt-12 text-4xl text-purple-600 font-medium">
            Looking for last-minute prep?
          </p>

          <h1 className="mt-4 text-[72px] leading-none font-black text-slate-900">
            Here's a shortcut.
          </h1>

          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 mx-auto mt-8"></div>

          <p className="mt-10 text-3xl text-gray-600">
            Paste a lecture and generate
          </p>

          <p className="text-4xl font-bold mt-3">
            <span className="text-purple-600">Notes</span>,
            {" "}
            <span className="text-pink-500">Flashcards</span>
            {" "} &
            {" "}
            <span className="text-pink-600">Quizzes</span>
          </p>

          <div className="mt-16">
            <UploadForm />
          </div>

        </div>

      </div>

    </div>

    
  );
}

export default App;