# AIVY — Grow Better Connections

A concept marketing site for AIVY, an AI-powered ecosystem inspired by ivy: sensors and AI that help people understand and care for the plants, homes, neighborhoods, and public spaces around them.

## Stack

- React 19 + Vite
- [Framer Motion](https://www.framer.com/motion/) for scroll reveals and micro-interactions
- Plain CSS with a shared variable palette (`src/index.css`) — no CSS framework

## Project structure

```
src/
  data/content.js       All page copy, organized by section — edit text here
  components/           One component + matching .css file per section
```

Visual "photography" is generated locally via `src/components/AtmosphericBg.jsx` (layered SVG gradients) so the site has no external image dependencies. Swap in real photography by replacing `<AtmosphericBg variant="..." />` with an `<img>` in the relevant section component.

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## Building for production

```bash
npm run build
npm run preview   # serve the production build locally
```
