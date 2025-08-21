// src\components\MovieCard.jsx

import React from 'react';

const MovieCard = ({ title, posterUrl, rating }) => {
  return (
    <div className="bg-white dark:bg-black rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 w-60 mx-auto mb-6 pt-4 overflow-hidden">
      <img
        src={posterUrl}
        alt={title}
        className="w-full h-80 object-cover rounded-t-xl"
      />
      <div className="p-3 text-center">
        <h3
          className="text-black dark:text-white font-semibold text-lg truncate w-full px-2"
          title={title}
        >
          {title}
        </h3>
        <p className="text-yellow-500 font-semibold mt-1 flex items-center justify-center gap-1">
          <span>⭐</span> {rating}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
