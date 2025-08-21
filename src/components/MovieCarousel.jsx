// \src\components\MovieCarousel.jsx

import React, { useRef, useState } from 'react';
import MovieCard from './MovieCard';
import MovieModal from './MovieModal';
import './MovieCarousel.css';

const MovieCarousel = ({ title, movies }) => {
  const carouselRef = useRef();
  const [selectedMovie, setSelectedMovie] = useState(null);

  const scrollLeft = () => {
    carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div className="carousel-section">
      {/* 👇 Heading now respects theme */}
      <h2 className="text-black dark:text-white text-xl font-semibold mb-4 text-center transition-colors duration-300">
        {title}
      </h2>

      <div className="carousel-wrapper">
        <button className="scroll-btn left" onClick={scrollLeft}>❮</button>

        <div className="carousel-container" ref={carouselRef}>
          {movies.map((movie, index) => (
            <div
              key={index}
              className="movie-wrapper"
              onClick={() => setSelectedMovie(movie)}
            >
              <MovieCard
                title={movie.title}
                posterUrl={movie.posterUrl}
                rating={movie.rating}
              />
            </div>
          ))}
          <div className="carousel-end-space" />
        </div>

        <button className="scroll-btn right" onClick={scrollRight}>❯</button>
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
};

export default MovieCarousel;
