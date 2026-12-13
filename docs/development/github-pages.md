# VOLTIX — GitHub Pages deployment

## Hosting model

The first VOLTIX web experience is a static HTML, CSS and JavaScript site in `site/`. It is deployed by GitHub Actions using the official Pages artifact and deployment actions. No Lovable account, build server, Node runtime or external frontend host is required.

The public website is `site/index.html`; the Energy Command Centre demo is `site/app.html`. Assets use relative paths so the site works at the project URL `https://<owner>.github.io/<repository>/`. VOLTIX's source repository is intentionally public so development, issues, pull requests and GitHub Pages can live in one transparent project.

## Deploy workflow

Workflow: `.github/workflows/pages.yml`

It runs when files under `site/` or the workflow itself change on `main`, and can also be started manually. It uploads only the `site/` directory as the Pages artifact.

Before the first deployment:

1. Open repository Settings → Pages.
2. Under Build and deployment, set Source to **GitHub Actions**.
3. Keep the repository visibility set to **Public**. This is the intended VOLTIX development model and supports GitHub Pages on GitHub Free personal accounts.
4. Merge the approved site implementation into `main`; the workflow will deploy automatically.

Both the source repository and the published website are intended to be public. Do not switch this repository to private; doing so can disable Pages availability on a GitHub Free personal account.

## Current functionality

- Public product landing page with responsive navigation and product explanation.
- Energy Command Centre with responsive layout, metric panels, sample chart, time-range controls, local theme switch and demo load toggle.
- Demo telemetry is generated in the browser and visibly labelled SIMULATED / DEMO.
- Load controls modify only local demo state. They do not communicate with physical hardware.
- No backend, authentication, database, physical device, telemetry ingestion or real switching is implemented.

## Local preview

Open `site/index.html` in a browser for the public website and `site/app.html` for the demo dashboard. No build step or package installation is required.

## Next integration boundary

Keep the UI data source behind a provider interface when backend integration begins. A real device mode must be introduced only after authenticated telemetry, device ownership, command expiry/replay protection and device acknowledgement are implemented and tested. Never place privileged service credentials in the browser.
