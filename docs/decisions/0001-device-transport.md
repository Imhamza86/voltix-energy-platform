# ADR 0001: HTTPS for the initial device transport

- **Status:** Accepted for v0.1; subject to review after integration testing
- **Date:** 2026-12-13
- **Decision owners:** VOLTIX project maintainers

## Context

VOLTIX needs telemetry flowing from an ESP32 to the backend and commands flowing from the web application back to the physical device. The first milestone targets one low-voltage DC prototype under a strict hardware and infrastructure budget.

## Decision

Use authenticated HTTPS requests for device telemetry ingestion, command polling and command acknowledgements. Use Supabase Realtime for authorized browser updates after backend persistence.

## Rationale

- ESP32 Arduino networking libraries support HTTPS.
- The initial device count does not justify operating a separate broker.
- Request/response boundaries make validation and command acknowledgement explicit.
- The backend can persist command state and telemetry in PostgreSQL.
- Browser realtime delivery is separate from device transport.

## Consequences

### Positive

- Fewer infrastructure components for the first prototype.
- Clear server-side validation and authorization points.
- Durable command records and explicit acknowledgements.
- Straightforward local debugging with HTTP status and request IDs.

### Trade-offs

- Device polling introduces command latency and periodic network traffic.
- Reconnect, retry, duplicate delivery and command expiry must be implemented carefully.
- HTTPS certificate validation and credential storage must be handled correctly on the ESP32.
- This is not the ideal transport for a large fleet or high-frequency bidirectional messaging.

## Revisit when

Evaluate MQTT if device count, command latency, connection overhead, offline messaging or operational requirements materially exceed what HTTPS polling can support.