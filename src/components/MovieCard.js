function MovieCard({ movie }) {
  return (
    <div className="card">
      <img src={movie.posterURL} alt={movie.title} />

      <div className="card-content">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        <p className="rating">⭐ {movie.rating}</p>
      </div>
    </div>
  );
}

export default MovieCard;
