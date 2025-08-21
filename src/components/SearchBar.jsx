// src\components\SearchBar.jsx

import React from 'react';

const SearchBar = ({ searchTerm, onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search movies..."
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
      className="bg-white text-black dark:bg-black dark:text-white border border-gray-400 dark:border-gray-600 px-4 py-2 rounded w-full transition-colors duration-300"
    />
  );
};

export default SearchBar;
