// src/pages/Home.jsx
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import MovieDetail from '../components/MovieDetail';
import { searchMovies, getMovieDetails } from '../services/omdbApi';

const Home = ({ onAddFavorite }) => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle movie search
  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const response = await searchMovies(query);
      console.log('OMDB search result:', response);

      if (response.Response === 'True') {
        setMovies(response.Search);
      } else {
        setMovies([]);
        setError(response.Error || 'No movies found.');
      }
    } catch (err) {
      console.error('Error searching movies:', err);
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle selecting a movie
  const handleSelectMovie = async (imdbID) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getMovieDetails(imdbID);
      console.log('Movie details:', response);

      if (response.Response === 'True') {
        setSelectedMovie(response);
      } else {
        setError(response.Error || 'Failed to load movie details.');
        setSelectedMovie(null);
      }
    } catch (err) {
      console.error('Error fetching movie details:', err);
      setError('Failed to fetch movie details. Please try again.');
      setSelectedMovie(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseMovieDetail = () => {
    setSelectedMovie(null);
  };

  return (
    <div>
      <h1>Movie Search 🎬</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <MovieList movies={movies} onSelect={handleSelectMovie} />
      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={handleCloseMovieDetail}
          onAddFavorite={onAddFavorite}
        />
      )}
    </div>
  );
};

Home.propTypes = {
  onAddFavorite: PropTypes.func.isRequired,
};

export default Home;