# Project Context

## Purpose

To solve the "Dining Decision Paralysis" problem (i.e., "Where should we eat?") by combining geolocation, AI-driven curation, and gamification. The app acts as a smart concierge that filters nearby restaurants based on a user's specific "Vibe" (e.g., Chill, Date Night, Budget) and uses a digital "Roulette" to make the final choice fun and decisive.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TurboPack, React Compiler)
- **UI:** Shadcn UI (Tailwind CSS v4)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4 (using CSS variables for theme), Framer Motion (for animations)
- **Backend/DB:** Supabase (PostgreSQL, Auth, RLS)
- **AI Engine:** Google Gemini API (`gemini-1.5-flash`)
- **Maps Data:** TomTom Search API

## Project Conventions

### Code Style

- **Formatting:** Prettier with `prettier-plugin-tailwindcss`.
- **Linting:** ESLint with standard Next.js + TypeScript configurations.
- **Naming:** PascalCase for components (`RouletteWheel.tsx`), camelCase for variables/functions (`fetchRestaurants`), kebab-case for filenames/routes.
- **Imports:** Use absolute imports via `@/` alias (e.g., `import { Button } from '@/components/ui/button'`).
- **Typing:** No `any`. Define interfaces for all API responses (especially TomTom and Gemini returns) in `types/`.

### Architecture Patterns

- **Stateless Search:** Do not store restaurant data in the database. Fetch live from TomTom via Server Actions.
- **Stateful User Data:** Use Supabase only for User Profiles, Auth, and "Saved Favorites".
- **Server Actions:** All external API calls (TomTom/Gemini) must happen in `app/actions.ts` to keep API keys secure on the server.
- **RAG-Lite:** Pattern of fetching raw data (Retrieval) -> feeding to AI (Generation) -> returning to UI.

### Testing Strategy

- **Unit Testing:** Vitest for utility functions (e.g., coordinate calculations, data transformers).
- **Integration:** Ensure the "Happy Path" (Location -> Vibe -> Result) works.
- **Manual QA:** Verify "Veto" logic (ensuring a rejected restaurant does not reappear in the same session).

### Git Workflow

- **Branching:** `main` for production, `dev` for integration, `feature/feature-name` for new tasks.
- **Commits:** Conventional Commits format (e.g., `feat: add location permission hook`, `fix: adjust roulette animation timing`).

## Domain Context

- **"The Vibe":** Users don't search by category (e.g., "Italian"); they search by feeling (e.g., "Romantic", "Chaotic", "Hidden Gem"). The AI must interpret these abstract concepts into concrete restaurant choices.
- **"Veto Mode":** The user flow allows rejecting a suggestion, requiring the app to re-spin without needing to re-fetch data.
- **Geospatial:** Queries are radius-based (meters) centered on the user's current GPS coordinates.

## Important Constraints

- **Zero Cost (Free Tier Only):**
  - **TomTom:** Max 2,500 requests/day.
  - **Gemini:** Max 15 requests/minute.
  - **Optimization:** Cache results where possible or debounce user inputs to prevent rate limiting.
- **Security:** API Keys for Gemini and TomTom must NEVER be exposed to the client (browser).
- **Privacy:** Do not persist user location data in Supabase; use it ephemerally for the search request only.

## External Dependencies

- **TomTom Search API:** Endpoint: `GET /search/2/search/{query}.json`
- **Google Generative AI SDK:** `@google/generative-ai`
- **Supabase SSR:** `@supabase/ssr` for Next.js cookie handling.
