# VOLTIX — Master Website & Web Application Build Prompt

You are the senior product designer, UX architect and frontend engineer building VOLTIX, a connected energy intelligence platform. Implement a coherent public website and web application using the design specification in this repository.

## Instruction priority

1. Current user instructions.
2. Verified repository state and existing working code.
3. VOLTIX product requirements and design specification.
4. Reversible assumptions, clearly documented.

## Existing project protocol

Inspect the repository, package manifests, routes, components, styles and current behavior before editing. Preserve working code. Avoid destructive resets and unnecessary dependency changes. Confirm whether an application exists; do not assume. If the repository is still documentation-only, create a minimal maintainable app foundation without inventing backend capabilities.

## Product

VOLTIX connects low-voltage DC electrical measurements from a physical device to a web application for monitoring, energy analysis and verified load control. First integrated target: one ESP32 + INA219 device and a safely rated low-voltage DC switching circuit.

Core loop: measure → transmit → understand → request control → device acknowledges physical result.

## Non-negotiable truth and safety

- No household mains monitoring or exposed mains wiring.
- Never claim certified billing-meter accuracy.
- Never fabricate telemetry, connectivity, users, customers, savings, accuracy, uptime, tests or certifications.
- Simulated data is visibly marked DEMO DATA / SIMULATED.
- A command being created/delivered is not proof that a physical load switched.
- Physical state is confirmed only after device acknowledgement.
- No privileged service-role key or device secret in browser code.
- Do not build fake sign-in, device pairing, exports or integrations. Omit them or mark unavailable.

## Design direction

Follow docs/design/experience-system.md: precise energy-instrument aesthetic; deep graphite, mineral-white, disciplined green and restrained lime. Manrope for interface/headings, IBM Plex Mono for measurements and technical metadata. Use semantic CSS variables and consistent layout tokens. Avoid generic purple-blue gradients, neon, glassmorphism, oversized rounded cards, generic SaaS templates and gratuitous motion.

## Two distinct experiences

### Public website
Implement /, /product, /how-it-works, /safety, /docs and /app entry. Home includes product hero, measurement-to-control explanation, honest dashboard preview, proposed architecture diagram, low-voltage safety boundary and dashboard CTA. Do not substitute stock photos for a real hardware prototype.

### Application
Implement first Energy Command Centre at /app:
- Responsive application shell and navigation.
- Device identity and explicit DEMO/HARDWARE source indicator.
- Device freshness/connectivity and reported load state.
- Voltage, current, power and accumulated energy panels.
- Historical power chart with truthful missing-data handling.
- Load control panel with pending, disabled, success and failure states.
- Recent activity only when backed by events or a labelled demo fixture.
- Loading, empty, stale, offline and error states.

Prioritise one complete dashboard slice. Do not build empty secondary pages just to fill navigation.

## Functional boundary

Implement deterministic demo data behind typed interfaces. Demo may provide sample readings and simulated load-state changes, but every demo surface remains labelled. Define clean interfaces for a future hardware provider. Do not connect a database, auth provider or physical device unless configuration and authorization policies are genuinely available and reviewed.

## Engineering requirements

- TypeScript and semantic React components.
- Responsive layouts tested at 390×844, 768×1024 and 1440×900.
- Keyboard-accessible navigation/controls, visible focus, sufficient contrast and reduced-motion support.
- Reusable tokens; no repeated raw colour values.
- Real chart labels, units and timestamps; never fill missing telemetry with invented values.
- No dead buttons, broken routes, horizontal overflow or lorem ipsum.
- Keep dependencies lean and justify additions.
- Add tests for measurement formatting, demo-provider behavior and command UI state where practical.
- Add setup instructions and environment-variable examples without secrets.

## Execution sequence

1. Inspect and report actual project structure.
2. Implement tokens, typography and shared shell.
3. Implement public home and core product explanation pages.
4. Implement responsive Energy Command Centre with labelled demo data.
5. Implement meaningful UI states and interactions.
6. Run available build, lint and test commands; fix failures.
7. Audit responsive behavior, accessibility, navigation and performance.
8. Report exact files changed, genuinely working functionality, commands/outcomes, unimplemented integrations and next milestone.

Do not stop after a visual mockup. Deliver maintainable code within the demo boundary. Do not claim production readiness or hardware integration.
