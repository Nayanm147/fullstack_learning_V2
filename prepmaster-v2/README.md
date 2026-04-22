# PrepMaster v2 — Tech Interview Quiz App

A fully offline, browser-based quiz application with **764 MCQs** across 7 technology topics.  
No install. No server. No internet required after opening. Just open `index.html`.

---

## Quick Start

**Option A — Direct open**
```
Double-click index.html
```

**Option B — Local server (recommended)**
```bash
# Python
python3 -m http.server 8080
# then open http://localhost:8080

# Node.js
npx serve .
```

---

## Topics & Question Count

| Topic | Questions |
|---|---|
| DevOps | 108 |
| HTML & CSS | 140 |
| Java | 162 |
| JavaScript & Node.js | 153 |
| MongoDB | 50 |
| Spring Boot | 101 |
| TypeScript | 50 |
| **Total** | **764** |

---

## Features

### Study Modes (available per topic)
| Mode | Description |
|---|---|
| **Practice** | Answer at your pace, get instant feedback |
| **Timed** | 20-second countdown per question |
| **Exam** | No hints, full score at the end |
| **All Questions** | Every question in the topic in one session |
| **Readable View** | Browse all Q&A as a document; hover any option to reveal if correct |

### Extra Features
- **Random Mix** — 30 shuffled questions from all 7 topics
- **Weak Spots** — Automatically queues questions you've gotten wrong across sessions
- **Timed Challenge** — 30 questions, 20 sec each, all topics
- **Flashcards** — Flip-card active recall (click or Space to flip)
- **Bookmarks** — Save any question mid-quiz (B key or bookmark button)
- **Stats Screen** — Per-topic accuracy bars, session history, overall metrics
- **Streak Counter** — Appears at 3+ correct in a row
- **Review & Retry** — Full answer review + retry wrong answers after each session
- **Dark / Light Theme** — Toggle button in the top-right corner

### AI Study Assistant (Gemini)
- Click the **Ask AI** button (bottom-right)
- Enter your free Gemini API key (get one at https://aistudio.google.com/app/apikey)
- Ask anything: explain a question, clarify a concept, justify an answer
- During a quiz, click the bot icon to auto-fill the current question
- Conversation history is maintained per session

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `1` `2` `3` `4` | Select option A/B/C/D |
| `Enter` or `→` | Next question (after answering) |
| `B` | Bookmark current question |
| `Esc` | Quit quiz (confirm) / Close AI panel |
| `Space` | Flip flashcard |
| `1` / `2` / `3` | Flashcard: Still Learning / Skip / Got It |

---

## Project Structure

```
prepmaster-quiz/
├── index.html          # All screens and layout
├── css/
│   └── style.css       # Dark/Light theme, animations, responsive
├── js/
│   ├── questions.js    # All 764 MCQs as a JS constant
│   └── app.js          # Full quiz engine and UI logic
└── README.md
```

---

## Data & Privacy

All data is stored locally in your browser via `localStorage`:
- `pm_stats` — per-topic accuracy
- `pm_history` — last 50 sessions
- `pm_bookmarks` — saved questions
- `pm_wrong` — weak spots bank
- `pm_theme` — dark/light preference
- `pm_gemini_key` — your Gemini API key (stored locally, never sent anywhere except Google's API)

To reset stats: **Stats screen → Reset** button.
