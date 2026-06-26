// src/pages/Favorites.jsx
import React from 'react';
import PropTypes from 'prop-types';
import MovieList from '../components/MovieList';
import MovieDetail from '../components/MovieDetail';

const Favorites = ({ favorites, onSelectFavorite, selectedFavorite, onCloseFavoriteDetail }) => {
  return (
    <div>
      <h2>Your Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <MovieList movies={favorites} onSelect={onSelectFavorite} />
      )}
      {selectedFavorite && (
        <MovieDetail
          movie={selectedFavorite}
          onClose={onCloseFavoriteDetail}
        />
      )}
    </div>
  );
};
Favorites.propTypes = {
  favorites: PropTypes.array.isRequired,
  onSelectFavorite: PropTypes.func.isRequired,
  selectedFavorite: PropTypes.object,
  onCloseFavoriteDetail: PropTypes.func.isRequired,
};

export default Favorites;
