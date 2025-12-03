## ADDED Requirements

### Requirement: TomTom Restaurant Discovery

The system SHALL fetch nearby restaurants from the TomTom Search API using the user's GPS coordinates and a configurable radius.

#### Scenario: Successful restaurant fetch

- **WHEN** coordinates and radius are provided
- **THEN** the system calls TomTom Search API with category filter for restaurants
- **AND** returns a list of restaurant results with name, address, category, distance, and coordinates

#### Scenario: No results found

- **WHEN** no restaurants exist within the specified radius
- **THEN** the system returns an empty list
- **AND** the UI displays a "no restaurants found" message

### Requirement: AI-Driven Curation

The system SHALL use the Gemini API to filter and rank restaurants based on the selected vibe. This implements the RAG-lite pattern: Retrieval (TomTom) → Generation (Gemini).

#### Scenario: Vibe-based filtering

- **WHEN** a list of restaurants and a vibe are provided
- **THEN** the system sends the data to Gemini with a prompt explaining the vibe
- **AND** Gemini returns a curated subset of restaurants matching the vibe

#### Scenario: Rate limit handling

- **WHEN** Gemini rate limit (15 req/min) is exceeded
- **THEN** the system displays a friendly "please wait" message
- **AND** retries after a brief delay

### Requirement: Server-Side API Calls

All TomTom and Gemini API calls MUST occur in Server Actions (`app/actions.ts`) to keep API keys secure.

#### Scenario: API keys protected

- **WHEN** restaurant search or AI curation is performed
- **THEN** the API call executes on the server
- **AND** API keys are never exposed to the client browser
