# Adithya Nair — Personal Developer Portfolio

A modern, responsive personal developer portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript** — zero frameworks, zero external runtime dependencies, and completely static.

## Project Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   ├── project-loan-default.svg
│   │   ├── project-neon-memory.svg
│   │   └── project-jarvis-ai.svg
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Features

- **Dark & Light Theme Toggle** (defaults to dark theme with deep navy/black background and electric blue/cyan accents)
- **Interactive 3D Particle Sphere** rendered on HTML5 Canvas with mouse-parallax support
- **Animated Typing Effect** cycling through roles
- **Glassmorphism UI** with scroll-reveal animations and interactive project cards
- **Editable Skill Proficiency Indicators** via `data-proficiency` attributes in `index.html`
- **Responsive Design** across desktop, laptop, tablet, and mobile devices with accessible keyboard navigation
- **Static Contact Form UI** with clear instructions for connecting a form service

## Running Locally

### Option 1: Open directly in a browser
Double-click `index.html` (or open it from your browser's File menu).

### Option 2: Run a local static server (recommended)
From the `portfolio/` directory, run one of the following:

```bash
# Using Python 3
python -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

## Customization Guide

1. **Profile Image**: Replace `assets/images/profile-placeholder.svg` or update the `<img src="...">` in the `#about` section of `index.html`.
2. **Skill Proficiency Levels**: In `index.html`, set `data-proficiency="0-100"` on any `.skill-item` (for example, `data-proficiency="85"`). Leave empty (`""`) to keep the `"Editable"` state.
3. **Project & Social Links**: Replace `href="#"` and `your.email@example.com` in `index.html` with your actual GitHub, LinkedIn, demo, and email links, and remove the `data-placeholder-link` attribute on updated links.
4. **Contact Form**: Connect a static form service (e.g., Formspree or EmailJS) or your own backend endpoint in `index.html` and `js/script.js`.
