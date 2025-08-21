// src\components\Navbar.jsx

import React from 'react';

function Navbar({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white dark:bg-gray-900 text-black dark:text-white shadow-md">
      <h1 className="text-xl font-bold">🎬 CineVibe</h1>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-700 transition-all"
      >
        {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  );
}

export default Navbar;
