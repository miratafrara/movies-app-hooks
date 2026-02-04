import { useState, useEffect } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovieModal from "./components/AddMovieModal";
import moviesData from "./data/movies.json";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  // ✅ Chargement INITIAL fiable
  useEffect(() => {
    const storedMovies = localStorage.getItem("movies");

    if (storedMovies) {
      const parsedMovies = JSON.parse(storedMovies);

      // 👉 si localStorage est vide → on prend le JSON
      if (parsedMovies.length > 0) {
        setMovies(parsedMovies);
      } else {
        setMovies(moviesData);
        localStorage.setItem("movies", JSON.stringify(moviesData));
      }
    } else {
      setMovies(moviesData);
      localStorage.setItem("movies", JSON.stringify(moviesData));
    }
  }, []);

  // ✅ Sauvegarde automatique
  useEffect(() => {
    if (movies.length > 0) {
      localStorage.setItem("movies", JSON.stringify(movies));
    }
  }, [movies]);

  const addMovie = (movie) => {
    setMovies((prev) => [...prev, movie]);
  };

  return (
    <div className="app">
      <h1>🎬 Movies App</h1>

      <Filter
        setFilterTitle={setFilterTitle}
        setFilterRating={setFilterRating}
      />

      <button className="add-btn" onClick={() => setShowModal(true)}>
        ➕ Ajouter un film
      </button>

      <MovieList
        movies={movies}
        filterTitle={filterTitle}
        filterRating={filterRating}
      />

      {showModal && (
        <AddMovieModal
          onClose={() => setShowModal(false)}
          onAdd={addMovie}
        />
      )}
    </div>
  );
}

export default App;
