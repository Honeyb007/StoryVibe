# StoryVibe 📖✨

An AI-powered immersive reading web app that transforms your PDF novels into cinematic experiences.

![StoryVibe](https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80)

## What it does

Upload any PDF novel and StoryVibe brings it to life:

- **AI Atmospheric Backgrounds** — Groq reads each chapter and generates matching scene keywords, then pulls a stunning Unsplash photo that fits the mood
- **Mood-Matched Music** — automatically plays music that matches the emotional tone of each chapter
- **Listen Mode** — built-in text-to-speech so you can listen to your book hands-free
- **Smart Library** — your books are saved locally with cover art, reading progress, and last-read timestamps
- **Chapter Navigation** — auto-detects chapters and lets you jump between them instantly

## Live Demo

[story-vibe-opal.vercel.app](https://story-vibe-opal.vercel.app)

## Built With

- **React + Vite** — frontend framework
- **Groq API** (llama-3.3-70b-versatile) — scene and mood extraction from chapter text
- **Unsplash API** — atmospheric background photos
- **PDF.js** — PDF parsing and text extraction
- **Web Speech API** — browser-native text-to-speech
- **IndexedDB** — local storage for books, covers, and reading progress

## Getting Started

1. Clone the repo
```bash
   git clone https://github.com/Honeyb007/StoryVibe.git
   cd StoryVibe
```

2. Install dependencies
```bash
   npm install
```

3. Create a `.env` file (use `.env.example` as reference)
4. Run locally
```bash
   npm run dev
```

## Features

| Feature | Status |
|---|---|
| PDF upload and parsing | ✅ |
| Chapter auto-detection | ✅ |
| AI scene extraction | ✅ |
| Atmospheric backgrounds | ✅ |
| Mood-matched music | ✅ |
| Text-to-speech | ✅ |
| Reading progress | ✅ |
| Book library with covers | ✅ |
| Mobile responsive | ✅ |
| Epub support | 🔜 |

## API Keys

- **Groq** — free at [console.groq.com](https://console.groq.com)
- **Unsplash** — free at [unsplash.com/developers](https://unsplash.com/developers)

## Author

Built by [Kudirat Ovayami](https://github.com/Honeyb007)