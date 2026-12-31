# DevMentor AI

A study assistant for software developers. Upload your PDFs, then chat with
them, create flashcards and quizzes, plan your study time and ask questions by
voice.

## Tech stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Atlas with Vector Search
- **AI:** Gemini for chat, embeddings, flashcards, quizzes and study plans
- **Speech to text:** Groq Whisper (`whisper-large-v3-turbo`)
- **Text to speech:** the browser's `SpeechSynthesis` API

## Setup

You need Node.js, a MongoDB Atlas database, a
[Gemini API key](https://aistudio.google.com/apikey) and a
[Groq API key](https://console.groq.com/keys).

**Backend**

```bash
cd backend
npm install
cp .env.example .env   # then fill in the values
npm run dev            # http://localhost:4000
```

**Frontend**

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

## Backend environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGO_URL` | Yes | MongoDB Atlas connection string |
| `JWT_SECRET` | Yes | Signs the login cookie, at least 32 characters |
| `GEMINI_API_KEY` | For AI features | Gemini chat and embeddings |
| `GROQ_API_KEY` | For Voice Mode | Groq Whisper transcription |
| `PORT` | No | Defaults to `4000` |
| `CLIENT_URL` | No | Frontend URL allowed by CORS, defaults to `http://localhost:3000` |
| `GEMINI_CHAT_MODEL` | No | Defaults to `gemini-3.5-flash-lite` |
| `CHUNK_SIZE`, `CHUNK_OVERLAP` | No | How PDF text is split |

Keep these only in `backend/.env`. Never put a secret in a `NEXT_PUBLIC_`
variable, because the browser can read those.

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
