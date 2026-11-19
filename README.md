# PipWise — Apple Style Navbar

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/pipwise-apple-navbar/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive standalone recreation of the Apple-style glass navigation shown in the uploaded 5.57-second screen recording.

## Run
Extract the ZIP and open `index.html` in a modern browser. No npm install or build command is required.

## Visible reference details recreated
- Dark, almost-black background with a centered navigation pill.
- PipWise wordmark with three orange vertical bars.
- Menu labels: Brokers, Reviews, Comparisons, About.
- Small chevrons beside each menu label.
- Search icon, sun/appearance icon and Log in button.
- Frosted-glass / translucent navbar with a fine border, subtle inner highlight, rounded corners and soft shadow.
- Screen title in the recording: “Apple style Navbar”.
- The cursor interacts with Reviews, Log in and Search during the short recording.

## Functional additions in this runnable recreation
- Each navigation item opens a small dropdown.
- Search expands into an input; submit shows local demo results.
- Sun icon toggles dark/light appearance.
- Log in opens a demo login modal (no real authentication).
- Mobile menu collapses navigation into a compact dropdown.
- Keyboard shortcuts: `Ctrl+K` / `⌘K` opens search; `Escape` closes overlays and menus.

## Source extraction
The video’s visible editor panel is labelled JSX. It shows imports from `framer-motion` and `lucide-react`, followed by the beginning of a `StatsCard` component. The readable lines are transcribed in `src/video-visible-snippet.jsx`.

Important limitation: this recording does **not** show the navbar's original React source. It shows only a small portion of a `StatsCard` component; the original component is cut off below the visible area. `src/video-visible-snippet.jsx` preserves the legible excerpt and comments on the missing tail. The runnable navbar is independently implemented in plain HTML, CSS and JavaScript to match the screen recording, so it does not need React, Framer Motion or Lucide packages.

## File structure
- `index.html` — page layout, nav markup, dropdowns, search and login modal
- `styles.css` — glassmorphism navbar, layout, responsive rules and theme variables
- `app.js` — dropdown, search, theme, mobile menu and modal interactions
- `src/video-visible-snippet.jsx` — visible JSX excerpt transcription

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
