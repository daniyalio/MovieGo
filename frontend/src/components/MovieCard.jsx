/* eslint-disable react/prop-types */
import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({ movie }) {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useMovieContext();
  const saved = isInWatchlist(movie.id);
  const toggle = (event) => { event.preventDefault(); saved ? removeFromWatchlist(movie.id) : addToWatchlist(movie); };
  return <article className="movie-card">
    <div className="movie-poster"><img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} /><div className="movie-overlay"><button aria-label={saved ? "Remove from watchlist" : "Add to watchlist"} className={`favorite-btn ${saved ? "active" : ""}`} onClick={toggle}>{saved ? "Saved" : "+"}</button></div></div>
    <div className="movie-info"><h3>{movie.title}</h3><div className="movie-meta"><p>{movie.release_date?.split("-")[0] || "-"}</p><span>Rating {movie.vote_average?.toFixed(1) || "-"}</span></div></div>
  </article>;
}
export default MovieCard;

