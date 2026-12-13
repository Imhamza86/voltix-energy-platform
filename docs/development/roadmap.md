# VOLTIX Engineering Roadmap

This roadmap describes intended work. A phase is not complete merely because its documentation or UI exists.

## Foundation — current

- [x] Verify connected GitHub account and inspect repository.
- [x] Confirm repository identity and existing baseline.
- [ ] Restrict repository visibility before adding sensitive configuration or private development material.
- [ ] Merge product and architecture foundation through review.
- [ ] Establish issue labels, branch protection and CI policy.
- [ ] Select frontend, backend and firmware package versions.

## Milestone 1 — Web experience

- [ ] Establish the Next.js application and design tokens.
- [ ] Build responsive navigation and Energy Command Centre.
- [ ] Define typed telemetry, device and command domain models.
- [ ] Implement explicit simulated provider and persistent DEMO labelling.
- [ ] Build live measurement cards, history visualisation and connectivity states.
- [ ] Add accessible loading, empty, stale and error states.
- [ ] Add component and domain tests.

**Exit gate:** A working responsive application with clearly labelled deterministic demo data; no claim of physical connectivity.

## Milestone 2 — Backend foundation

- [ ] Define and review PostgreSQL migrations.
- [ ] Implement device registry and provisioning.
- [ ] Implement telemetry ingestion with validation and idempotency.
- [ ] Implement device freshness and reported state.
- [ ] Implement command creation, claim, expiry and acknowledgement.
- [ ] Configure authentication, authorization and RLS.
- [ ] Add integration tests and operational troubleshooting notes.

**Exit gate:** API and database tests prove authorization, telemetry validation and command lifecycle behaviour.

## Milestone 3 — Firmware

- [ ] Confirm exact ESP32 board and sensor module.
- [ ] Document low-voltage wiring and switching design.
- [ ] Implement sensor acquisition and measurement validity checks.
- [ ] Implement power and energy calculations with tests.
- [ ] Implement secure network setup and HTTPS requests.
- [ ] Implement command polling and acknowledgement.
- [ ] Implement reconnect, retry and reboot behaviour.

**Exit gate:** Firmware builds reproducibly and passes bench tests with the selected components.

## Milestone 4 — Physical integration

- [ ] Validate sensor readings against an appropriate reference instrument.
- [ ] Verify load switching and electrical protection.
- [ ] Verify telemetry reaches the dashboard with correct provenance.
- [ ] Verify dashboard commands change the physical load.
- [ ] Verify reported state and failure cases.
- [ ] Test disconnect, stale data, reboot and reconnect.
- [ ] Record evidence and known measurement limitations.

**Exit gate:** Complete two-way physical demonstration with repeatable test evidence.

## Milestone 5 — Release

- [ ] Run unit, integration and end-to-end checks.
- [ ] Review accessibility, responsive behaviour and performance.
- [ ] Review authorization, secrets and device provisioning.
- [ ] Verify deployment and environment configuration.
- [ ] Finish setup, wiring, API and troubleshooting documentation.
- [ ] Record demonstration and publish truthful release notes.

## Later opportunities (not MVP commitments)

Multi-device support, multiple circuits, alerts, scheduling, energy insights, forecasting and automation should be considered only after the single-device platform is reliable and user needs are validated.