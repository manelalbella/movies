import { useEffect, useState } from "react";
import type { MovieDetails } from "../types/movies";

const TOKEN = import.meta.env.VITE_THEMOVIEDB_TOKEN;

type Props = {
  url: string;
};

const useGetMovie = ({ url }: Props) => {
  const [movie, setMovie] = useState<MovieDetails>();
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
        setMovie(res);
      })
      .catch(err => {
        console.error(err);
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return {
    movie,
    loading,
    error
  }
}

export default useGetMovie;