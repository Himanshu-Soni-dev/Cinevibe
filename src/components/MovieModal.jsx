// src/components/MovieModal.jsx
import React from 'react';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const addToWatchlist = () => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    if (saved.find((m) => m.title === movie.title)) {
      alert("❗ Already in Watchlist");
      return;
    }

    saved.push(movie);
    localStorage.setItem("watchlist", JSON.stringify(saved));
    alert("✅ Added to Watchlist");
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-black/50 flex items-center justify-center z-[999]" onClick={onClose}>
      <div
        className="bg-white dark:bg-[#111] text-black dark:text-white w-[90%] max-w-3xl rounded-lg shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          className="w-full h-64 sm:h-96"
          src={`${movie.trailerUrl}?autoplay=1`}
          title={movie.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>

        <div className="p-5">
          <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>
          <p className="mb-2">
            <strong>Rating:</strong> <span className="text-yellow-500">⭐ {movie.rating}</span>
          </p>
          <p className="text-gray-700 dark:text-gray-300">{movie.description}</p>

          <div className="flex gap-4 mt-4">
            <button
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              onClick={onClose}
            >
              Close
            </button>
            <button
              className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded"
              onClick={addToWatchlist}
            >
              ➕ Add to Watchlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
