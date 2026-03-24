import { useEffect, useState } from "react";
import useGetMovies from "../hooks/useGetMovies";
import MovieGrid from "../components/movies/MovieGrid";
import "./movie-search.css";

const MovieSearch = () => {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const { movies, loading, error } = useGetMovies({
    url: `https://api.themoviedb.org/3/search/movie?query=${debouncedSearch}&include_adult=false&language=es-ES&page=1`
  });

  useEffect(() => {
    const delayInputTimeoutId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);
    return () => clearTimeout(delayInputTimeoutId);
  }, [search, 1000]);

  console.log(movies);

  if (error) {
    return <p>Ha ocurrido un error.</p>;
  }

  return (
    <div className="search">
      <h2>Buscar Películas</h2>
      <input
        type="search"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
      {loading && (<p>Cargando...</p>)}
      <MovieGrid
        movies={movies}
      />
    </div>
  )
}

export default MovieSearch;