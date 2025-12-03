# MVP Implementation Tasks

## 1. Project Foundation

### 1.1 Environment Setup

- [x] 1.1.1 Create `.env.local` with `TOMTOM_API_KEY`, `GEMINI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [x] 1.1.2 Configure Supabase client (`lib/supabase/client.ts` and `lib/supabase/server.ts`)
- [x] 1.1.3 Set up Prettier config with `prettier-plugin-tailwindcss`

### 1.2 Type Definitions

- [x] 1.2.1 Create `types/tomtom.ts` - TomTom API response interfaces
- [x] 1.2.2 Create `types/gemini.ts` - Gemini response interfaces
- [x] 1.2.3 Create `types/restaurant.ts` - Core restaurant data model
- [x] 1.2.4 Create `types/vibe.ts` - Vibe options and related types

### 1.3 Design System

- [x] 1.3.1 Define color palette CSS variables in `globals.css`
- [x] 1.3.2 Install required Shadcn components (Button, Card, Dialog, Skeleton)
- [x] 1.3.3 Create base layout with mobile-first responsive design

## 2. Core Features

### 2.1 Geolocation Hook

- [x] 2.1.1 Create `hooks/useGeolocation.ts` - request/track user position
- [x] 2.1.2 Handle permission denied state gracefully
- [x] 2.1.3 Add loading and error states

### 2.2 Vibe Selection

- [x] 2.2.1 Create `components/VibeSelector.tsx` - grid of vibe options
- [x] 2.2.2 Define initial vibe set: "Chill", "Date Night", "Budget", "Quick Bite", "Hidden Gem", "Chaotic"
- [x] 2.2.3 Add selection state management

### 2.3 Server Actions

- [x] 2.3.1 Create `app/actions.ts` - main server actions file
- [x] 2.3.2 Implement `searchRestaurants(lat, lng, radius)` - TomTom API call
- [x] 2.3.3 Implement `curateRestaurants(restaurants, vibe)` - Gemini AI filtering
- [x] 2.3.4 Implement `getTopPicks(lat, lng, vibe)` - combined flow (RAG-lite pattern)

### 2.4 Restaurant Result Card

- [x] 2.4.1 Create `components/RestaurantCard.tsx` - display restaurant info
- [x] 2.4.2 Show: name, category, distance, rating, address
- [x] 2.4.3 Add "View on Map" link (TomTom or Google Maps)

## 3. The Roulette Experience

### 3.1 Roulette Wheel Component

- [x] 3.1.1 Create `components/RouletteWheel.tsx` - animated spinner
- [x] 3.1.2 Implement spin animation with Framer Motion
- [x] 3.1.3 Accept array of restaurants as props
- [x] 3.1.4 Emit selected restaurant on spin complete

### 3.2 Spin Flow

- [x] 3.2.1 Create `components/SpinButton.tsx` - trigger spin action
- [x] 3.2.2 Add suspenseful delay/animation before reveal
- [x] 3.2.3 Display winner with celebratory animation

### 3.3 Veto Mode

- [x] 3.3.1 Add "Veto" button to result screen
- [x] 3.3.2 Track vetoed restaurant IDs in session state
- [x] 3.3.3 Filter vetoed restaurants from next spin (no re-fetch)
- [x] 3.3.4 Handle edge case: all restaurants vetoed

## 4. Main App Flow

### 4.1 Home Page

- [x] 4.1.1 Build `app/page.tsx` - landing with location prompt
- [x] 4.1.2 Show location permission request UI
- [x] 4.1.3 Display app branding/logo

### 4.2 Search Flow Page

- [x] 4.2.1 Create `app/spin/page.tsx` - main experience
- [x] 4.2.2 Step 1: Confirm location (show map pin)
- [x] 4.2.3 Step 2: Select vibe
- [x] 4.2.4 Step 3: Spin the wheel
- [x] 4.2.5 Step 4: Show result with actions (Accept, Veto, Save)

### 4.3 Loading States

- [x] 4.3.1 Create `components/LoadingSpinner.tsx`
- [x] 4.3.2 Add skeleton loaders for restaurant fetch
- [x] 4.3.3 Show "AI is curating..." message during Gemini call

## 5. Polish & Edge Cases

### 5.1 Error Handling

- [x] 5.1.1 Handle TomTom API failures gracefully
- [x] 5.1.2 Handle Gemini API rate limiting (15 req/min)
- [x] 5.1.3 Show user-friendly error messages
- [x] 5.1.4 Add retry mechanism for failed requests

### 5.2 Empty States

- [x] 5.2.1 No restaurants found in area
- [x] 5.2.2 All restaurants vetoed
- [x] 5.2.3 Location unavailable

### 5.3 Responsiveness

- [x] 5.3.1 Test mobile viewport (375px)
- [x] 5.3.2 Test tablet viewport (768px)
- [x] 5.3.3 Test desktop viewport (1024px+)

## 6. Testing

### 6.1 Unit Tests (Vitest)

- [x] 6.1.1 Test distance calculation utilities
- [x] 6.1.2 Test data transformation functions
- [x] 6.1.3 Test veto filtering logic

### 6.2 Integration Testing

- [x] 6.2.1 Verify happy path: Location → Vibe → Spin → Result
- [x] 6.2.2 Verify veto flow works correctly
- [x] 6.2.3 Test with mocked API responses
