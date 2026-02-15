import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  function analyze() {
    const chars = input.length;
    const words = input.trim() ? input.trim().split(/\s+/).length : 0;
    const lines = input ? input.split("\n").length : 0;

    setOutput(
      `Characters: ${chars} · Words: ${words} · Lines: ${lines}\n\n${input}`
    );
  }

  function clearAll() {
    setInput("");
    setOutput("");
  }

  return (
    <div className="app-root">

      {/* TOP HEADER */}
      <header className="header">
        <div className="header-title">Summarizo</div>
        <button className="profile-btn">👤</button>
      </header>

      <div className="container">
        <h1 className="title">Key Phrase Extraction</h1>
        <p className="subtitle">
          Extract meaningful key phrases from your text instantly.
        </p>

        {/* KEY PHRASE CARD */}
        <section className="card section-card">
          <div className="card-header">Key Phrases</div>
          <div className="kp-list">
            <span className="kp">Artificial Intelligence</span>
            <span className="kp">Natural Language Processing</span>
            <span className="kp">Key Phrase Extraction</span>
          </div>
        </section>

        {/* INPUT CARD */}
        <section className="card section-card">
          <div className="card-header">Input Text</div>
          <textarea
            className="input"
            placeholder="Enter or paste your text here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={5}
          />

          <div className="controls">
            <button
              className="btn primary"
              onClick={analyze}
              disabled={!input.trim()}
            >
              Analyze
            </button>
            <button className="btn" onClick={clearAll}>
              Clear
            </button>
          </div>
        </section>

        {/* OUTPUT CARD */}
        <section className="card section-card">
          <div className="card-header">Output</div>
          <textarea
            className="output"
            value={output}
            readOnly
            rows={5}
          />
        </section>

        <footer className="footer">
          Summarizo · NLP-based Key Phrase Extraction Tool
        </footer>
      </div>
    </div>
  );
}

export default App;
