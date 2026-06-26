import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Pages/Home';
import Favorites from './Pages/Favorites';
import { getMovieDetails } from './services/omdbApi';
import './App.css';

function App() {
  const [favorites, setFavorites] = useState([]);
  const [selectedFavorite, setSelectedFavorite] = useState(null);

  // Add a movie to favorites (avoid duplicates)
  const handleAddFavorite = (movie) => {
    if (!favorites.find(fav => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  // Show details for a favorite movie
  const handleSelectFavorite = async (imdbID) => {
    try {
      const response = await getMovieDetails(imdbID);
      if (response.Response === 'True') {
        setSelectedFavorite(response);
      } else {
        setSelectedFavorite(null);
      }
    } catch {
      setSelectedFavorite(null);
    }
  };

  const handleCloseFavoriteDetail = () => setSelectedFavorite(null);

  return (
    <Router>
      <div className="App-container" style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <nav style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>
        <Routes>
          <Route
            path="/"
            element={<Home onAddFavorite={handleAddFavorite} />}
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onSelectFavorite={handleSelectFavorite}
                selectedFavorite={selectedFavorite}
                onCloseFavoriteDetail={handleCloseFavoriteDetail}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
