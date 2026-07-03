# Shravya Guide — AI Geo-Locked Tour Guide

Shravya Guide is an AI-powered heritage tour companion. Each landmark's guide is
**geo-locked**: it only unlocks when the visitor's device is physically inside
that location's geofence. Once inside a zone, the guide plays an immersive
**audio narration** (Web Speech API) and reveals an **animated scene** of the
wonder in front of you. With a Gemini API key, narrations are generated live by
AI; otherwise the app falls back to rich built-in scripts, so it always works.

## Features

- **Geofencing lock** — uses the browser Geolocation API + Haversine distance to
  unlock a guide only when the device is within a location's radius.
- **Audio guide** — text-to-speech narration by "Shravya" with play / pause /
  stop, a progress bar and live word highlighting.
- **Animated scenes** — hand-built SVG + CSS animations for each landmark (Taj
  Mahal, Gateway of India, Qutub Minar, Hampi, Mysore Palace, Charminar).
- **AI narration (optional)** — Gemini generates fresh narrations on demand, with
  automatic fallback to built-in scripts.
- **Demo mode** — a "teleport into a zone" simulator to preview any guide without
  physically travelling (great for testing on desktop).

## Tech

React 18 · TypeScript · Vite · Tailwind (CDN) · Web Speech API · `@google/genai`.

## Run locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. *(Optional)* Set `GEMINI_API_KEY` (or `API_KEY`) in [.env.local](.env.local)
   to enable live AI narration. Without it, built-in narrations are used.
3. Run the app:
   `npm run dev`

Other scripts: `npm run build`, `npm run preview`, `npm run typecheck`.

> Geolocation and audio require a secure context. `localhost` counts as secure,
> so both work in local dev. When deployed, serve over HTTPS.

## How it works

1. **Enter a zone** — the app watches your position and computes the distance to
   every landmark. Guides within their radius unlock automatically.
2. **Listen** — open an unlocked guide and Shravya narrates the tour aloud.
3. **Watch it come alive** — the guide shows an animated scene of the landmark.

Use **Demo mode** to simulate standing at any landmark if you're not there.
