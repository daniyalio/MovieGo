/* eslint-disable react/no-unescaped-entities */
import MovieCard from "../components/MovieCard";
import AssistantPanel from "../components/AssistantPanel";
import { useMovieContext } from "../contexts/MovieContext";
import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../services/api";
import "../css/Home.css";

export default function Home() {
  const { watchlist } = useMovieContext();
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    getPopularMovies().then(setMovies).catch(() => setError("Could not load movies right now.")).finally(() => setLoading(false));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try { setMovies(await searchMovies(query)); setError(""); }
    catch { setError("Search failed. Please try again."); }
    finally { setLoading(false); }
  };

  const surprise = () => {
    const options = watchlist.filter((movie) => movie.status !== "watched");
    setRecommendation(options.length ? options[Math.floor(Math.random() * options.length)] : null);
  };

  return <div className="home">
    <section className="hero"><div className="hero-copy"><p className="eyebrow">YOUR PERSONAL MOVIE DESK</p><h1>Stop scrolling.<br /><em>Start watching.</em></h1><p className="hero-subtitle">Discover something worth your time, save it for later, and build a watchlist you will actually use.</p><form onSubmit={submit} className="search-form"><input aria-label="Search movies" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title..." /><button type="submit">Search</button></form></div><div className="hero-note"><span className="note-pin">*</span><p>"A good movie is a conversation that stays with you."</p><small>- Daniyal</small></div></section>
    <section className="utility-bar"><div><span className="utility-number">{watchlist.length}</span><span>saved for later</span></div><div><span className="utility-number">{watchlist.filter((movie) => movie.status === "watched").length}</span><span>watched</span></div><button className="surprise-button" onClick={surprise}>* Pick my next movie</button></section>
    {recommendation && <section className="recommendation"><div><p className="eyebrow">TONIGHT'S SHORTLIST</p><h2>{recommendation.title}</h2><p>{recommendation.overview || "You saved this one for a reason. Give it a chance tonight."}</p></div><button onClick={() => setRecommendation(null)}>Got it</button></section>}
    <AssistantPanel candidates={movies} />
    <section className="discover-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>{query ? `Results for "${query}"` : "Popular right now"}</h2></div><span className="result-count">{movies.length} films</span></section>
    {error && <div className="error-message">{error}</div>}{loading ? <div className="loading">Finding your next favorite...</div> : movies.length ? <div className="movies-grid">{movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)}</div> : <div className="no-results">No movies found. Try a different search.</div>}
  </div>;
}



