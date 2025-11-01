import React, { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showStyleBox, setShowStyleBox] = useState(false);

  const styles = ["Warli", "Madhubani", "Tanjore", "Pattachitra", "Kerala Mural"];

  const handlePromptSubmit = () => {
    if (!prompt.trim()) {
      alert("Please enter your art idea first!");
      return;
    }
    setShowStyleBox(true);
  };

  const generateArt = async (selectedStyle) => {
    setStyle(selectedStyle);
    setShowStyleBox(false);
    setLoading(true);
    setImageUrl("");

    try {
      const response = await fetch("http://127.0.0.1:8000/generate/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style: selectedStyle }),
      });

      const data = await response.json();

      if (data.image_url) {
        setImageUrl(data.image_url);
      } else {
        alert(data.detail || "Something went wrong while generating the image.");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to backend.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 text-gray-800 p-6">
      <h1 className="text-4xl font-bold mb-4 text-amber-700">
        🎨 AI Traditional Art Generator
      </h1>
      <p className="mb-8 text-center text-lg max-w-xl">
        Preserve culture through AI! Enter an art idea and select your traditional style.
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg">
        <input
          type="text"
          placeholder="Enter your art idea..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl mb-4 focus:ring-2 focus:ring-amber-400 outline-none"
        />

        <button
          onClick={handlePromptSubmit}
          className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white text-lg font-semibold rounded-xl transition-all"
        >
          Next ➡️ Choose Style
        </button>
      </div>

      {/* Style Selection Popup */}
      {showStyleBox && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-80 text-center">
            <h2 className="text-xl font-semibold text-amber-700 mb-4">
              Select a Traditional Art Style
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => generateArt(s)}
                  className="py-2 px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowStyleBox(false)}
              className="mt-4 text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Loading / Result */}
      {loading && <p className="mt-6 text-lg text-amber-700">🎨 Generating your art...</p>}

      {imageUrl && (
        <div className="mt-8 text-center">
          <h2 className="text-xl font-semibold mb-4 text-amber-700">
            Your AI-generated {style} Art:
          </h2>
          <img
            src={imageUrl}
            alt="Generated Art"
            className="rounded-2xl shadow-2xl border-4 border-amber-200 w-full max-w-md"
          />
        </div>
      )}
    </div>
  );
}

export default App;
