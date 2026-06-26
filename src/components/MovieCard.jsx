import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Popover } from 'react-tiny-popover';

// Simple inline component for movie details
const MovieDetailInline = ({ movie }) => (
  <div className="MovieDetail-inline" style={{ padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
    <h3>{movie?.Title} ({movie?.Year})</h3>
    <p><strong>Genre:</strong> {movie?.Genre || 'N/A'}</p>
    <p><strong>Director:</strong> {movie?.Director || 'N/A'}</p>
    <p><strong>Plot:</strong> {movie?.Plot || 'N/A'}</p>
  </div>
);

export const MovieCard = ({ movie, onSelect, movieDetails }) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  return (
    <div className="MovieCardWrapper" style={{ margin: '1rem', textAlign: 'center' }}>
      <Popover
        isOpen={isPopoverOpen}
        positions={['bottom', 'right']}
        content={movieDetails ? <MovieDetailInline movie={movieDetails} /> : <div>Loading...</div>}
      >
        <button
          className="MovieCard"
          onClick={() => setIsPopoverOpen(!isPopoverOpen)}
          style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1rem',
            margin: '0.5rem',
            width: '180px',
            cursor: 'pointer',
            textAlign: 'center',
            background: 'none',
            appearance: 'none',
          }}
        >
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}
            alt={movie.Title}
            style={{ width: '100%', height: '270px', objectFit: 'cover', borderRadius: '6px' }}
          />
          <h4 style={{ margin: '0.5rem 0' }}>{movie.Title}</h4>
          <p>{movie.Year}</p>
        </button>
      </Popover>
    </div>
  );
};

// Define PropTypes for the component
MovieCard.propTypes = {
  movie: PropTypes.shape({
    imdbID: PropTypes.string.isRequired,
    Poster: PropTypes.string.isRequired,
    Title: PropTypes.string.isRequired,
    Year: PropTypes.string.isRequired,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
  movieDetails: PropTypes.object, // Validate movieDetails as an optional object
};

export default MovieCard; // If it's a default export