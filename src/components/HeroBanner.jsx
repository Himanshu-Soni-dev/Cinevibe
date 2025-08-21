// src/components/HeroBanner.jsx
import React, { useEffect, useState } from 'react';
import movies from '../data/movies.json';
import './HeroBanner.css';

const HeroBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowMore(false); // Hide More Info on rotate
      setCurrentIndex((prev) =>
        prev === movies.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const featured = movies[currentIndex];

  const handlePlayClick = () => {
    window.open(featured.trailerUrl, '_blank');
  };

  return (
    <div className="hero-banner fade-in">
      <img
        src={featured.posterUrl}
        alt={featured.title}
        className="hero-background"
      />

      <div className="hero-overlay">
        <h1 className="hero-title">{featured.title}</h1>

        <p className="hero-desc">
          {showMore
            ? `${featured.description} ⭐ Rating: ${featured.rating}/10`
            : `${featured.description.slice(0, 120)}...`}
        </p>

        <div className="hero-buttons">
          <button className="hero-btn play" onClick={handlePlayClick}>
            ▶ Play Trailer
          </button>
          <button
            className="hero-btn info"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? '▲ Less Info' : 'ℹ More Info'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
