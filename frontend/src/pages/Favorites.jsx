import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";

export default function Favorites() {
  const { watchlist, updateMovie, removeFromWatchlist } = useMovieContext();
  const watched = watchlist.filter((movie) => movie.status === "watched").length;
  if (!watchlist.length) return <div className="favorites-empty"><p className="eyebrow">YOUR COLLECTION</p><h2>Your watchlist is empty</h2><p>Search for a film and save it here. Then track what you’ve watched and leave notes for your future self.</p></div>;
  return <div className="favorites"><div className="page-heading"><div><p className="eyebrow">YOUR COLLECTION</p><h1>My watchlist</h1><p className="muted">A small system for choosing what to watch next.</p></div><div className="collection-stat"><strong>{watched}/{watchlist.length}</strong><span>watched</span></div></div><div className="watchlist-grid">{watchlist.map((movie) => <article className="watchlist-row" key={movie.id}><img src={`https://image.tmdb.org/t/p/w185${movie.poster_path}`} alt="" /><div className="watchlist-content"><div><h3>{movie.title}</h3><p className="muted">{movie.release_date?.split("-")[0] || "Unknown year"} · ★ {movie.vote_average?.toFixed(1) || "—"}</p></div><textarea value={movie.note} onChange={(e) => updateMovie(movie.id, { note: e.target.value })} placeholder="Add a note for future you…" /><div className="row-actions"><select value={movie.status} onChange={(e) => updateMovie(movie.id, { status: e.target.value })}><option value="to-watch">To watch</option><option value="watched">Watched</option></select><select value={movie.rating} onChange={(e) => updateMovie(movie.id, { rating: Number(e.target.value) })}><option value="0">Your rating</option>{[1,2,3,4,5].map((rating) => <option key={rating} value={rating}>{`★`.repeat(rating)} {rating}/5</option>)}</select><button className="text-button" onClick={() => removeFromWatchlist(movie.id)}>Remove</button></div></div></article>)}</div></div>;
}

