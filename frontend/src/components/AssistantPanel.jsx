/* eslint-disable react/prop-types */
import { useState } from "react";
import { askMovieAssistant } from "../services/assistant";
import { useMovieContext } from "../contexts/MovieContext";
import "../css/AssistantPanel.css";

const examples = ["A clever thriller for tonight", "Something under two hours and uplifting", "A sci-fi movie with a great ending"];

export default function AssistantPanel({ candidates }) {
  const { watchlist } = useMovieContext();
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ask = async (event) => {
    event?.preventDefault();
    if (!message.trim() || loading) return;
    setLoading(true);
    setError("");
    setAnswer(null);
    try { setAnswer(await askMovieAssistant({ message, candidates, watchlist })); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return <section className="assistant-panel">
    <div className="assistant-intro">
      <p className="eyebrow">MOVIEGO AI</p>
      <h2>What are you in the mood to watch?</h2>
      <p>Describe what you want to watch. I will use your request, your watchlist, and the movies on this page to create a short, explainable shortlist.</p>
    </div>
    <form className="assistant-form" onSubmit={ask}>
      <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Try: a thriller series or movie like Dark..." aria-label="Ask MovieGo AI" />
      <button type="submit">{loading ? "Thinking..." : "Ask assistant"}</button>
    </form>
    <div className="assistant-examples">{examples.map((example) => <button key={example} onClick={() => setMessage(example)}>{example}</button>)}</div>
    {error && <p className="assistant-error">{error}</p>}
    {answer && <div className="assistant-answer"><p>{answer.message}</p>{answer.recommendations?.length > 0 && <div className="assistant-recommendations">{answer.recommendations.map((item) => { const movie = [...candidates, ...watchlist].find((candidate) => candidate.id === item.id); return <div className="assistant-result" key={item.id}><strong>{movie?.title || `Movie #${item.id}`}</strong><span>{item.reason}</span></div>; })}</div>}</div>}
  </section>;
}

