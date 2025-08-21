// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import moviesData from '../data/movies.json';
import MovieCarousel from '../components/MovieCarousel';
import CategoryTabs from '../components/CategoryTabs';
import SearchBar from '../components/SearchBar';
import SortDropdown from '../components/SortDropdown';
import NoResults from '../components/NoResults';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('');

  useEffect(() => {
    const featured = moviesData.find((movie) => movie.isFeatured) || moviesData[0];
    setFeaturedMovie(featured);
  }, []);

  const isFilterActive =
    selectedCategory !== 'All' || searchTerm.trim().length > 0 || sortOption !== '';

  const filteredMovies = moviesData.filter((movie) => {
    const matchCategory =
      selectedCategory === 'All' || movie.genre.includes(selectedCategory);
    const matchSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const sortMovies = (movies) => {
    return [...movies].sort((a, b) => {
      if (sortOption === 'ratingHigh') return b.rating - a.rating;
      if (sortOption === 'ratingLow') return a.rating - b.rating;
      if (sortOption === 'dateNew') return new Date(b.releaseDate) - new Date(a.releaseDate);
      if (sortOption === 'dateOld') return new Date(a.releaseDate) - new Date(b.releaseDate);
      return 0;
    });
  };

  const finalMovies = sortMovies(filteredMovies);

  return (
    <div>
      <HeroBanner movie={featuredMovie} />

      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4">
          <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
          <SortDropdown sortOption={sortOption} onChange={setSortOption} />
        </div>

        <CategoryTabs
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="text-center mt-4 mb-6">
          <Link
            to="/watchlist"
            className="bg-pink-600 hover:bg-pink-800 px-5 py-2 rounded text-white"
          >
            📺 Go to Watchlist
          </Link>
        </div>
      </div>

      {isFilterActive ? (
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-pink-400 font-semibold text-lg mb-4 mt-6">
            🎯 Filtered Results
          </h2>
          {finalMovies.length === 0 ? (
            <NoResults message="No movies match your search/filter." />
          ) : (
            <MovieCarousel title="" movies={finalMovies} />
          )}
        </div>
      ) : (
        <>
          <MovieCarousel title="🔥 Featured Movies" movies={moviesData} />
          <MovieCarousel
            title="🚀 Sci-Fi & Action Legends"
            movies={moviesData.filter((movie) =>
              ["Avengers: Endgame", "The Dark Knight", "Inception", "Interstellar", "Joker", "The Matrix", "Spider-Man: No Way Home", "Dune"].includes(movie.title)
            )}
          />
          <MovieCarousel
            title="⭐ Top Rated"
            movies={moviesData.filter((movie) => movie.rating >= 7)}
          />
        </>
      )}
    </div>
  );
};

export default Home;
