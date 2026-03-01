/* =====================================================
   detail.js - Movie detail page logic
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  loadMovieDetail();
});

// === LOAD MOVIE DETAIL ===
async function loadMovieDetail() {
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get('id');

  if (!movieId || isNaN(movieId)) {
    showDetailError('Invalid movie ID. Please go back and try again.');
    return;
  }

  showDetailLoading();

  try {
    const movie = await getMovieDetail(movieId);
    renderDetail(movie);
  } catch (error) {
    console.error('Detail load error:', error.message);
    showDetailError('Failed to load movie details. Please try again.');
  }
}

// === RENDER DETAIL ===
function renderDetail(movie) {
  const container = document.getElementById('detail-container');
  if (!container) { return; }

  // Update page title
  document.title = (movie.title || 'Movie') + ' — CinemaScope';

  // Build genres HTML
  const genresHtml = (movie.genres || []).map(function(g) {
    return '<span class="detail-genre-tag">' + g.name + '</span>';
  }).join('');

  // Build cast HTML (top 8)
  const cast = (movie.credits && movie.credits.cast) ? movie.credits.cast.slice(0, 8) : [];
  const castHtml = cast.length > 0
    ? cast.map(function(person) {
        const avatarUrl = person.profile_path ? IMG.face + person.profile_path : '';
        return '<div class="cast-card">' +
          '<div class="cast-avatar">' +
            (avatarUrl
              ? '<img src="' + avatarUrl + '" alt="' + person.name + '" loading="lazy">'
              : '<div class="cast-avatar-placeholder">👤</div>') +
          '</div>' +
          '<div class="cast-name">' + person.name + '</div>' +
          '<div class="cast-character">' + (person.character || '') + '</div>' +
        '</div>';
      }).join('')
    : '<p class="cast-empty">No cast information available.</p>';

  // Build similar movies HTML (top 6)
  const similar = (movie.similar && movie.similar.results) ? movie.similar.results.slice(0, 6) : [];
  const similarHtml = similar.length > 0
    ? '<div class="movies-grid" id="similar-grid"></div>'
    : '';

  // Poster and backdrop
  const posterSrc = movie.poster_path ? posterUrl(movie.poster_path, IMG.poster_md) : '';
  const backdropSrc = movie.backdrop_path ? IMG.backdrop + movie.backdrop_path : '';

  // Build full detail HTML
  container.innerHTML =
    '<div class="detail-backdrop-wrapper">' +
      (backdropSrc
        ? '<img class="detail-backdrop" src="' + backdropSrc + '" alt="' + (movie.title || '') + ' backdrop">'
        : '<div class="detail-backdrop" style="background:var(--bg-secondary)"></div>') +
      '<div class="detail-backdrop-overlay"></div>' +
    '</div>' +
    '<div class="detail-content">' +
      '<button class="back-btn" id="back-btn">← Back</button>' +
      '<div class="detail-layout">' +
        '<div class="detail-poster">' +
          (posterSrc
            ? '<img src="' + posterSrc + '" alt="' + (movie.title || '') + ' poster">'
            : '<div style="height:360px;background:var(--bg-secondary);display:flex;align-items:center;justify-content:center;font-size:4rem;">🎬</div>') +
        '</div>' +
        '<div class="detail-info">' +
          '<h1 class="detail-title">' + (movie.title || 'Unknown Title') + '</h1>' +
          (movie.tagline ? '<p class="detail-tagline">"' + movie.tagline + '"</p>' : '') +
          '<div class="detail-meta-row">' +
            '<div class="detail-rating">★ ' + formatRating(movie.vote_average) + '</div>' +
            (movie.release_date ? '<span class="detail-meta-item">📅 ' + formatDate(movie.release_date) + '</span>' : '') +
            (movie.runtime ? '<span class="detail-meta-item">⏱ ' + formatRuntime(movie.runtime) + '</span>' : '') +
            (movie.vote_count ? '<span class="detail-meta-item">🗳 ' + movie.vote_count.toLocaleString() + ' votes</span>' : '') +
          '</div>' +
          '<div class="detail-genres">' + genresHtml + '</div>' +
          (movie.overview ? '<p class="detail-overview">' + movie.overview + '</p>' : '') +
          '<div class="detail-actions">' +
            '<button class="btn btn-primary" id="fav-btn">♡ Add to Favourites</button>' +
            '<a class="btn btn-secondary" href="search.html">🔍 Browse More</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="detail-section">' +
        '<h2 class="detail-section-title">Cast</h2>' +
        '<div class="cast-grid">' + castHtml + '</div>' +
      '</div>' +
      (similar.length > 0
        ? '<div class="detail-section">' +
            '<h2 class="detail-section-title">Similar Movies</h2>' +
            similarHtml +
          '</div>'
        : '') +
    '</div>';

  // Back button
  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', function() {
      if (document.referrer) {
        history.back();
      } else {
        window.location.href = 'index.html';
      }
    });
  }

  // Favourite button
  const favBtn = document.getElementById('fav-btn');
  if (favBtn) {
    updateDetailFavBtn(favBtn, movie.id);
    favBtn.addEventListener('click', function() {
      const added = toggleFavourite(movie);
      showToast(added ? '❤️ Added to favourites!' : '💔 Removed from favourites', added ? 'success' : 'info');
      updateDetailFavBtn(favBtn, movie.id);
    });
  }

  // Render similar movies grid
  if (similar.length > 0) {
    const similarGrid = document.getElementById('similar-grid');
    if (similarGrid) {
      similar.forEach(function(m) {
        similarGrid.appendChild(createSimilarCard(m));
      });
    }
  }
}

function updateDetailFavBtn(btn, movieId) {
  const fav = isFavourite(movieId);
  btn.textContent = fav ? '❤️ Favourited' : '♡ Add to Favourites';
}

function createSimilarCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  const posterSrc = movie.poster_path ? posterUrl(movie.poster_path, IMG.poster_sm) : '';

  card.innerHTML =
    '<div class="card-poster">' +
      (posterSrc
        ? '<img src="' + posterSrc + '" alt="' + (movie.title || '') + '" loading="lazy">'
        : '<div class="card-poster-placeholder"><span class="placeholder-icon">🎬</span></div>') +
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

// === LOADING STATE ===
function showDetailLoading() {
  const container = document.getElementById('detail-container');
  if (!container) { return; }

  container.innerHTML =
    '<div class="loading-spinner">' +
      '<div class="spinner"></div>' +
      '<p>Loading movie details...</p>' +
    '</div>';
}

// === ERROR STATE ===
function showDetailError(message) {
  const container = document.getElementById('detail-container');
  if (!container) { return; }

  container.innerHTML =
    '<div class="error-state">' +
      '<div class="error-icon">⚠️</div>' +
      '<h3>Something went wrong</h3>' +
      '<p>' + message + '</p>' +
      '<a class="btn btn-primary" href="index.html" style="margin-top:1.5rem;display:inline-flex;">← Back to Home</a>' +
    '</div>';
}

// === NAVBAR ===
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navSearch = document.getElementById('nav-search-input');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      navMenu.classList.toggle('open');
    });
  }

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
