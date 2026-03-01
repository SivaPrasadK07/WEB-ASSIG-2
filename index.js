/* =====================================================
   index.js - Homepage logic
   ===================================================== */

// Wait for DOM to load before running any code
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  loadHero();
  loadTrendingSection();
  loadTopRatedSection();
  loadNowPlayingSection();
});

// === HERO SECTION ===
async function loadHero() {
  const heroSection = document.getElementById('hero-section');
  if (!heroSection) { return; }

  try {
    const data = await getTrending('week');

    if (!data.results || data.results.length === 0) {
      throw new Error('No trending movies found');
    }

    // Pick a random movie from top 5 trending
    const picks = data.results.slice(0, 5);
    const movie = picks[Math.floor(Math.random() * picks.length)];

    renderHero(movie);
  } catch (error) {
    console.error('Hero load failed:', error.message);
    heroSection.innerHTML = '';
  }
}

function renderHero(movie) {
  const heroSection = document.getElementById('hero-section');
  const backdropEl = document.getElementById('hero-backdrop');
  const titleEl = document.getElementById('hero-title');
  const overviewEl = document.getElementById('hero-overview');
  const ratingEl = document.getElementById('hero-rating');
  const yearEl = document.getElementById('hero-year');
  const detailBtn = document.getElementById('hero-detail-btn');
  const favBtn = document.getElementById('hero-fav-btn');

  if (!heroSection) { return; }

  // Set backdrop image
  if (backdropEl && movie.backdrop_path) {
    backdropEl.src = IMG.backdrop + movie.backdrop_path;
    backdropEl.alt = movie.title + ' backdrop';
  }

  if (titleEl) { titleEl.textContent = movie.title || 'Unknown Title'; }
  if (overviewEl) { overviewEl.textContent = movie.overview || ''; }
  if (ratingEl) { ratingEl.textContent = '★ ' + formatRating(movie.vote_average); }
  if (yearEl) { yearEl.textContent = getYear(movie.release_date); }

  if (detailBtn) {
    detailBtn.href = 'detail.html?id=' + movie.id;
  }

  if (favBtn) {
    updateFavBtn(favBtn, movie.id);
    favBtn.addEventListener('click', function() {
      const added = toggleFavourite(movie);
      showToast(added ? '❤️ Added to favourites' : '💔 Removed from favourites', added ? 'success' : 'info');
      updateFavBtn(favBtn, movie.id);
    });
  }
}

function updateFavBtn(btn, movieId) {
  const fav = isFavourite(movieId);
  btn.textContent = fav ? '❤️ Favourited' : '♡ Favourite';
}

// === TRENDING SECTION ===
async function loadTrendingSection() {
  const grid = document.getElementById('trending-grid');
  if (!grid) { return; }

  renderSkeletons(grid, 6);

  try {
    const data = await getTrending('week');
    grid.innerHTML = '';

    if (!data.results || data.results.length === 0) {
      grid.innerHTML = '<p class="error-state">No trending movies found.</p>';
      return;
    }

    data.results.slice(0, 6).forEach(function(movie) {
      grid.appendChild(createMovieCard(movie));
    });
  } catch (error) {
    console.error('Trending section error:', error.message);
    grid.innerHTML = '<div class="error-state"><div class="error-icon">⚠️</div><p>Failed to load trending movies.</p></div>';
  }
}

// === TOP RATED SECTION ===
async function loadTopRatedSection() {
  const grid = document.getElementById('toprated-grid');
  if (!grid) { return; }

  renderSkeletons(grid, 6);

  try {
    const data = await getTopRated();
    grid.innerHTML = '';

    if (!data.results || data.results.length === 0) {
      grid.innerHTML = '<p class="error-state">No top rated movies found.</p>';
      return;
    }

    data.results.slice(0, 6).forEach(function(movie) {
      grid.appendChild(createMovieCard(movie));
    });
  } catch (error) {
    console.error('Top rated section error:', error.message);
    grid.innerHTML = '<div class="error-state"><div class="error-icon">⚠️</div><p>Failed to load top rated movies.</p></div>';
  }
}

// === NOW PLAYING SECTION ===
async function loadNowPlayingSection() {
  const grid = document.getElementById('nowplaying-grid');
  if (!grid) { return; }

  renderSkeletons(grid, 6);

  try {
    const data = await getNowPlaying();
    grid.innerHTML = '';

    if (!data.results || data.results.length === 0) {
      grid.innerHTML = '<p class="error-state">No movies in theatres right now.</p>';
      return;
    }

    data.results.slice(0, 6).forEach(function(movie) {
      grid.appendChild(createMovieCard(movie));
    });
  } catch (error) {
    console.error('Now playing section error:', error.message);
    grid.innerHTML = '<div class="error-state"><div class="error-icon">⚠️</div><p>Failed to load now playing movies.</p></div>';
  }
}

// === SHARED CARD BUILDER ===
// Creates a movie card DOM element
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

  // Navigate to detail page on card click
  card.addEventListener('click', function() {
    window.location.href = 'detail.html?id=' + movie.id;
  });

  return card;
}

// === SKELETON LOADER ===
function renderSkeletons(container, count) {
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const skeletonEl = document.createElement('div');
    skeletonEl.className = 'skeleton-card';
    skeletonEl.innerHTML =
      '<div class="skeleton-poster skeleton"></div>' +
      '<div class="skeleton-body">' +
        '<div class="skeleton-line skeleton"></div>' +
        '<div class="skeleton-line short skeleton"></div>' +
      '</div>';
    container.appendChild(skeletonEl);
  }
}

// === NAVBAR INIT ===
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navSearch = document.getElementById('nav-search-input');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('open');
    });
  }

  // Quick search in navbar — redirect to search page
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
