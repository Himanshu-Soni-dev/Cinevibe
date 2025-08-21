// src\components\CategoryTabs.jsx

import React from 'react';

const categories = ['All', 'Action', 'Sci-Fi', 'Drama', 'Comedy', 'Romance'];

const CategoryTabs = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex gap-4 justify-center my-4 flex-wrap">
      {categories.map((category) => (
        <button
          key={category}
          className={`px-4 py-2 rounded-full border ${
            selectedCategory === category
              ? 'bg-blue-600 text-white'
              : 'bg-white text-black'
          } transition duration-300 hover:scale-105`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
