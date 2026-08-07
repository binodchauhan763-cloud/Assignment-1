# SCP Foundation Catalogue SPA

Modern single-page React application for the COMP.6210 Assignment 1 brief. The supplied SCP HTML files have been converted into JSON and are rendered through a responsive catalogue interface.

## Features

- React + Vite single-page application
- JSON-driven SCP catalogue for SCP-002 through SCP-006
- Search and object class filtering
- Responsive desktop and mobile layout
- Public image assets organised under `public/images`
- Basic automated tests for the supplied dossier data

## Project structure

- `src/App.jsx` - main SPA interface
- `src/data/scpData.json` - converted SCP catalogue content
- `src/data/scpData.test.js` - basic automated tests
- `public/images/` - SCP record images used by the interface

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
```

The Vite config uses `base: './'` so the generated build can be deployed easily to GitHub Pages, Netlify, or other static hosting.

## Testing

```bash
npm test
```

## Assignment submission notes

For Task 3, include the following in your Word or PDF report:

1. The deployed application URL.
2. The public Git repository URL.
3. Screenshots showing desktop and mobile layouts.
4. Screenshots or notes showing search, filtering, and record navigation working.
5. A short summary of the tests you performed and their results.
