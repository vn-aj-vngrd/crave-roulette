## ADDED Requirements

### Requirement: User Location Capture

The system SHALL request and capture the user's current GPS coordinates using the browser Geolocation API.

#### Scenario: Permission granted

- **WHEN** the user grants location permission
- **THEN** the system captures latitude and longitude coordinates
- **AND** displays a confirmation with approximate location

#### Scenario: Permission denied

- **WHEN** the user denies location permission
- **THEN** the system displays a friendly message explaining why location is needed
- **AND** provides instructions to enable location in browser settings

#### Scenario: Location unavailable

- **WHEN** the browser cannot determine location (timeout or error)
- **THEN** the system displays an error message
- **AND** offers a retry option

### Requirement: Ephemeral Location Handling

The system SHALL NOT persist user location data to any database. Location coordinates are used only for the current search session.

#### Scenario: Location used ephemerally

- **WHEN** a restaurant search is performed
- **THEN** location coordinates are passed directly to the TomTom API
- **AND** coordinates are not stored in Supabase or any persistent storage
