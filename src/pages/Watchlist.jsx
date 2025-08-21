// src/pages/Watchlist.jsx
import React, { useEffect, useState } from 'react';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('watchlist')) || [];
    setWatchlist(stored);
  }, []);

  const removeFromWatchlist = (title) => {
    const updated = watchlist.filter((movie) => movie.title !== title);
    localStorage.setItem('watchlist', JSON.stringify(updated));
    setWatchlist(updated);
    alert('❌ Removed from Watchlist');
  };

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white px-4 py-8 text-center transition-colors duration-300">
      <h1 className="text-2xl font-semibold mb-4">📺 My Watchlist</h1>

      {watchlist.length === 0 ? (
        <p>Your watchlist is empty.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-6">
          {watchlist.map((movie, index) => (
            <div
              key={index}
              className="bg-gray-100 dark:bg-zinc-900 text-black dark:text-white rounded-lg shadow hover:shadow-lg transform hover:scale-105 transition-all"
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-60 object-cover rounded-t-lg"
              />
              <div className="p-3">
                <h3 className="font-bold text-lg mb-1">{movie.title}</h3>
                <p className="text-yellow-500 font-semibold">⭐ {movie.rating}</p>
                <button
                  className="mt-3 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  onClick={() => removeFromWatchlist(movie.title)}
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
