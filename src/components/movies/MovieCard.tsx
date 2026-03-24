import { Link } from "react-router";
import dayjs from "dayjs";
import type { Movie } from "../../types/movies";
import "../movies/movie-card.css";

const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

type Props = {
  movie: Movie;
}


const MovieCard = ({ movie }: Props) => {
  return (
    <Link to={"/movie/" + movie.id} className="movie-link">
      <div className="movie-card">
        <img src={imageBaseUrl + movie.poster_path} />
        <div className="movie-data">
          <h3>
            {movie.title}
          </h3>
          <p>
            {dayjs(movie.release_date).format("DD/MM/YYYY")}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard