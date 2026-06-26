import axios from 'axios';

const API_KEY = 'e7651399'; 
const BASE_URL = 'https://www.omdbapi.com/';

// Search for movies by title
export const searchMovies = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { apikey: API_KEY, s: query },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    return { Response: 'False', Error: 'Unable to fetch movies' };
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { apikey: API_KEY, i: id, plot: 'full' },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return { Response: 'False', Error: 'Unable to fetch details' };
  }
};
