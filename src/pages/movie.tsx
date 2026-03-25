import { useParams } from "react-router";
import useGetMovie from "../hooks/useGetMovie";
import "./movie.css";

const imageBaseUrl = "https://image.tmdb.org/t/p/original";

const Movie = () => {
  const { id } = useParams();
  const { movie, loading } = useGetMovie({
    url: `https://api.themoviedb.org/3/movie/${id}?language=es-ES`
  });

  if (loading || !movie) {
    return <p className="loading">Cargando...</p>;
  }

  return (
    <div className="movie">
      <div
        className="movie-hero"
        style={{
          backgroundImage: `url(${imageBaseUrl}${movie.backdrop_path})`
        }}
      >
        <div className="overlay">
          <div className="movie-content">
            <img
              className="poster"
              src={`${imageBaseUrl}${movie.poster_path}`}
            />

            <div className="info">
              <h1>{movie.title} ({new Date(movie.release_date).getFullYear()})</h1>

              <p className="genres">
                {movie.genres.map(g => g.name).join(" • ")}
              </p>

              <p className="rating">⭐ {movie.vote_average}</p>

              <p className="runtime">{movie.runtime} min</p>

              <div className="movie-details">
                <h2>Sinopsis</h2>
                <p>{movie.overview}</p>

                <div className="extra">
                  <p><strong>Idioma:</strong> {movie.original_language}</p>
                  <p><strong>Estado:</strong> {movie.status}</p>
                  <p><strong>Votos:</strong> {movie.vote_count}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movie;