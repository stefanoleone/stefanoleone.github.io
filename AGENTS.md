# Repository Guidelines

## Project Structure & Module Organization

This is Stefano Leone's personal website, built with vanilla HTML, CSS, and JavaScript.

- `index.html` contains page sections, navigation, metadata, and analytics hooks.
- `assets/css/` separates design tokens (`variables.css`), resets and typography (`base.css`), reusable UI (`components.css`), and section layouts (`main.css`). Preserve this stylesheet order.
- `assets/js/theme.js` handles theme persistence; `animations.js` handles scrolling, reveal effects, and mobile navigation.
- `assets/images/` holds portraits, logos, and badges. The downloadable resume is `assets/StefanoLeoneResume.pdf`.
- Root files include favicons, `Stefano_professionalportrait.png`, `manifest.json`, `robots.txt`, and `CNAME`.
- `_old_react_site/` contains archived React build output. Make active-site changes in the root and `assets/`.

## Build, Test, and Development Commands

Run commands from the repository root:

- `python3 -m http.server 8000` serves the site at `http://localhost:8000`.
- `npx http-server -p 8000` is the documented Node.js alternative.
- `git diff --check` checks changes for whitespace errors before committing.

There is no package manifest, build step, or automated test command. Edit static files directly and refresh the browser. Use HTTP serving because asset URLs are root-relative.

## Coding Style & Naming Conventions

Use two-space indentation in HTML, CSS, and JavaScript. Match existing JavaScript conventions: single quotes, semicolons, camelCase names, and strict-mode IIFEs. Use kebab-case CSS classes and descriptive asset filenames, such as `startup-geeks-2026.png`. Reuse custom properties from `variables.css` for colors, spacing, and typography. Preserve semantic HTML, accessible labels, and keyboard focus styles. No formatter or linter is configured.

## Testing Guidelines

No test framework, coverage threshold, or test naming convention exists. Validate changes manually on desktop and mobile widths, in light and dark themes. Check theme persistence after reload, navigation anchors, mobile menu dismissal, keyboard navigation, resume downloads, and external links. Inspect the browser console and network panel for errors or missing assets. For layout or performance changes, run browser Lighthouse checks against the README's 90+ target.

## Commit & Pull Request Guidelines

Use focused, imperative subjects; recent examples include `Redesign: Modern static site with vanilla HTML/CSS/JS`. Conventional Commits are not required. PRs should describe the change, link related issues, and report validation; include desktop/mobile screenshots for visual changes. The README documents automatic GitHub Pages deployment from `master`, so review domain and asset-path changes carefully.
