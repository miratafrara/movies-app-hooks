import MovieCard from "./MovieCard";

function MovieList({ movies, filterTitle, filterRating }) {
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
  );

  return (
    <div className="movies">
      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))
      ) : (
        <p>Aucun film trouvé</p>
      )}
    </div>
  );
}

export default MovieList;
