# Summarizo — NLP Key Phrase Extraction (frontend)

This frontend is a small React + Vite app that provides a UI for extracting key phrases from text. The app is named "Summarizo" and is intended to be paired with a backend or client-side NLP module that performs the actual extraction.

Current behavior
- The UI allows pasting or typing text, shows simple statistics (characters, words, lines) and an output area.
- The `Key Phrases` list in the current `src/App.jsx` is a placeholder (static examples). The `Analyze` button currently computes only counts and echoes the input.

Goal
- Provide a clean UI for users to get extracted key phrases from text and to preview or copy results.
- Integrate a real key-phrase extraction implementation (server-side or in-browser) and surface results in the `Output` area.



Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

Repository structure (relevant files)
- `src/App.jsx` — main UI and `analyze()` placeholder
- `src/main.jsx` — app entry
- `src/App.css` — styles
- `public/` — static assets
- `package.json` — scripts and deps




