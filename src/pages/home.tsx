import MovieGrid from "../components/movies/MovieGrid";
import useGetMovies from "../hooks/useGetMovies";
import "./home.css";

const Home = () => {
  const { movies, loading, error } = useGetMovies({ url: "https://api.themoviedb.org/3/movie/now_playing?language=es-ES&page=1" });

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <p>Ha ocurrido un error.</p>;
  }

  return (
    <div className="home">
      <h1 className="title">Películas en cartelera</h1>
      <MovieGrid
        movies={movies}
      />
    </div>
  )
}

export default Home