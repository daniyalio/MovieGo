# MovieGo

MovieGo is an AI-powered movie discovery and decision platform. It helps users find something worth watching, save movies for later, track what they have watched, add personal ratings and notes, and get explainable recommendations through a conversational AI assistant.

## Why MovieGo?

Movie catalogues give users endless choices, but they do not always help them decide. MovieGo turns movie discovery into a practical workflow:

- Search for movies using TMDB
- Ask the AI assistant for recommendations in natural language
- Save movies to a persistent watchlist
- Mark movies as watched or to watch
- Add personal ratings and notes
- Pick a random movie from the unwatched collection
- View watchlist progress and collection statistics

## AI assistant

Users can ask for recommendations such as:

> I want a thriller series or movie like Dark, but with a satisfying ending.

The assistant uses Gemini to understand the request and returns a short list with an explanation for each recommendation. The Gemini API key is kept on the backend and is never exposed in the React client.

## Tech stack

- React
- React Router
- Vite
- Node.js
- Express
- Gemini API
- TMDB API
- Context API
- localStorage
- Render

## Project structure

```text
MovieGo/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── DEPLOYMENT.md
└── README.md
```

## Run locally

### 1. Start the backend

```bash
cd backend
npm install
cp .env.example .env
```

Add your Gemini API key to `backend/.env`:

```env
GEMINI_API_KEY=your_google_ai_studio_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=10000
FRONTEND_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

### 2. Start the frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server proxies `/api` requests to the backend at `http://localhost:10000`.

## Deployment

MovieGo is designed to deploy on Render using two services:

1. A Render Static Site for the React frontend
2. A Render Web Service for the Node/Express backend

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the exact Render configuration.

## Environment variables

Never commit API keys to GitHub.

Backend:

- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `FRONTEND_URL`
- `PORT`

Frontend:

- `VITE_API_URL` when the backend is deployed separately

## What I learned

This project demonstrates:

- Building a full-stack React application
- Designing a useful product workflow instead of only displaying API data
- Integrating an LLM into a real user experience
- Converting natural-language requests into structured recommendations
- Protecting server-side API credentials
- Managing client-side persistence with Context API and localStorage
- Deploying separate frontend and backend services

## Author

Built by Daniyal.

