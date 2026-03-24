import MovieCard from "./MovieCard";
import type { Movie } from "../../types/movies";
import "./movie-grid.css";

type Props = {
  movies: Movie[];
}

const MovieGrid = ({ movies }: Props) => {
  return (
    <div className="movies-container">
      {movies.map(movie => (
        <MovieCard
          movie={movie}
          key={movie.id}
        />
      ))}
    </div>
  )
}

export default MovieGrid;