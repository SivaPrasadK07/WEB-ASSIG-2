/* =====================================================
   favourites.js - Favourites page logic
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  loadFavourites();
});

// === LOAD FAVOURITES ===
function loadFavourites() {
  const grid = document.getElementById('favourites-grid');
  const emptyState = document.getElementById('fav-empty');
  const countEl = document.getElementById('fav-count');
  const clearBtn = document.getElementById('clear-all-btn');

  const favs = getFavourites();

  if (countEl) {
    countEl.textContent = favs.length + (favs.length === 1 ? ' movie' : ' movies');
  }

  if (!grid) { return; }

  if (favs.length === 0) {
    grid.style.display = 'none';
    if (emptyState) { emptyState.style.display = 'block'; }
    if (clearBtn) { clearBtn.style.display = 'none'; }
    return;
  }

  grid.style.display = 'grid';
  if (emptyState) { emptyState.style.display = 'none'; }
  if (clearBtn) { clearBtn.style.display = 'inline-flex'; }

  grid.innerHTML = '';

  favs.forEach(function(movie) {
    grid.appendChild(createFavCard(movie));
  });

  // Clear all button
  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      if (confirm('Are you sure you want to remove all favourites?')) {
        saveFavourites([]);
        showToast('All favourites cleared', 'info');
        loadFavourites(); // Re-render
      }
    });
  }
}

// === FAVOURITE CARD ===
function createFavCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.setAttribute('data-movie-id', movie.id);

  const posterSrc = movie.poster_path ? posterUrl(movie.poster_path, IMG.poster_sm) : '';

  card.innerHTML =
    '<div class="card-poster">' +
      (posterSrc
        ? '<img src="' + posterSrc + '" alt="' + (movie.title || '') + '" loading="lazy">'
        : '<div class="card-poster-placeholder"><span class="placeholder-icon">🎬</span><span>No Image</span></div>') +
      '<div class="card-overlay">' +
        '<button class="card-view-btn">View Details</button>' +
      '</div>' +
      '<div class="card-rating">★ ' + formatRating(movie.vote_average) + '</div>' +
      '<button class="remove-fav-btn" title="Remove from favourites">✕</button>' +
    '</div>' +
    '<div class="card-body">' +
      '<div class="card-title">' + (movie.title || 'Unknown') + '</div>' +
      '<div class="card-date">' + getYear(movie.release_date) + '</div>' +
    '</div>';

  // Navigate to detail on card click (but not remove button)
  card.addEventListener('click', function(e) {
    if (!e.target.classList.contains('remove-fav-btn')) {
      window.location.href = 'detail.html?id=' + movie.id;
    }
  });

  // Remove from favourites
  const removeBtn = card.querySelector('.remove-fav-btn');
  if (removeBtn) {
    removeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleFavourite(movie); // This will remove since it's already a favourite
      showToast('💔 Removed: ' + movie.title, 'info');
      card.style.animation = 'fadeOutToast 0.3s ease forwards';
      setTimeout(function() {
        loadFavourites(); // Re-render the page
      }, 300);
    });
  }

  return card;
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
