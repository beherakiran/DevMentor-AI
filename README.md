# DevMentor AI

An AI-powered study assistant for software developers. Upload your PDFs, then
chat with them, create flashcards and quizzes, plan your study time and ask
questions by voice.

## Live Demo

**[Open DevMentor AI](https://dev-mentor-ai-indol.vercel.app)**

| | URL |
| --- | --- |
| Application (Vercel) | https://dev-mentor-ai-indol.vercel.app |
| API (Render) | https://devmentor-ai-70l2.onrender.com |

The API's root endpoint returns `Welcome to DevMentor AI API`, which is a quick
way to check that the backend is running.

## Features

- **User authentication:** register and log in with an email and password. The
  session is kept in an `httpOnly` cookie, and each user can only access their
  own data.
- **PDF upload and processing:** upload text-based PDFs of up to 10 MB and 300
  pages. Their text is extracted, split and indexed for semantic search.
- **AI-powered document chat with citations:** ask questions about your PDFs and
  get streamed answers that cite the document and page. Answers from general
  knowledge are clearly labelled.
- **Flashcard generation:** create flashcards from a document and mark them as
  known or unknown.
- **Quiz generation:** create multiple-choice quizzes from a document, submit
  your answers and see your past scores.
- **AI study planning:** get a daily plan based on your goal, available time,
  documents and progress. Tasks are saved and can be completed, edited or
  deleted.
- **Voice-based questions and answers:** ask a question by voice and hear the
  answer read aloud.

## Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Atlas with Vector Search
- **AI:** Gemini for chat, embeddings, flashcards, quizzes and study plans
- **Speech to text:** Groq Whisper (`whisper-large-v3-turbo`)
- **Text to speech:** the browser's `SpeechSynthesis` API

## Setup

You need:

- Node.js 22.3 or later
- A MongoDB Atlas database. A regular local MongoDB has no vector search
- A [Gemini API key](https://aistudio.google.com/apikey)
- A [Groq API key](https://console.groq.com/keys) for Voice Mode

### Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in the values
npm run dev            # http://localhost:4000
```

### Frontend

1. In a text editor such as VS Code, create a file named `.env.local` inside the
   `frontend` folder, add this line and save it as UTF-8:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000
   ```

   On Windows, do not create it with `echo ... > .env.local`: Windows PowerShell
   can save the file as UTF-16, and Next.js then cannot read the variable. Also
   check that the file is not named `.env.local.txt`.

2. Install and start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev            # http://localhost:3000
   ```

Restart `npm run dev` after changing `.env.local`.

## Environment Variables

### Backend

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGO_URL` | Yes | MongoDB Atlas connection string |
| `JWT_SECRET` | Yes | Signs the login cookie, at least 32 characters |
| `GEMINI_API_KEY` | For AI features | Gemini chat and embeddings |
| `GROQ_API_KEY` | For Voice Mode | Groq Whisper transcription |
| `NODE_ENV` | In production | Set to `production` when deployed, so the login cookie is sent only over HTTPS |
| `PORT` | No | Defaults to `4000` |
| `CLIENT_URL` | No | Frontend URL allowed by CORS, defaults to `http://localhost:3000` |
| `GEMINI_CHAT_MODEL` | No | Defaults to `gemini-3.5-flash-lite` |
| `CHUNK_SIZE`, `CHUNK_OVERLAP` | No | How PDF text is split |

For local development, keep these only in `backend/.env`, which Git ignores.

### Frontend

| Variable | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Local only | Backend URL that the browser calls directly |
| `BACKEND_URL` | Vercel only | Backend URL that `/api` requests are forwarded to |

Never put a secret in a `NEXT_PUBLIC_` variable, because the browser can read
those.

## Deployment

The frontend is hosted on **Vercel** and the backend on **Render**.

The browser sends API requests to `/api` on the Vercel domain, and a rewrite in
`frontend/next.config.mjs` forwards them to Render. The browser therefore sees
one site, which lets the `SameSite=Lax` login cookie work.

**Backend on Render**

- Use `backend` as the root directory, `npm install` as the build command and
  `npm start` as the start command.
- Add the backend variables above in the Render dashboard. Set `NODE_ENV` to
  `production` and `CLIENT_URL` to the Vercel URL.

**Frontend on Vercel**

- Use `frontend` as the root directory.
- Set `BACKEND_URL` to the Render URL, without a slash at the end.
- Do not set `NEXT_PUBLIC_API_URL`. If it is set, the browser calls Render
  directly and the login cookie is not kept.
- Redeploy after changing either variable, because both are read at build time.

## Voice Mode

1. The browser records the question with `MediaRecorder`.
2. The recording is sent to `POST /api/voice/transcribe`.
3. The backend sends it to Groq Whisper and returns the text.
4. The text goes to the same document chat as AI Chat (`POST /api/chat`), so
   answers come from the user's own PDFs and show their sources. If the PDFs do
   not contain the answer, Gemini answers from general knowledge and the answer
   is labelled "General AI Knowledge — Not found in uploaded documents."
5. The browser reads the answer aloud.

**`POST /api/voice/transcribe`** needs the login cookie and a
`multipart/form-data` body with one file in the `audio` field: WebM, MP4, OGG or
WAV, up to 10 MB.

```json
{
  "_status": true,
  "message": "Audio transcribed successfully",
  "_data": { "text": "What is caching?" }
}
```

Browsers allow recording only on `localhost` or over HTTPS.

## Application Screenshots

### Dashboard
![Dashboard](frontend/public/screenshots/dashboard.png)

### Document Management
![Documents](frontend/public/screenshots/documents.png)

### AI Chat with Citations
![AI Chat](frontend/public/screenshots/chat.png)

### Flashcards
![Flashcards](frontend/public/screenshots/flashcards.png)

### Quizzes
![Quizzes](frontend/public/screenshots/quizzes.png)

### StudyPlan
![Study Plan](frontend/public/screenshots/study-plan.png)

### Voice Mode
![Voice Mode](frontend/public/screenshots/voice.png)