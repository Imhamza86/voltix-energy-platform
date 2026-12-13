# Security Policy

## Scope

VOLTIX is an early-stage project. It is not represented as production-ready or independently security-audited. Sensitive areas include account authorization, device provisioning, telemetry ingestion, command execution, secret storage, database access policies and firmware networking.

## Reporting a vulnerability

Do not publish exploitable vulnerabilities, credentials or device secrets in a public issue. Use GitHub's private vulnerability reporting feature if enabled for this repository. If unavailable, request a private contact route without posting exploit details publicly. Include the affected component, impact, reproduction information and suggested mitigation.

## Security expectations

- Never commit API keys, service-role keys, device credentials, Wi-Fi passwords or private certificates.
- Never embed privileged backend credentials in browser code or firmware.
- Enforce device ownership and user authorization server-side.
- Validate telemetry and command payloads.
- Use unique, revocable device credentials.
- Expire commands and prevent acknowledged commands from being replayed.
- Redact secrets from logs and diagnostics.
- Use low-voltage DC only for the initial hardware prototype.

## Status

No security certification, penetration test or production security guarantee is claimed.