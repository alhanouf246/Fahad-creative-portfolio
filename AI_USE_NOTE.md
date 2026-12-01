# AI Use Note — Midterm Project

**Student:** Fahad Alharbi  
**Project:** Creative & AI-Assisted Portfolio  

## 1. Tools Used
- **Gemini:** Used for scaffolding semantic HTML5, responsive CSS Grid layout, accessible modal keyboard handling, and drafting test case documentation.
- **AI Image Generation Tools (Referenced in Portfolio Entries):** Used to generate base concept art explorations for labeled game concept entries.

## 2. Purpose of AI Assistance
AI was used as a development accelerator to generate boilerplate UI structure and filtering logic quickly, allowing more time to focus on information architecture, transparent attribution metadata, accessibility testing, and GitHub Issue/PR workflow execution.

## 3. Representative Prompts Used
- *"Generate a responsive CSS Grid gallery with category filter buttons and an accessible modal dialog in vanilla HTML, CSS, and JS."*
- *"Write an inline SVG fallback handler in JavaScript so missing local asset images display a clean placeholder without breaking card height."*

## 4. Student Changes & Verification
- **Data Schema Redesign:** Replaced generic gallery fields with custom attribution metadata (`badgeType`, `aiLevel`, `prompt`, and `edits`) so every project explicitly discloses AI vs. human contribution.
- **Accessibility Enhancements:** Added `role="button"`, `tabindex="0"`, `Enter`/`Space` keyboard triggers on cards, and focus restoration (`lastFocusedElement.focus()`) when closing the modal.
- **Verification:** Manually tested all five test cases in Chrome DevTools across desktop (1280px) and mobile (375px) viewports, and verified GitHub Issue #1 and PR #1 traceability.

## 5. Limitations of AI Output
- The initial AI-generated modal did not restore keyboard focus to the triggering card upon closing and lacked `max-height` scrolling on small mobile screens when metadata text was long. Both issues were manually fixed in `style.css` (`max-height: 85vh; overflow-y: auto;`) and `script.js`.
