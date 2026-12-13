# VOLTIX v0.1 — Product Requirements

**Status:** Proposed baseline  
**Release target:** First integrated prototype  
**Product category:** Energy technology / IoT / energy intelligence

## 1. Product statement

VOLTIX connects low-voltage electrical measurements from a physical monitoring device to a web application for live visibility, historical analysis and verified load control. The web application is the primary product experience; the device is a real measurement and actuation endpoint, not a prop.

## 2. Initial user and problem

The initial user operates one monitored low-voltage DC circuit and needs to understand its electrical behaviour and control its load from a connected interface. The MVP demonstrates a complete measurement-to-action loop. It is not a household electricity billing meter and does not claim certified metering accuracy.

## 3. In scope

- One account and one registered device for the initial integrated demonstration.
- One low-voltage DC measurement channel.
- Voltage, current and calculated power readings.
- Accumulated energy in watt-hours, with documented integration and reset/persistence behaviour.
- Timestamped telemetry and visible data freshness.
- Device connectivity and reported load state.
- A command lifecycle: requested, delivered/claimed, acknowledged or failed/expired.
- A web dashboard with live values, useful short history and clear device status.
- An explicitly labelled simulated data source for development and demos.
- A path to switch between simulated and physical device providers without changing dashboard components.

## 4. Out of scope for v0.1

- Household mains monitoring or installation.
- Billing-grade or legally certified metering.
- Multiple users, organisations, sites or circuits.
- Forecasting, AI recommendations or automated optimisation.
- Voice assistants, native mobile apps and complex automation.
- Public API guarantees or production SLA.

## 5. Functional requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| FR-01 | Dashboard identifies device and data source. | UI shows device identity and REAL / DEMO mode. |
| FR-02 | Dashboard displays voltage, current and power with units. | Validated telemetry and timestamps. |
| FR-03 | Dashboard displays accumulated energy. | Wh calculation is tested and assumptions documented. |
| FR-04 | Dashboard communicates freshness and connectivity. | Offline and stale states cannot appear as live. |
| FR-05 | User can request load ON or OFF. | An authenticated, authorised command record is created. |
| FR-06 | Device reports resulting load state. | UI reflects reported state, not merely requested state. |
| FR-07 | Telemetry validation rejects malformed and out-of-range payloads. | Automated tests cover invalid payloads. |
| FR-08 | Demo data is visibly labelled. | DEMO / SIMULATED indicator appears wherever readings are shown. |
| FR-09 | Device and command failures are visible and recoverable. | UI/backend expose timeout, rejection and offline outcomes. |

## 6. Non-functional requirements

- Type-safe application boundaries and explicit domain models.
- Server-side authorization for device and user operations.
- No service-role credentials in browser bundles or firmware.
- Idempotent handling of retried telemetry and command acknowledgements where practical.
- UTC timestamps at system boundaries.
- Clear distinction between measured, calculated, estimated and simulated values.
- Responsive, keyboard-accessible interface with loading, empty and error states.
- Automated tests for energy calculations, payload validation and command state transitions.
- Reproducible setup instructions and documented environment variables.
- No claims of hardware validation until performed on the physical prototype.

## 7. Measurement semantics

- Voltage is reported in volts (V).
- Current is reported in amperes (A) or milliamperes (mA), consistently converted at the boundary.
- DC power is calculated as P = V × I and reported in watts (W).
- Energy is accumulated by integrating power over elapsed time and reported in watt-hours (Wh).
- Invalid values, impossible timestamps and excessive sampling gaps must not silently produce plausible-looking live values.
- Sensor accuracy, calibration, wiring losses and sampling interval limitations must be disclosed.

## 8. MVP completion gate

The MVP is complete only when a physical low-voltage load changes state from a web command, the device acknowledges the resulting state, real sensor telemetry appears with freshness metadata, and the integrated path has been tested and documented. A simulated walkthrough is useful but does not satisfy the hardware integration gate.