<div align="center">

# VOLTIX

### Energy, in full view.

**A connected energy intelligence platform — from electrical signal to verified device action.**

<p>
  <img src="https://img.shields.io/badge/Project-Active%20Development-c6ef73?style=for-the-badge&labelColor=111a1d" alt="Active development">
  <img src="https://img.shields.io/badge/Prototype-Low--Voltage%20DC-24745c?style=for-the-badge&labelColor=111a1d" alt="Low voltage DC prototype">
  <img src="https://img.shields.io/badge/Data%20Integrity-Demo%20Clearly%20Labelled-64736d?style=for-the-badge&labelColor=111a1d" alt="Demo clearly labelled">
</p>

[Website](https://imhamza86.github.io/voltix-energy-platform/) · [Dashboard demo](https://imhamza86.github.io/voltix-energy-platform/app.html) · [Documentation](docs/) · [Report an issue](https://github.com/Imhamza86/voltix-energy-platform/issues)

</div>

---

> [!IMPORTANT]
> **Early development.** The public website and dashboard are frontend demonstrations. Dashboard readings are simulated; no physical device, production backend, or live hardware command path is connected. The architecture below describes the intended first release, not completed integrations.

## The idea

Energy data is useful when people can understand it — and when a device action can be verified rather than merely requested.

VOLTIX is being developed to bring low-voltage electrical measurements, time-based insight, device status, and controlled outputs into one coherent workspace.

The first milestone is deliberately narrow: one low-voltage DC monitoring node, one web dashboard, and a trustworthy telemetry-to-command lifecycle.

## What VOLTIX is working toward

| Capability | First-release intent |
| --- | --- |
| Electrical measurement | Voltage, current, instantaneous power, accumulated energy |
| Device visibility | Connection state, source provenance, timestamp and data freshness |
| Energy history | Time-series view with clear units |
| Output control | Authenticated ON/OFF request with device acknowledgement |
| Data integrity | Simulated and physical readings remain clearly distinguishable |
| Safety boundary | Low-voltage DC experimentation only |

### The intended system loop

<div align="center">

`LOW-VOLTAGE DC` → `SENSOR NODE` → `SECURE TELEMETRY` → `ENERGY WORKSPACE`  
`DEVICE ACKNOWLEDGEMENT` ← `OUTPUT CONTROL` ← `AUTHENTICATED COMMAND`

</div>

**Proposed first-release components**

- **Device:** ESP32-based controller.
- **Measurement:** INA219 current/voltage sensor module, pending exact module and circuit rating verification.
- **Application:** responsive web dashboard.
- **Backend:** planned authenticated API and persistent telemetry store.
- **Control:** command lifecycle with explicit device acknowledgement and reported physical state.

The current repository contains a static website, demo dashboard, and product/engineering documentation. The production application, backend, firmware, and physical integration remain future implementation work.

## Current experience

- Public product website explaining the platform and its safety boundary.
- Responsive dashboard with simulated voltage, current, power, and energy values.
- Demo-only load controls that change local simulation state.
- Simulated power-history chart and activity stream.
- Explicit demo labels so sample data cannot be mistaken for hardware telemetry.

[Open the website](https://imhamza86.github.io/voltix-energy-platform/) · [Open the dashboard](https://imhamza86.github.io/voltix-energy-platform/app.html)

## Engineering principles

1. **Source transparency.** Every reading must identify whether it is simulated or device-reported.
2. **Freshness over false confidence.** Timestamps, stale states, and offline states are first-class interface information.
3. **A command is not an outcome.** A physical state change is successful only after device acknowledgement.
4. **Safety before scope.** The first prototype is low-voltage DC only.
5. **Evidence over claims.** Accuracy, uptime, integrations, and readiness are not claimed without measurement and verification.

## Repository structure

```text
.
├── .github/                 # Workflows and contribution templates
├── docs/
│   ├── architecture/        # System design and boundaries
│   ├── decisions/           # Architecture decision records
│   ├── development/         # Roadmap and engineering notes
│   └── product/             # Requirements and acceptance criteria
├── site/
│   ├── app.html             # Demo dashboard
│   ├── app.js               # Client-side demo behavior
│   ├── index.html           # Public product website
│   ├── site.js              # Public-site navigation
│   └── styles.css           # Site and dashboard styling
├── CHANGELOG.md
├── CONTRIBUTING.md
├── README.md
└── SECURITY.md
```

## Project status

| Workstream | Status |
| --- | --- |
| Product direction and first-release scope | Documented |
| System architecture and transport decision | Proposed; validation pending |
| Public website | Frontend implemented |
| Dashboard | Frontend demo implemented; simulated data only |
| Authentication and production backend | Not implemented |
| ESP32 firmware | Not implemented |
| Physical hardware prototype | Not assembled |
| End-to-end telemetry and verified control | Not implemented or tested |
| Production release | Not released |

See the [engineering roadmap](docs/development/roadmap.md) for planned work.

## Safety and measurement limits

The first prototype is restricted to **low-voltage DC experimentation**. Do not connect this project to exposed household mains. Switching components, wiring, current limits, protection, enclosure, and power arrangements must be reviewed against the actual parts and operating conditions before assembly.

An INA219-based prototype is not a certified household electricity meter. Measurement accuracy depends on the specific module, shunt resistance, calibration, wiring, sampling, temperature, and load conditions. VOLTIX will not present prototype readings as billing-grade measurements.

## Development and contribution

The repository is evolving in small, reviewable steps.

1. Read the [product requirements](docs/product/requirements.md).
2. Review the [system overview](docs/architecture/system-overview.md) and [device transport ADR](docs/decisions/0001-device-transport.md).
3. Open or discuss an issue for substantial changes.
4. Keep pull requests focused and include the exact checks performed.
5. Distinguish automated/simulated verification from tests on physical hardware.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## Maintainer

**Hamja Shaikh** — project creator and current maintainer.

VOLTIX is currently developed by one maintainer. No additional team members or institutional affiliations are implied.

---

<div align="center">

**VOLTIX** · Understand energy. Control intelligently.

<sub>Built by <a href="https://github.com/Imhamza86">Hamja Shaikh</a> · Early development · 2026</sub>

</div>
