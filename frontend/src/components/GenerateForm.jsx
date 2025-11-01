import { useState } from "react";

function GenerateForm() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setImageUrl("");

    try {
      const response = await fetch("http://127.0.0.1:8000/generate/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate art.");
      }

      const result = await response.json();
      setImageUrl(result.data.image_url);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>🎨 Generate Traditional Art</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your art prompt..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Style (e.g., watercolor, oil painting)"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate Art"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {imageUrl && (
        <div className="result">
          <h3>Generated Image:</h3>
          <img src={imageUrl} alt="Generated Art" width="400" />
        </div>
      )}
    </div>
  );
}

export default GenerateForm;
