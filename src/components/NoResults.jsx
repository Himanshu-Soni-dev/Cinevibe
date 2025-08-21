// src/components/NoResults.jsx

import React from 'react';

function NoResults({ message = "No movies found." }) {
  return (
    <div className="w-full text-center py-12 text-gray-400 text-lg animate-pulse">
      <p>{message}</p>
    </div>
  );
}

export default NoResults;
