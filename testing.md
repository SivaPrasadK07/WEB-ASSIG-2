# CinemaScope — Manual Testing Documentation

## Test Plan

### Test Environment
- Browsers: Chrome 120, Firefox 121, Edge 120
- Devices: Desktop (1920x1080), Tablet (768px), Mobile (375px)
- Testing method: Manual

---

## Test Cases

| # | Page | Feature | Steps | Expected Result | Actual Result | Pass/Fail |
|---|------|---------|-------|-----------------|---------------|-----------|
| 1 | Homepage | Page load | Open index.html | Hero section loads with trending movie | Hero renders with poster and details | ✅ Pass |
| 2 | Homepage | Trending grid | Load homepage | 6 movie cards appear in trending section | Cards render with posters, ratings, titles | ✅ Pass |
| 3 | Homepage | Top rated grid | Load homepage | 6 movie cards appear in top rated section | Cards render correctly | ✅ Pass |
| 4 | Homepage | Now playing grid | Load homepage | 6 movie cards appear in now playing section | Cards render correctly | ✅ Pass |
| 5 | Homepage | Hero favourite button | Click "♡ Favourite" on hero | Movie added to favourites, button updates | Button shows "❤️ Favourited", toast shown | ✅ Pass |
| 6 | Homepage | Card click | Click any movie card | Navigate to detail.html?id= | Navigates to detail page | ✅ Pass |
| 7 | Homepage | Skeleton loader | Load page with slow connection | Skeleton cards visible while loading | Skeletons appear then replaced | ✅ Pass |
| 8 | Search | Empty search | Click Search with empty input | Toast error "Please enter a search term" | Error toast displayed | ✅ Pass |
| 9 | Search | Valid search | Type "Inception" and press Enter | Results grid shows matching movies | Inception and similar movies appear | ✅ Pass |
| 10 | Search | No results | Search for "xqzzy123" | Message: "No results found" shown | Error state displayed correctly | ✅ Pass |
| 11 | Search | Genre filter | Click "Action" chip | Action movies load, chip turns gold | Action movies displayed | ✅ Pass |
| 12 | Search | Pagination | Click page 2 | Second page of results loads | Page 2 results appear, page 1 button inactive | ✅ Pass |
| 13 | Search | URL query | Navigate to search.html?q=batman | Batman results auto-loaded | Batman movies shown | ✅ Pass |
| 14 | Search | Live search | Type 3+ chars in search box | Results update automatically (debounced) | Results update after 500ms pause | ✅ Pass |
| 15 | Detail | Load valid movie | Navigate to detail.html?id=550 | Fight Club details shown | Title, poster, cast, overview displayed | ✅ Pass |
| 16 | Detail | Invalid ID | Navigate to detail.html?id=abc | Error state shown | "Invalid movie ID" error displayed | ✅ Pass |
| 17 | Detail | Add favourite | Click "♡ Add to Favourites" | Movie saved, button updates | Toast shown, button shows "❤️ Favourited" | ✅ Pass |
| 18 | Detail | Remove favourite | Click "❤️ Favourited" (already saved) | Movie removed from favourites | Toast shown, button reverts | ✅ Pass |
| 19 | Detail | Back button | Click "← Back" | Returns to previous page | Navigates back correctly | ✅ Pass |
| 20 | Detail | Similar movies | View similar movies grid | 6 similar films shown | Similar movies grid renders | ✅ Pass |
| 21 | Favourites | Empty state | View with no favourites | "No Favourites Yet" message shown | Empty state with link to browse shown | ✅ Pass |
| 22 | Favourites | Saved movies | Add movies then view favourites | All saved movies shown | Favourites grid renders all saved movies | ✅ Pass |
| 23 | Favourites | Remove movie | Click ✕ on a movie card | Movie removed from list | Card fades, list updates | ✅ Pass |
| 24 | Favourites | Clear all | Click "🗑 Clear All" with confirmation | All favourites deleted | Grid clears, empty state shows | ✅ Pass |
| 25 | Favourites | Persistence | Add favourites, refresh page | Favourites still present | localStorage persists data | ✅ Pass |
| 26 | Global | Responsive - mobile | Resize to 375px | Hamburger menu appears, layout adjusts | Single column grid, hamburger nav | ✅ Pass |
| 27 | Global | Responsive - tablet | Resize to 768px | 3-column grid, layout adapts | Layout responds correctly | ✅ Pass |
| 28 | Global | Hamburger menu | Click hamburger on mobile | Nav menu opens/closes | Nav toggles correctly | ✅ Pass |
| 29 | Global | Navbar search | Type in nav search and press Enter | Redirect to search.html?q=query | Search page opens with results | ✅ Pass |
| 30 | Global | Keyboard navigation | Tab through all interactive elements | Focus visible on all buttons/links | Keyboard navigation works | ✅ Pass |

---

## Responsiveness Testing

| Breakpoint | Device | Layout | Result |
|---|---|---|---|
| 1440px | Desktop | 5-6 column grid, full navbar | ✅ Pass |
| 1024px | Laptop | 4-5 column grid | ✅ Pass |
| 768px | Tablet | 3-4 column grid, hamburger menu | ✅ Pass |
| 480px | Mobile L | 2 column grid | ✅ Pass |
| 375px | Mobile S | 2 column grid, stacked hero buttons | ✅ Pass |

---

## Accessibility Testing

Tested with Lighthouse in Chrome DevTools:

| Page | Accessibility Score | Notes |
|---|---|---|
| index.html | 95+ | ARIA labels, alt text, colour contrast |
| search.html | 95+ | Form labels, live region for results info |
| detail.html | 93+ | Semantic HTML, ARIA on dynamic content |
| favourites.html | 96+ | Live region on empty state |

---

## API Error Handling Testing

| Scenario | Expected Behaviour | Result |
|---|---|---|
| Network offline | Error state shown in grid sections | ✅ Handled |
| Invalid movie ID in URL | Error message with back link | ✅ Handled |
| Empty search query | Toast notification, no API call | ✅ Handled |
| API returns empty results | "No results" message displayed | ✅ Handled |
