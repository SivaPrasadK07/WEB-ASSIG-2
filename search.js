/* =====================================================
   search.js - Search page logic
   ===================================================== */

let currentPage = 1;
let currentQuery = '';
let totalPages = 1;
let currentGenreId = '';
let genres = [];

document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initSearch();
  loadGenreFilters();
});

// === INIT SEARCH ===
function initSearch() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const navSearch = document.getElementById('nav-search-input');

  // Read query from URL params if present
  const params = new URLSearchParams(window.location.search);
  const urlQuery = params.get('q');

  if (urlQuery) {
    if (searchInput) { searchInput.value = urlQuery; }
    currentQuery = urlQuery;
    runSearch(urlQuery, 1);
  } else {
    loadDefaultMovies();
  }

  // Search button click
  if (searchBtn) {
    searchBtn.addEventListener('click', function() {
      handleSearch();
    });
  }

  // Search input — trigger on Enter key
  if (searchInput) {
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        handleSearch();
      }
    });

    // Live search with debounce
    searchInput.addEventListener('input', debounce(function() {
      const val = searchInput.value.trim();
      if (val.length >= 3) {
        handleSearch();
      } else if (val.length === 0) {
        loadDefaultMovies();
      }
    }, 500));
  }

  // Navbar search redirect
  if (navSearch) {
    navSearch.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        const query = navSearch.value.trim();
        if (query.length > 0) {
          window.location.href = 'search.html?q=' + encodeURIComponent(query);
        }
      }
    });
  }
}

function handleSearch() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) { return; }

  const query = searchInput.value.trim();

  if (query.length === 0) {
    showToast('Please enter a search term.', 'error');
    loadDefaultMovies();
    return;
  }

  if (query.length < 2) {
    showToast('Search query too short. Enter at least 2 characters.', 'error');
    return;
  }

  currentQuery = query;
  currentPage = 1;
  currentGenreId = '';
  clearActiveChips();
  runSearch(query, 1);
}

// === RUN SEARCH ===
async function runSearch(query, page) {
  const grid = document.getElementById('results-grid');
  const info = document.getElementById('results-info');

  if (!grid) { return; }

  renderSkeletons(grid, 8);
  if (info) { info.textContent = 'Searching...'; }

  try {
    const data = await searchMovies(query, page);
    grid.innerHTML = '';

    if (!data.results || data.results.length === 0) {
      grid.innerHTML =
        '<div class="error-state">' +
          '<div class="error-icon">🔍</div>' +
          '<p>No results found for <strong>"' + query + '"</strong>. Try a different search term.</p>' +
        '</div>';
      if (info) { info.textContent = 'No results found.'; }
      hidePagination();
      return;
    }

    totalPages = data.total_pages > 500 ? 500 : data.total_pages; // TMDB caps at 500
    currentPage = page;

    data.results.forEach(function(movie) {
      grid.appendChild(createMovieCard(movie));
    });

    if (info) {
      info.innerHTML = 'Found <strong>' + data.total_results + '</strong> results for <strong>"' + query + '"</strong>';
    }

    renderPagination();
  } catch (error) {
    console.error('Search error:', error.message);
    grid.innerHTML =
      '<div class="error-state">' +
        '<div class="error-icon">⚠️</div>' +
        '<p>Something went wrong. Please try again.</p>' +
      '</div>';
    if (info) { info.textContent = ''; }
  }
}

// === LOAD DEFAULT (POPULAR) MOVIES ===
async function loadDefaultMovies(page) {
  page = page || 1;
  const grid = document.getElementById('results-grid');
  const info = document.getElementById('results-info');

  if (!grid) { return; }

  currentQuery = '';
  renderSkeletons(grid, 8);
  if (info) { info.textContent = 'Loading popular movies...'; }

  try {
    let data;
    if (currentGenreId) {
      data = await getByGenre(currentGenreId, page);
    } else {
      data = await getPopular(page);
    }

    grid.innerHTML = '';
    totalPages = data.total_pages > 500 ? 500 : data.total_pages;
    currentPage = page;

    if (!data.results || data.results.length === 0) {
      grid.innerHTML = '<div class="error-state"><p>No movies found.</p></div>';
      return;
    }

    data.results.forEach(function(movie) {
      grid.appendChild(createMovieCard(movie));
    });

    if (info) {
      info.innerHTML = currentGenreId ? 'Showing movies by genre' : 'Showing popular movies';
    }

    renderPagination();
  } catch (error) {
    console.error('Default movies error:', error.message);
    grid.innerHTML = '<div class="error-state"><div class="error-icon">⚠️</div><p>Failed to load movies.</p></div>';
  }
}

