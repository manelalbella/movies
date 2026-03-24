import { useEffect, useState } from "react";
import type { Movie } from "../types/movies";

const TOKEN = import.meta.env.VITE_THEMOVIEDB_TOKEN;

type Props = {
  url: string;
};

const useGetMovies = ({ url }: Props) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    })
      .then(res => res.json())
      .then(res => {
        setMovies(res.results);
      })
      .catch(err => {
        console.error(err);
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url]);

  return {
    movies,
    loading,
    error
  }
}

export default useGetMovies;