import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/home";
import Movie from "./pages/movie";
import Upcoming from "./pages/upcoming";
import MovieSearch from "./pages/moviesearch";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route index element={<Home />} />
          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="/moviesearch" element={<MovieSearch />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
