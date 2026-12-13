# VOLTIX — System Architecture Overview

**Status:** Proposed architecture baseline  
**Decision scope:** v0.1 single-device prototype

## 1. Architecture goals

1. Keep the web experience independent from telemetry origin.
2. Make physical and simulated data sources explicit.
3. Treat commands as asynchronous requests whose outcomes must be acknowledged by hardware.
4. Keep authorization and privileged credentials server-side.
5. Start with the smallest infrastructure that supports a reliable end-to-end demonstration.

## 2. Logical components

- **Web application:** Next.js, React and TypeScript. Renders dashboards, history, device status and command outcomes.
- **Application/API layer:** Server-side endpoints or Supabase Edge Functions. Authenticates callers, validates payloads, enforces ownership and records commands/telemetry.
- **PostgreSQL:** Stores device registrations, telemetry, latest reported state and command lifecycle records.
- **Realtime delivery:** Supabase Realtime notifies authorized browser clients after database changes. PostgreSQL remains the durable source of truth.
- **Firmware:** ESP32 Arduino/C++ reads the sensor, calculates power/energy, sends telemetry, retrieves pending commands and reports execution results.
- **Sensor and load circuit:** INA219 measurement module and an appropriately rated low-voltage DC switching stage.

## 3. Initial data flow

### Telemetry

1. ESP32 samples the sensor and validates the reading.
2. Firmware attaches device identity, sequence number and UTC timestamp (or server-receipt fallback metadata).
3. Device sends telemetry over HTTPS.
4. Server authenticates the device and validates units, ranges, timestamp and sequence.
5. Server persists the reading and updates device freshness state.
6. Authorized browser clients receive a database-change notification and refresh the relevant view.

### Commands

1. Authenticated user requests ON or OFF.
2. Server verifies ownership and device permissions.
3. Server stores a command with unique ID, expiry and pending status.
4. Device polls over authenticated HTTPS and claims an eligible command.
5. Firmware validates the command, drives the switching output and reconciles the resulting state where hardware permits.
6. Device posts an acknowledgement with command ID, outcome and reported state.
7. Server validates the acknowledgement and records the terminal state.
8. Browser receives updated command/device state.

The UI must distinguish requested state from reported physical state. A successful HTTP response when creating a command is not proof that the load changed.

## 4. Initial communication choice

Use HTTPS for device telemetry, command polling and acknowledgements in v0.1. Use Supabase Realtime for browser-facing updates. This avoids introducing a separately operated MQTT broker before the product needs persistent broker sessions, high device counts or richer publish/subscribe routing. Revisit MQTT when scale or latency requirements justify the operational cost.

## 5. Suggested domain records

- `devices`: owner, stable device identifier, display name, provisioning/authentication metadata, firmware version, created time.
- `telemetry`: device, sequence, measured_at, received_at, voltage_v, current_a, power_w, energy_wh, quality/status metadata.
- `device_state`: device, reported_load_state, connectivity/freshness metadata, last_seen_at, last_telemetry_at, updated_at.
- `device_commands`: command ID, device, requested action, status, created_at, expires_at, claimed_at, acknowledged_at, result/error metadata.

This is a conceptual model, not an applied database migration. Schema constraints, indexes, retention and RLS policies must be designed before implementation.

## 6. Trust boundaries and security

- Browser clients are untrusted.
- Device credentials are unique per device and revocable.
- Privileged Supabase service-role credentials remain server-side only.
- Device endpoints validate authentication, payload schema, units, limits, replay/sequence behaviour and command ownership.
- User access is constrained by database policies and server-side ownership checks.
- Secrets are stored in environment/secret management, never committed.
- Commands expire and are not replayed after acknowledgement.
- Logs must not expose credentials or sensitive tokens.

## 7. Reliability and data semantics

- Store both measurement time and server receipt time.
- Derive online/stale/offline from a documented heartbeat/telemetry threshold, not a permanent boolean.
- Do not interpolate missing telemetry as if it were measured.
- Reject or quarantine invalid readings.
- Make retries safe through stable event/command identifiers.
- Define behaviour for clock drift, duplicate sequence numbers, device reboot and energy-counter reset.
- Preserve a clear DEMO versus HARDWARE provenance field through storage and presentation.

## 8. Deployment shape

The initial web application can be deployed to a suitable Next.js hosting platform and use a Supabase project for database, authentication and realtime. Device traffic uses HTTPS to server-side endpoints. Exact hosting, region, pricing and free-tier suitability must be checked before provisioning.

## 9. Open architecture questions

- Device provisioning and credential rotation mechanism.
- Telemetry sampling interval and retention policy.
- Energy counter persistence across ESP32 resets.
- Offline command expiry and reconciliation behaviour.
- Whether Realtime subscriptions use Postgres changes or a server-mediated channel.
- Hardware switching topology and electrical protection, validated against the selected load.