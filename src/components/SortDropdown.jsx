// src/components/SortDropdown.jsx
import React from 'react';

const SortDropdown = ({ sortOption, onChange }) => {
  return (
    <select
      className="bg-white text-black dark:bg-gray-800 dark:text-white border border-gray-600 rounded px-3 py-2 w-52"
      value={sortOption}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Sort By</option>
      <option value="ratingHigh">Rating (High to Low)</option>
      <option value="ratingLow">Rating (Low to High)</option>
      <option value="dateNew">Release Date (Newest First)</option>
      <option value="dateOld">Release Date (Oldest First)</option>
    </select>
  );
};

export default SortDropdown;
