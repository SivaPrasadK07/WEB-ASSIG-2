

  

// === API CONFIG ===
const API_KEY = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNDAzZjQyZjJkMjM1NDI0MjVhMGRhNGExNWQ3NTdiMyIsIm5iZiI6MTc3MDI0ODYzMC4zODgsInN1YiI6IjY5ODNkOWI2MDJjNzA2MTk5MjRmNjVlMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ._o4suUQZdUduOEV1QHBqNkX7TGqOfZK-tBE3rJvOfk0';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/';

// Image size constants
const IMG = {
  poster_sm: IMAGE_BASE + 'w342',
  poster_md: IMAGE_BASE + 'w500',
  poster_lg: IMAGE_BASE + 'w780',
  backdrop: IMAGE_BASE + 'w1280',
  face: IMAGE_BASE + 'w185'
};

// Default fetch options
const fetchOptions = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer ' + API_KEY
  }
};

// === CORE FETCH WRAPPER ===
// Uses async/await and try/catch for all API calls
async function apiGet(endpoint, params = {}) {
  try {
    const query = new URLSearchParams(params).toString();
    const url = BASE_URL + endpoint + (query ? '?' + query : '');
    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      throw new Error('API error: ' + response.status + ' ' + response.statusText);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API fetch failed:', error.message);
    throw error;
  }
}

// === API FUNCTIONS ===

// Fetch trending movies
async function getTrending(timeWindow = 'week') {
  return apiGet('/trending/movie/' + timeWindow);
}

// Fetch popular movies with optional page
async function getPopular(page = 1) {
  return apiGet('/movie/popular', { page });
}

// Fetch top rated movies
async function getTopRated(page = 1) {
  return apiGet('/movie/top_rated', { page });
}

// Fetch now playing movies
async function getNowPlaying(page = 1) {
  return apiGet('/movie/now_playing', { page });
}

// Fetch upcoming movies
async function getUpcoming(page = 1) {
  return apiGet('/movie/upcoming', { page });
}

// Fetch movie detail by ID
async function getMovieDetail(id) {
  return apiGet('/movie/' + id, { append_to_response: 'credits,videos,similar' });
}

// Search movies by query string
async function searchMovies(query, page = 1) {
  if (!query || query.trim() === '') {
    throw new Error('Search query cannot be empty');
  }
  return apiGet('/search/movie', { query: query.trim(), page });
}

// Fetch movies by genre
async function getByGenre(genreId, page = 1) {
  return apiGet('/discover/movie', { with_genres: genreId, sort_by: 'popularity.desc', page });
}

// Fetch genre list
async function getGenres() {
  return apiGet('/genre/movie/list');
}

// === FAVOURITES (localStorage) ===

function getFavourites() {
  try {
    const stored = localStorage.getItem('cinemascope_favourites');
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('Failed to read favourites:', e.message);
    return [];
  }
}

function saveFavourites(favs) {
  try {
    localStorage.setItem('cinemascope_favourites', JSON.stringify(favs));
  } catch (e) {
    console.error('Failed to save favourites:', e.message);
  }
}

function toggleFavourite(movie) {
  const favs = getFavourites();
  const index = favs.findIndex(function(f) { return f.id === movie.id; });

  if (index >= 0) {
    favs.splice(index, 1);
    saveFavourites(favs);
    return false; // removed
  }

  favs.push({
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date
  });
  saveFavourites(favs);
  return true; // added
}

function isFavourite(movieId) {
  const favs = getFavourites();
  return favs.some(function(f) { return f.id === movieId; });
}

// === UTILITY FUNCTIONS ===

// Format a rating to 1 decimal place
function formatRating(rating) {
  if (!rating || isNaN(rating)) { return 'N/A'; }
  return parseFloat(rating).toFixed(1);
}

// Format date to readable string
function formatDate(dateStr) {
  if (!dateStr) { return 'Unknown'; }
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}

// Get year from date string
function getYear(dateStr) {
  if (!dateStr) { return ''; }
  return dateStr.substring(0, 4);
}

// Format runtime in hours and minutes
function formatRuntime(mins) {
  if (!mins) { return ''; }
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return (h > 0 ? h + 'h ' : '') + (m > 0 ? m + 'm' : '');
}

// Build safe poster URL
function posterUrl(path, size) {
  if (!path) { return ''; }
  size = size || IMG.poster_md;
  return size + path;
}

// Show a toast notification
function showToast(message, type) {
  type = type || 'info';
  const container = document.getElementById('toast-container');
  if (!container) { return; }

  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(function() {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 3000);
}

// Debounce helper for search input
function debounce(fn, delay) {
  let timer;
  return function() {
    const args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function() {
      fn.apply(this, args);
    }, delay);
  };
}
