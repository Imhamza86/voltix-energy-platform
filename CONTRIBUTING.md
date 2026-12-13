# Contributing to VOLTIX

Correctness, clarity, safety and maintainability matter more than feature count.

## Workflow

1. Check existing issues and pull requests.
2. Agree on scope and acceptance criteria before substantial work.
3. Use branches named `feature/...`, `fix/...`, `docs/...`, `test/...` or `chore/...`.
4. Keep `main` releasable and avoid unrelated changes.
5. Use concise conventional commits, e.g. `feat(web): add device overview` or `fix(api): reject expired commands`.

## Pull requests

Explain why the change is needed, what changed, exact tests and outcomes, screenshots for meaningful UI work, hardware setup for physical tests, documentation updates and known limitations. Never claim a test passed unless it was run. Distinguish simulated tests from physical hardware tests.

## Engineering expectations

- Inspect existing code and preserve behaviour.
- Validate untrusted input at system boundaries.
- Keep secrets out of source control and logs.
- Prefer explicit types and small testable modules.
- Test calculations, state transitions and error paths.
- Maintain accessible keyboard interaction and responsive layouts.
- Record architectural changes as ADRs.
- Never present simulated readings as physical measurements.

## Hardware safety

The initial prototype is limited to low-voltage DC. Do not connect it to exposed household mains. Verify board, sensor, load and switching-component ratings before wiring or powering the circuit.

## Issue reports

Include reproduction steps, expected and actual behaviour, environment and redacted logs. Never post credentials, Wi-Fi passwords, device secrets or personal data.