// === GENRE FILTERS ===
async function loadGenreFilters() {
  const chipsContainer = document.getElementById('genre-chips');
  if (!chipsContainer) { return; }

  try {
    const data = await getGenres();
    genres = data.genres || [];

    genres.forEach(function(genre) {
      const chip = document.createElement('button');
      chip.className = 'filter-chip';
      chip.textContent = genre.name;
      chip.setAttribute('data-genre-id', genre.id);

      chip.addEventListener('click', function() {
        clearActiveChips();
        chip.classList.add('active');
        currentGenreId = genre.id;
        currentQuery = '';
        const searchInput = document.getElementById('search-input');
        if (searchInput) { searchInput.value = ''; }
        loadDefaultMovies(1);
      });

      chipsContainer.appendChild(chip);
    });
  } catch (error) {
    console.error('Genre filter error:', error.message);
  }
}

function clearActiveChips() {
  const chips = document.querySelectorAll('.filter-chip');
  chips.forEach(function(c) { c.classList.remove('active'); });
  currentGenreId = '';
}

// === PAGINATION ===
function renderPagination() {
  const container = document.getElementById('pagination');
  if (!container) { return; }

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = '';

  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'page-btn';
  prevBtn.textContent = '‹';
  prevBtn.disabled = currentPage <= 1;
  prevBtn.addEventListener('click', function() {
    changePage(currentPage - 1);
  });
  container.appendChild(prevBtn);

  // Page number buttons — show up to 5 around current
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + 4);

  for (let p = startPage; p <= endPage; p++) {
    const pageBtn = document.createElement('button');
    pageBtn.className = 'page-btn' + (p === currentPage ? ' active' : '');
    pageBtn.textContent = p;

    // Capture page number in closure
    (function(pageNum) {
      pageBtn.addEventListener('click', function() {
        changePage(pageNum);
      });
    }(p));

    container.appendChild(pageBtn);
  }

  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'page-btn';
  nextBtn.textContent = '›';
  nextBtn.disabled = currentPage >= totalPages;
  nextBtn.addEventListener('click', function() {
    changePage(currentPage + 1);
  });
  container.appendChild(nextBtn);
}

function changePage(page) {
  if (page < 1 || page > totalPages) { return; }
  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (currentQuery) {
    runSearch(currentQuery, page);
  } else {
    loadDefaultMovies(page);
  }
}

function hidePagination() {
  const container = document.getElementById('pagination');
  if (container) { container.innerHTML = ''; }
}

// === MOVIE CARD ===
function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  const posterSrc = movie.poster_path ? posterUrl(movie.poster_path, IMG.poster_sm) : '';

  card.innerHTML =
    '<div class="card-poster">' +
      (posterSrc
        ? '<img src="' + posterSrc + '" alt="' + (movie.title || '') + ' poster" loading="lazy">'
        : '<div class="card-poster-placeholder"><span class="placeholder-icon">🎬</span><span>No Image</span></div>') +
      '<div class="card-overlay"><button class="card-view-btn">View Details</button></div>' +
      '<div class="card-rating">★ ' + formatRating(movie.vote_average) + '</div>' +
    '</div>' +
    '<div class="card-body">' +
      '<div class="card-title">' + (movie.title || 'Unknown') + '</div>' +
      '<div class="card-date">' + getYear(movie.release_date) + '</div>' +
    '</div>';

  card.addEventListener('click', function() {
    window.location.href = 'detail.html?id=' + movie.id;
  });

  return card;
}

// === SKELETON LOADER ===
function renderSkeletons(container, count) {
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'skeleton-card';
    s.innerHTML =
      '<div class="skeleton-poster skeleton"></div>' +
      '<div class="skeleton-body">' +
        '<div class="skeleton-line skeleton"></div>' +
        '<div class="skeleton-line short skeleton"></div>' +
      '</div>';
    container.appendChild(s);
  }
}

// === NAVBAR INIT ===
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('open');
    });
  }
}
