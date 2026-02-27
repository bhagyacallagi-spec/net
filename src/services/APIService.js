import axios from 'axios';
import { MockDataService } from './MockDataService';

const API_KEY = '4e9d3f1a'; // Provided by user - this should be replaced with a real TMDB API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY
  }
});

export const APIService = {
  // Fetch trending movies
  fetchTrending: async () => {
    try {
      const response = await tmdbApi.get('/trending/movie/week');
      return response.data.results;
    } catch (error) {
      console.error('Error fetching trending movies:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchTrending();
    }
  },

  // Fetch Netflix originals
  fetchNetflixOriginals: async () => {
    try {
      // We'll use a keyword search to simulate Netflix originals
      // In reality, TMDB doesn't have a "Netflix Originals" category
      // So we'll use a popular keyword to get relevant content
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_networks: 213, // Netflix network ID on TMDB
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching Netflix originals:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchNetflixOriginals();
    }
  },

  // Fetch top rated movies
  fetchTopRated: async () => {
    try {
      const response = await tmdbApi.get('/movie/top_rated');
      return response.data.results;
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchTopRated();
    }
  },

  // Fetch action movies
  fetchActionMovies: async () => {
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_genres: 28, // Action genre ID
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching action movies:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchActionMovies();
    }
  },

  // Fetch comedy movies
  fetchComedyMovies: async () => {
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_genres: 35, // Comedy genre ID
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching comedy movies:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchComedyMovies();
    }
  },

  // Fetch horror movies
  fetchHorrorMovies: async () => {
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_genres: 27, // Horror genre ID
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching horror movies:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchHorrorMovies();
    }
  },

  // Fetch romance movies
  fetchRomanceMovies: async () => {
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_genres: 10749, // Romance genre ID
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching romance movies:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchRomanceMovies();
    }
  },

  // Fetch documentaries
  fetchDocumentaries: async () => {
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_genres: 99, // Documentary genre ID
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching documentaries:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchDocumentaries();
    }
  },

  // Get movie details
  fetchMovieDetails: async (movieId) => {
    try {
      const response = await tmdbApi.get(`/movie/${movieId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      console.log('Using mock data instead');
      return await MockDataService.fetchMovieDetails(movieId);
    }
  },

  // Get image URL
  getImageUrl: (path) => {
    return path ? `${IMAGE_BASE_URL}${path}` : null;
  }
};