import MovieGrid from "../components/movies/MovieGrid";
import useGetMovies from "../hooks/useGetMovies";
import "./home.css";

const Upcoming = () => {
  const { movies, loading, error } = useGetMovies({ url: "https://api.themoviedb.org/3/movie/upcoming?language=es-ES&page=1" });

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <p>Ha ocurrido un error.</p>;
  }

  return (
    <div className="home">
      <h1 className="title">Próximamente en cartelera</h1>
      <MovieGrid
        movies={movies}
      />
    </div>
  )
}

export default Upcoming;