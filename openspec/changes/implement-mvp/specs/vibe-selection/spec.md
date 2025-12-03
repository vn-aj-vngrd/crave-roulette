## ADDED Requirements

### Requirement: Vibe-Based Search

The system SHALL allow users to select a "Vibe" instead of a traditional category. Vibes represent abstract moods/feelings that the AI interprets into concrete restaurant choices.

#### Scenario: Vibe selection

- **WHEN** the user views the vibe selector
- **THEN** the system displays a grid of vibe options
- **AND** each vibe has a name and visual icon

#### Scenario: Single vibe selection

- **WHEN** the user taps a vibe option
- **THEN** that vibe becomes the active selection
- **AND** any previously selected vibe is deselected

### Requirement: Default Vibe Set

The system SHALL provide the following initial vibe options: "Chill", "Date Night", "Budget", "Quick Bite", "Hidden Gem", "Chaotic".

#### Scenario: Default vibes available

- **WHEN** the vibe selector is rendered
- **THEN** all six default vibes are displayed
- **AND** each vibe has a distinct visual representation
