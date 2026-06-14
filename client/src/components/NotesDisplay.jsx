function NotesDisplay({ notes }) {

  if (!notes) return null;

  const lines = notes.split("\n");

  return (
    <div className="space-y-6">

      {lines.map((line, index) => {

        // Main Heading
        if (line.startsWith("# ")) {
          return (
            <h2
              key={index}
              className="
                text-4xl
                font-bold
                text-slate-900
                mb-8
              "
            >
              {line.replace("# ", "")}
            </h2>
          );
        }

        // Sub Heading
        if (line.startsWith("## ")) {
          return (
            <div
              key={index}
              className="
                bg-gradient-to-r
                from-purple-50
                to-pink-50
                border
                border-purple-100
                rounded-2xl
                p-6
                mt-6
              "
            >
              <h3 className="text-2xl font-bold text-purple-700">
                {line.replace("## ", "")}
              </h3>
            </div>
          );
        }

        // Bullet Point
        if (line.startsWith("•")) {
          return (
            <div
              key={index}
              className="
                bg-white
                border
                border-gray-200
                rounded-xl
                p-4
                shadow-sm
              "
            >
              <p className="text-lg text-gray-700">
                🔹 {line.replace("•", "")}
              </p>
            </div>
          );
        }

        // Normal text
        return line.trim() ? (
          <p
            key={index}
            className="
              text-gray-700
              text-lg
              leading-8
            "
          >
            {line}
          </p>
        ) : null;

      })}

    </div>
  );
}

export default NotesDisplay;