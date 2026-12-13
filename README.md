# VOLTIX

**A connected energy intelligence platform.**

VOLTIX is being developed to connect real low-voltage electrical measurements with a web application for live monitoring, energy analysis and verified device control.

> **Project status:** Foundation / architecture stage. This repository currently contains product and engineering documentation. No working web application, backend, firmware or physical integration is claimed yet.

## Product direction

The first milestone targets one ESP32-based low-voltage DC monitor with an INA219 sensor and a safely rated switching circuit.

The intended product loop: measure voltage and current; calculate power and accumulated energy; transmit timestamped telemetry; visualize readings and freshness; accept an authenticated ON/OFF request; deliver it to the device; and report the resulting physical state.

VOLTIX distinguishes simulated data from physical measurements. Demo readings will always be labelled as simulated.

## v0.1 scope

- One device and one low-voltage DC measurement channel.
- Voltage, current, power and accumulated energy.
- Device connectivity and data freshness.
- Historical telemetry visualisation.
- Verified load-control command lifecycle.
- Explicit demo mode for development.
- Reproducible setup, tests and hardware documentation.

Household mains monitoring, billing-grade accuracy, multi-site management, forecasting and automation are outside the first release.

## Architecture

- **Web:** Next.js, React, TypeScript and a responsive design system.
- **Backend:** Supabase PostgreSQL, authentication, server-side functions and Realtime.
- **Device transport:** Authenticated HTTPS for ESP32 telemetry, command polling and acknowledgements.
- **Firmware:** ESP32 Arduino framework and C/C++.
- **Sensor:** INA219, subject to module and circuit rating verification.
- **Testing:** Unit and integration tests for measurement calculations, payload validation and command state transitions.

See [System Architecture](docs/architecture/system-overview.md) and [ADR 0001 — Device Transport](docs/decisions/0001-device-transport.md).

## Repository map

- `docs/product/`: product requirements and acceptance criteria.
- `docs/architecture/`: system architecture.
- `docs/decisions/`: Architecture Decision Records.
- `docs/development/`: roadmap and development notes.
- `.github/`: issue and pull request templates.

Application and firmware directories will be introduced when implementation begins; empty placeholder directories are intentionally avoided.

## Project documentation

- [Product requirements](docs/product/requirements.md)
- [System architecture](docs/architecture/system-overview.md)
- [Device transport decision](docs/decisions/0001-device-transport.md)
- [Engineering roadmap](docs/development/roadmap.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)

## Development status

| Area | Status |
|---|---|
| Product definition | Initial baseline documented |
| Architecture | Proposed; integration validation pending |
| Web application | Not implemented |
| Backend and database | Not implemented |
| ESP32 firmware | Not implemented |
| Hardware prototype | Not assembled |
| Physical two-way integration | Not tested |
| Release | No release published |

## Hardware safety and measurement limits

The initial prototype is restricted to low-voltage DC. Do not connect it to exposed household mains. Component ratings, switching topology, wiring and protection must be reviewed before assembly and power-on.

An INA219-based prototype is not a certified household electricity meter. Accuracy depends on the module, shunt, calibration, wiring, sampling and operating conditions. VOLTIX will document these limitations rather than imply billing-grade accuracy.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Substantial work should begin with an issue and clear acceptance criteria. Pull requests should report exact verification steps and distinguish simulated tests from physical hardware tests.

## License

No license has been selected yet. Until a license is added, standard copyright applies and reuse permissions should not be assumed.