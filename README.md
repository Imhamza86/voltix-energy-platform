# VOLTIX

**A connected energy intelligence platform.**

VOLTIX is an early-stage energy monitoring and control project. Its first public release is a static website and a browser-based dashboard demonstration, with a longer-term goal of connecting real low-voltage DC measurements to a web application.

> **Current release:** Public website and simulated dashboard deployed with GitHub Pages. The dashboard does not connect to physical hardware. Backend, authentication, real telemetry ingestion, ESP32 firmware and physical switching are not implemented.

## Explore VOLTIX

- **[Public website](https://imhamza86.github.io/voltix-energy-platform/)**
- **[Energy Command Centre demo](https://imhamza86.github.io/voltix-energy-platform/app.html)**
- [Safety scope](https://imhamza86.github.io/voltix-energy-platform/safety.html)
- [GitHub Pages deployment workflow](.github/workflows/pages.yml)

## Product direction

The first hardware milestone is planned around one ESP32-based low-voltage DC monitor, an INA219 current/voltage sensor and a safely rated switching circuit, subject to component and circuit verification.

The intended product loop is to measure voltage and current, calculate power and accumulated energy, transmit timestamped telemetry, visualise readings and freshness, accept an authenticated ON/OFF request, and report the physical state acknowledged by the device.

VOLTIX must distinguish simulated data from physical measurements. A sent command is not proof that a physical load switched.

## Current implementation status

| Area | Status |
|---|---|
| Public product website | Deployed on GitHub Pages |
| Energy Command Centre | Browser-based demo deployed |
| Demo telemetry and charts | Simulated locally in the browser |
| Demo load controls | Local simulated state only |
| Backend and database | Not implemented |
| Authentication and device ownership | Not implemented |
| Physical telemetry ingestion | Not implemented |
| ESP32 firmware | Not implemented |
| Physical switching and acknowledgement | Not implemented or tested |
| Certified metering | Not in scope |

## v0.1 product scope

- One low-voltage DC measurement channel.
- Voltage, current, power and accumulated energy.
- Device connectivity and data freshness.
- Historical telemetry visualisation.
- Verified load-control command lifecycle.
- Explicit demo mode during development.
- Reproducible setup, tests and hardware documentation.

Household mains monitoring, billing-grade accuracy, multi-site management, forecasting and automation are outside the first release.

## Architecture direction

The initial architecture is a proposal to validate as implementation begins:

- **Web:** static HTML, CSS and JavaScript for the current public release.
- **Future application:** typed, maintainable frontend with a clear separation between demo and hardware data providers.
- **Backend:** PostgreSQL-backed service, authentication, server-side command handling and realtime updates; provider choice remains subject to a security and cost review.
- **Device transport:** authenticated HTTPS for ESP32 telemetry, command retrieval and acknowledgements.
- **Firmware:** ESP32 Arduino framework and C/C++.
- **Sensor:** INA219, subject to module, shunt and circuit rating verification.
- **Testing:** measurement calculations, payload validation, ownership policies and command state transitions.

See [System Architecture](docs/architecture/system-overview.md), [ADR 0001 — Device Transport](docs/decisions/0001-device-transport.md) and [Engineering Roadmap](docs/development/roadmap.md).

## Repository map

- `site/`: public website and simulated dashboard deployed by GitHub Pages.
- `docs/product/`: product requirements and acceptance criteria.
- `docs/architecture/`: system architecture.
- `docs/decisions/`: Architecture Decision Records.
- `docs/development/`: roadmap and deployment notes.
- `.github/`: Pages workflow, issue and pull request templates.

## Development and deployment

The website is a static site. The GitHub Actions workflow deploys the contents of `site/` when relevant changes are merged into `main`.

See [GitHub Pages deployment](docs/development/github-pages.md) and [Contributing](CONTRIBUTING.md).

## Hardware safety and measurement limits

The initial prototype is restricted to low-voltage DC experimentation. Do not connect it to exposed household mains. Component ratings, switching topology, wiring and protection must be reviewed before assembly and power-on.

An INA219-based prototype is not a certified household electricity meter. Accuracy depends on the module, shunt, calibration, wiring, sampling and operating conditions. VOLTIX will document these limitations rather than imply billing-grade accuracy.

## Security and contributions

See [SECURITY.md](SECURITY.md) for vulnerability reporting and [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow. Never commit API keys, passwords, device secrets or personal data.

## License

No license has been selected yet. Until a license is added, standard copyright applies and reuse permissions should not be assumed.
