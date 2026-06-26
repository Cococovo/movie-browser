// src/components/MovieList.jsx
import React from 'react';
import PropTypes from 'prop-types';
import MovieCard from './MovieCard'; // Ensure the correct file path and default import

const MovieList = ({ movies, onSelect }) => {
  return (
    <div>
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} onSelect={onSelect} movieDetails={movie} />
      ))}
    </div>
  );
};

MovieList.propTypes = {
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      imdbID: PropTypes.string.isRequired,
      Title: PropTypes.string,
      Year: PropTypes.string,
      Poster: PropTypes.string,
    })
  ).isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default MovieList;
