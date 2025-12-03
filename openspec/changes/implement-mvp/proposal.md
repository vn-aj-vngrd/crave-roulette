# Change: Implement MVP Core Features

## Why

Users suffer from "Dining Decision Paralysis" when choosing where to eat. The MVP delivers the core loop: get location, select a vibe, spin the roulette, and receive an AI-curated restaurant recommendation.

## What Changes

- Add geolocation hook for capturing user position
- Add vibe selection UI with abstract mood-based options
- Integrate TomTom Search API for restaurant discovery
- Integrate Gemini API for AI-driven curation (RAG-lite pattern)
- Build animated roulette wheel with Framer Motion
- Implement veto mode for re-spinning without re-fetching
- Create responsive mobile-first UI flow

## Impact

- Affected specs: `geolocation`, `vibe-selection`, `restaurant-search`, `roulette`
- Affected code: `app/`, `components/`, `hooks/`, `types/`, `lib/`
- New dependencies: None (all already in package.json)
