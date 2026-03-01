<<<<<<< HEAD
# 🎬 CinemaScope — Movie Browser

A responsive, interactive movie discovery web application built with vanilla HTML, CSS, and JavaScript using the [TMDB (The Movie Database) API](https://www.themoviedb.org/).

![CinemaScope Preview](documentation/preview.png)

---

## 📋 Project Overview

CinemaScope allows users to explore trending, top-rated, and now-playing movies. Users can search for films by title, filter by genre, view detailed movie information including cast and similar films, and save their favourite movies locally.

**Motivation:** Built to demonstrate front-end development skills including API integration, DOM manipulation, responsive design, and accessibility.

---

## 👤 User Stories

**As a first-time visitor:**
- I want to see trending and popular movies on the homepage so I can discover new films.
- I want to search for a specific movie by title so I can find what I'm looking for quickly.
- I want to see a movie's rating, overview, and cast so I can decide if I want to watch it.

**As a returning user:**
- I want to save favourite movies so I can keep a personal watchlist.
- I want to browse movies by genre so I can find films I enjoy.
- I want the site to work on my phone so I can browse on the go.

---

## 🛠 Tools Used

**Languages:**
- HTML5
- CSS3
- JavaScript (ES6+)

**API:**
- [TMDB API](https://www.themoviedb.org/documentation/api) — movie data, posters, cast

**Fonts:**
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — headings
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) — body text

**Other:**
- Git & GitHub — version control
- GitHub Pages — deployment
- Chrome DevTools / Lighthouse — testing and accessibility

---

## 🎨 Design

### Colour Palette
| Variable | Value | Use |
|---|---|---|
| `--bg-primary` | `#0a0a0f` | Main background |
| `--bg-secondary` | `#111118` | Cards, sections |
| `--accent-gold` | `#f5c518` | Primary highlights, ratings |
| `--accent-red` | `#e50914` | Error, remove actions |
| `--accent-blue` | `#3a86ff` | Genre tags |
| `--text-primary` | `#f0f0f0` | Main text |
| `--text-secondary` | `#9999aa` | Subtitles, labels |

### Typography
- **Headings:** Playfair Display (serif) — cinematic, editorial character
- **Body:** DM Sans — clean and highly readable at small sizes

---

## 📁 Folder Structure

```
movie-browser/
├── index.html          # Homepage
├── search.html         # Browse/Search page
├── detail.html         # Movie detail page
├── favourites.html     # Saved favourites page
├── assets/
│   ├── css/
│   │   └── style.css   # All styles
│   └── js/
│       ├── api.js       # TMDB API functions + shared utilities
│       ├── index.js     # Homepage logic
│       ├── search.js    # Search & browse logic
│       ├── detail.js    # Movie detail page logic
│       └── favourites.js # Favourites page logic
└── documentation/
    └── testing.md
```

---

## ✨ Features

### Homepage (`index.html`)
- Dynamic hero section showcasing a random trending movie with backdrop image
- Trending, Top Rated, and Now Playing movie sections
- Skeleton loading cards while data fetches
- Click any card to navigate to detail page

### Browse / Search (`search.html`)
- Full-text movie title search with debounced live search
- Genre filter chips loaded from TMDB API
- Pagination for browsing large result sets
- Empty / error states handled gracefully
- URL parameter support (`?q=batman`) for shared searches

### Movie Detail (`detail.html`)
- Full movie info: title, tagline, rating, runtime, release date, genres, overview
- Backdrop hero image
- Cast grid with actor photos and characters
- Similar movies grid
- Add/remove from favourites button

### Favourites (`favourites.html`)
- Persisted to `localStorage` — survives page refresh
- Remove individual movies or clear all
- Empty state with prompt to browse

### Global Features
- Fully responsive on mobile, tablet, and desktop
- Accessible: ARIA labels, keyboard navigation, screen-reader friendly
- Toast notifications for user feedback
- Hamburger menu on mobile

---

## 🔧 Project Development

**Phase 1:** Planned page structure and API integration. Set up folder structure.

**Phase 2:** Built `api.js` with all TMDB fetch functions using `async/await` and `try/catch` error handling.

**Phase 3:** Built homepage with hero section, trending, top-rated, and now-playing grids.

**Phase 4:** Built search page with live search, genre filters, and pagination.

**Phase 5:** Built detail page with full movie info, cast, and similar movies.

**Phase 6:** Built favourites system with localStorage persistence.

**Phase 7:** Styling, responsiveness, accessibility review, and testing.

**Challenges:**
- Handling API errors gracefully without breaking the UI — solved with `try/catch` blocks and fallback states.
- Building pagination that works with both search results and genre browsing.
- Making cards accessible via keyboard.

---

## 🧪 Testing

### Browser Compatibility
Tested on: Chrome, Firefox, Edge, Safari (mobile)

### Code Validation
- HTML: [W3C HTML Validator](https://validator.w3.org/)
- CSS: [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)
- JS: [JSHint](https://jshint.com/)

### Manual Testing
See `documentation/testing.md` for full test cases table.

### Accessibility
Tested using Lighthouse in Chrome DevTools and keyboard-only navigation.

---

## 🚀 Deployment

1. Push all files to GitHub repository
2. Go to **Settings → Pages**
3. Set source to `main` branch, root directory
4. Site published at: `https://yourusername.github.io/movie-browser/`

---

## 📜 Credits

- Movie data: [The Movie Database (TMDB)](https://www.themoviedb.org/) — *This product uses the TMDB API but is not endorsed or certified by TMDB.*
- Fonts: Google Fonts (Playfair Display, DM Sans)

---
=======
# WEB-ASSIG-2
web development project
>>>>>>> 41655f4f413989ed277e64354b7e54387c574aea
