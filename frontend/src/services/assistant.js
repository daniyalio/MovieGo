const API_BASE_URL = import.meta.env.VITE_API_URL || "";

export async function askMovieAssistant({ message, candidates, watchlist }) {
  const response = await fetch(`${API_BASE_URL}/api/assistant`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, candidates, watchlist }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "The assistant is unavailable.");
  return data;
}

