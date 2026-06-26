// src/components/MovieDetail.jsx
import React from 'react';
import PropTypes from 'prop-types';

export const MovieDetailInline = ({ movie }) => (
  <div className="MovieDetail-inline">
    <h3>{movie.Title} ({movie.Year})</h3>
    <p><strong>Genre:</strong> {movie.Genre}</p>
    <p><strong>Director:</strong> {movie.Director}</p>
    <p><strong>Plot:</strong> {movie.Plot}</p>
  </div>
);

MovieDetailInline.propTypes = {
  movie: PropTypes.shape({
    Title: PropTypes.string.isRequired,
    Year: PropTypes.string.isRequired,
    Genre: PropTypes.string,
    Director: PropTypes.string,
    Plot: PropTypes.string,
  }).isRequired,
};

const MovieDetail = ({ movie, onClose, onAddFavorite }) => {
  if (!movie) return null;

  return (
    <div className="MovieDetail">
      <h2>{movie.Title} ({movie.Year})</h2>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Director:</strong> {movie.Director}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <button onClick={onClose}>Close</button>
      {onAddFavorite && <button onClick={() => onAddFavorite(movie)}>Add to Favorites</button>}
    </div>
  );
};

MovieDetail.propTypes = {
  movie: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  onAddFavorite: PropTypes.func,
};

export default MovieDetail;