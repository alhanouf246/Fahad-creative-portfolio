# Fahad Alharbi — Creative & AI-Assisted Portfolio

**Author:** Fahad Alharbi  
**Project Choice:** Creative Portfolio  
**Target Audience:** Indie game developers, student club organizers, and creative peers looking for transparent visual assets.  
**Problem Solved:** Provides a fast, filterable showcase that clearly separates AI-assisted concept art from human-crafted graphic design and traditional artwork, documenting exact tools and manual edits for every piece.

## Working Features
1. **Category Filter Bar:** Instant client-side filtering across *All Projects*, *Game Concept Art*, *Event & Graphic Design*, and *Traditional Art*.
2. **Explicit AI Attribution Badges:** Color-coded labels (`AI-Assisted Concept`, `Human + Design Tool`, `Original Artwork`) on every project card.
3. **Interactive Process & Attribution Modal (Issue #1 / PR #1):** Accessible modal displaying creation tools, AI contribution level, representative prompts, and manual student edits, with `Escape` key dismissal and focus restoration.

## How to Run
- **Hosted Version:** Enable GitHub Pages on the `main` branch and visit `https://alhanouf246.github.io/Fahad-creative-portfolio/`.
- **Local Run:**
  1. Clone or download this repository.
  2. Open `index.html` directly in any modern web browser (Chrome, Firefox, Safari, Edge). No build step, server, or API keys are required.

## Known Limitations
- **Static Client-Side Data:** Portfolio items are stored in a JavaScript array inside `script.js`; adding new artwork requires editing the code and pushing a commit rather than uploading through an admin dashboard.
- **Single-Category Filtering:** Users can filter by one medium at a time rather than combining multiple tags (e.g., medium + year).
- **Placeholder Assets Fallback:** Local image paths in `assets/` fall back to an inline SVG placeholder if image files are not yet uploaded.

## Recorded Test Log

| Test ID | Scenario / Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **T1** | Click **Game Concept Art** filter button. | Only the 2 game concept cards remain visible. | Filtered cleanly to 2 matching cards. | **Pass** |
| **T2** | Click **All Projects** after filtering. | All 4 portfolio cards reappear in order. | Full grid restored immediately. | **Pass** |
| **T3** | Click a card to open modal, then press `Escape`. | Modal displays metadata, closes on `Escape`, and returns focus to the card. | Verified keyboard open, `Escape` close, and focus return. | **Pass** |
| **T4 (Edge Case)** | Click **3D Animation (Empty Test)** category with 0 items. | Displays empty-state message instead of a blank grid. | Initially rendered blank space; fixed by adding `#empty-state` check in `renderProjects()`. | **Pass (Fixed)** |
| **T5 (Edge Case)** | Load page when `assets/*.png` files are missing. | `onerror` handler replaces broken image icons with an SVG fallback. | Fallback placeholder rendered cleanly without layout shift. | **Pass** |
