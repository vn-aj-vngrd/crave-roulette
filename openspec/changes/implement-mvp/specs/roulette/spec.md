## ADDED Requirements

### Requirement: Roulette Wheel Animation

The system SHALL display an animated roulette wheel that spins through the curated restaurant options and lands on a final selection.

#### Scenario: Wheel spin initiated

- **WHEN** the user taps the spin button
- **THEN** the roulette wheel animates with a spinning motion
- **AND** the spin lasts 2-4 seconds with easing deceleration

#### Scenario: Winner revealed

- **WHEN** the spin animation completes
- **THEN** the selected restaurant is highlighted
- **AND** a celebratory animation plays

### Requirement: Veto Mode

The system SHALL allow users to reject a restaurant suggestion and re-spin without fetching new data from the API.

#### Scenario: Veto a restaurant

- **WHEN** the user taps the "Veto" button on the result
- **THEN** the vetoed restaurant is added to a session-level exclusion list
- **AND** the wheel re-spins with remaining restaurants

#### Scenario: All restaurants vetoed

- **WHEN** the user has vetoed all available restaurants
- **THEN** the system displays a message: "You've vetoed everything! Try a different vibe?"
- **AND** offers options to change vibe or expand search radius

### Requirement: Result Actions

The system SHALL display action buttons on the result screen: Accept (proceed to details), Veto (re-spin), and optionally Save (for future auth feature).

#### Scenario: Accept result

- **WHEN** the user taps "Accept" or "Let's Go"
- **THEN** the full restaurant card is displayed with map link

#### Scenario: View on map

- **WHEN** the user taps "View on Map"
- **THEN** the system opens the restaurant location in Google Maps or TomTom
