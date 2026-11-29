/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);

export function MovieProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);
  useEffect(() => {
    const saved = localStorage.getItem("moviego-watchlist") || localStorage.getItem("favorites");
    if (saved) {
      try { setWatchlist(JSON.parse(saved).map((movie) => ({ ...movie, status: movie.status || "to-watch", rating: movie.rating || 0, note: movie.note || "" }))); }
      catch { localStorage.removeItem("moviego-watchlist"); }
    }
  }, []);
  useEffect(() => localStorage.setItem("moviego-watchlist", JSON.stringify(watchlist)), [watchlist]);
  const addToWatchlist = (movie) => setWatchlist((items) => items.some((item) => item.id === movie.id) ? items : [...items, { ...movie, status: "to-watch", rating: 0, note: "" }]);
  const removeFromWatchlist = (id) => setWatchlist((items) => items.filter((movie) => movie.id !== id));
  const updateMovie = (id, changes) => setWatchlist((items) => items.map((movie) => movie.id === id ? { ...movie, ...changes } : movie));
  const isInWatchlist = (id) => watchlist.some((movie) => movie.id === id);
  return <MovieContext.Provider value={{ watchlist, favorites: watchlist, addToWatchlist, removeFromWatchlist, updateMovie, isInWatchlist, isFavorite: isInWatchlist, addToFavorites: addToWatchlist, removeFromFavorites: removeFromWatchlist }}>{children}</MovieContext.Provider>;
}



