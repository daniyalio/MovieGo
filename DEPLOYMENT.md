# MovieGo deployment

MovieGo uses two Render services so the Gemini API key remains private.

## 1. Deploy the backend

Create a Render Web Service with:

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Plan: Free

Add these environment variables in Render:

- `GEMINI_API_KEY`: your Google AI Studio API key
- `GEMINI_MODEL`: `gemini-3.5-flash-lite`
- `FRONTEND_URL`: the final frontend Render URL

The backend health check is available at `/health`.

## 2. Deploy the frontend

Create a Render Static Site with:

- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Plan: Free

Add this environment variable before building:

- `VITE_API_URL`: the backend Render URL, for example `https://moviego-api.onrender.com`

## Local development

Run the backend in one terminal:

```bash
cd backend
npm install
npm run dev
```

Run the frontend in another:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server proxies `/api` requests to `http://localhost:10000`.

Never commit `.env` files or API keys. The Gemini key belongs only in the backend service environment.

