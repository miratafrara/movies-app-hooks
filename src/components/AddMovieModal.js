import { useState } from "react";

function AddMovieModal({ onClose, onAdd }) {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!movie.title) return;
    onAdd({ ...movie, rating: Number(movie.rating) });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Ajouter un film</h2>

        <input name="title" placeholder="Titre" onChange={handleChange} />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <input
          name="posterURL"
          placeholder="URL de l'affiche"
          onChange={handleChange}
        />
        <input
          name="rating"
          type="number"
          min="0"
          max="5"
          onChange={handleChange}
        />

        <div className="modal-actions">
          <button onClick={handleSubmit}>Ajouter</button>
          <button className="cancel" onClick={onClose}>Annuler</button>
        </div>
      </div>
    </div>
  );
}

export default AddMovieModal;
