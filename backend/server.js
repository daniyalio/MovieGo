import "dotenv/config";
import cors from "cors";
import express from "express";

const app = express();
const port = process.env.PORT || 10000;
const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

app.use(cors({ origin: process.env.FRONTEND_URL || true }));
app.use(express.json({ limit: "100kb" }));

app.get("/health", (_req, res) => res.json({ ok: true, model }));

app.post("/api/assistant", async (req, res) => {
  const { message, candidates = [], watchlist = [] } = req.body || {};
  if (!message?.trim()) return res.status(400).json({ error: "Tell me what you want to watch." });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: "Gemini is not configured. Add GEMINI_API_KEY to backend/.env and restart the backend." });

  const safeCandidates = candidates.slice(0, 24).map(({ id, title, overview, release_date, vote_average, genre_ids }) => ({ id, title, overview, release_date, vote_average, genre_ids }));
  const safeWatchlist = watchlist.slice(0, 30).map(({ id, title, overview, release_date, vote_average, status, rating, note }) => ({ id, title, overview, release_date, vote_average, status, rating, note }));

  const prompt = `You are MovieGo, a concise and thoughtful movie recommendation assistant.
The user asks: "${message.trim()}"

Candidate movies currently available:
${JSON.stringify(safeCandidates)}

Movies in the user's personal watchlist:
${JSON.stringify(safeWatchlist)}

Recommend up to 3 movies only from the candidate list or watchlist. If there are no suitable candidates, say so and suggest a better search phrase. Do not invent movie titles, facts, runtimes, or streaming availability. Return valid JSON only in this exact shape:
{"message":"A friendly response in 2-4 sentences.","recommendations":[{"id":123,"reason":"Why this matches the user's request in one sentence."}]}
`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, responseMimeType: "application/json" } }),
    });
    const data = await response.json();
    if (!response.ok) {
      const providerError = data.error?.message || "Gemini could not answer right now.";
      const modelError = providerError.toLowerCase().includes("no longer available");
      return res.status(response.status).json({ error: modelError ? "The configured Gemini model is unavailable. Set GEMINI_MODEL=gemini-3.5-flash-lite in backend/.env and restart the backend." : providerError });
    }
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    const result = JSON.parse(text);
    return res.json(result);
  } catch (error) {
    console.error("Assistant error:", error);
    return res.status(500).json({ error: "The assistant could not complete that request." });
  }
});

app.listen(port, () => console.log(`MovieGo API listening on port ${port}`));

