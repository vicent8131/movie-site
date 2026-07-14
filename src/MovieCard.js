import React from 'react';
function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <p>
        {movie.title} ({movie.year})
      </p>
      <a href={movie.downloadUrl} target="_blank">
        download
      </a>
    </div>
  );
}
export default MovieCard;
