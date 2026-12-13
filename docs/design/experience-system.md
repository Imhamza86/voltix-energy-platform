# VOLTIX — Website & Application Experience System

**Version:** 0.1 design baseline  
**Status:** Proposed; implementation not started  
**Product:** Connected energy intelligence for low-voltage DC monitoring and verified device control

## 1. Product direction

**Positioning:** VOLTIX makes electrical activity understandable and controllable.

The first release connects one low-voltage DC monitoring device to a web application. It measures voltage and current, calculates power and accumulated energy, shows data freshness, and lets an authorised user request a physical load-state change.

**Primary audience:** makers, students, small equipment operators and early adopters monitoring one low-voltage DC circuit.  
**Secondary audience:** developers and hardware enthusiasts evaluating the device-to-cloud workflow.

**Primary journey:** visitor understands the product → explores the measurement/control loop → opens the dashboard → selects a demo or connected device → inspects readings and freshness → requests a load action → sees the device-reported outcome.

### Product truth rules

- Demo values are visibly labelled DEMO DATA or SIMULATED.
- Never imply a demo device is physically online.
- Command sent is not equivalent to load switched.
- A physical action is successful only after device acknowledgement.
- MVP scope is low-voltage DC only; it is not a certified billing meter.
- No invented customers, testimonials, savings, accuracy percentages, uptime or certifications.

## 2. Creative direction — The energy instrument

VOLTIX should feel like precise modern electrical instrumentation translated into software: calm, confident, information-dense where useful, and exceptionally legible.

The visual language uses deep graphite, warm mineral-white, disciplined green and restrained lime for live/active emphasis. Charts should look analytical, not decorative. Large values, careful alignment, thin rules and compact technical labels establish credibility.

Avoid generic purple-blue gradients, neon glow, glassmorphism, oversized rounded cards, random 3D blobs, fake AI badges, meaningless gauges and excessive animation.

## 3. Brand and design tokens

### Palette

| Token | HEX | Role |
|---|---|---|
| ink | #111A1D | Dark canvas |
| ink-raised | #1A272A | Dark surfaces |
| ink-elevated | #223235 | Raised dark panels |
| paper | #F3F5F0 | Light canvas |
| white | #FFFFFF | Light surfaces |
| mist | #E7ECE6 | Light inset |
| text-dark | #172321 | Light-theme text |
| text-light | #EDF3EE | Dark-theme text |
| muted-dark | #64736D | Secondary light text |
| muted-light | #A6B4AE | Secondary dark text |
| green | #24745C | Brand action / stable state |
| green-deep | #185541 | Hover / pressed |
| lime | #C6EF73 | Live marker / selected accent |
| border-light | #D8E0D8 | Light borders |
| border-dark | #344447 | Dark borders |
| warning | #B77924 | Stale / warning |
| danger | #C34E49 | Failure |
| info | #477C9B | Informational state |

**Theme behavior:** public site defaults to mineral-paper with deep-ink hero/footer sections. Application defaults to dark instrument theme and offers light theme. Theme preference is local until real account preferences exist. Do not mechanically invert semantic colours. Status always includes text/icon as well as colour. Check WCAG AA contrast for text, controls, focus and chart labels.

### Typography

- **Manrope:** headings, body, navigation and UI labels. Weights 400, 500, 600, 700.
- **IBM Plex Mono:** measurements, units, timestamps, device IDs and technical metadata. Weights 400, 500, 600.
- Fallbacks: Arial/sans-serif; ui-monospace, SFMono-Regular, Consolas, monospace.

| Role | Desktop | Mobile | Weight / line height |
|---|---:|---:|---|
| Marketing display | 56–68px | 38–44px | 600 / 1.02 |
| Page heading | 32–40px | 28–32px | 600 / 1.12 |
| Section heading | 22–28px | 20–24px | 600 / 1.2 |
| Body | 15–17px | 14–16px | 400 / 1.55 |
| UI label | 12–13px | 12px | 600 / 1.35 |
| Measurement | 34–48px | 30–38px | Mono 500 / 1.0 |
| Metadata | 11–13px | 11–12px | Mono 400 / 1.4 |

Use uppercase only for short instrument labels. Avoid long all-caps text.

### Layout

- 4px spacing base; scale 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.
- Marketing max-width 1200px; hero visual may reach 1320px.
- App max-width 1440px; desktop sidebar 232px.
- Gutters: desktop 40px, tablet 28px, mobile 18–20px.
- Breakpoints: 640px, 768px, 1024px, 1280px.
- Radius: 10px standard, 14px major surfaces, 6px compact controls.
- Thin visible borders; rare low-contrast shadows.
- 12-column grids on wide layouts; intentional stacking on mobile.

## 4. Public website

Routes: /, /product, /how-it-works, /safety, /docs, /app. Add /privacy only when there is a truthful privacy notice appropriate to actual data collection.

### Home page

1. **Header:** VOLTIX wordmark; Product, How it works, Safety, Docs; primary CTA Open dashboard. Mobile menu must have focus/close behavior.
2. **Hero:** eyebrow CONNECTED ENERGY INTELLIGENCE. Headline: **See what your energy is doing.** Copy: “Monitor voltage, current and energy. Understand device activity. Control a low-voltage DC load from one connected workspace.” CTAs Explore the dashboard / How it works. Visual: custom composition of an abstract ESP32/INA219 board silhouette linked to a cropped app panel. Do not imply a finished enclosure or actual telemetry.
3. **Measurement strip:** Voltage, Current, Power, Energy. Any sample values carry DEMO DATA label.
4. **Three-step loop:** Measure → Understand → Control, each with concise copy and a line illustration.
5. **Dashboard preview:** actual app screenshot when implemented; otherwise mark as design preview.
6. **Built for clarity:** data freshness, measurement provenance, acknowledged control, low-voltage-first scope.
7. **Architecture diagram:** DC circuit → sensor → ESP32 → secure HTTPS → backend → dashboard. Label proposed until implemented.
8. **Safety note:** low-voltage DC prototype only; no household mains; not a certified billing meter.
9. **Closing CTA:** Make your energy visible. Open dashboard.
10. **Footer:** brand statement, navigation, docs/repository link and honest project status.

### Product page

Hero: “One connected view of electrical activity.” Explain voltage/current/power/energy and units; command lifecycle (requested → delivered → acknowledged/rejected/expired); device freshness; demo versus hardware; scope and safety boundary.

### How it works

Explain six stages: DC load, sensor, ESP32, HTTPS transport, backend persistence, browser realtime. Separate telemetry flow from command flow. Explain why acknowledgement is required. Use a lightweight SVG diagram, not WebGL. Mark proposed architecture until built and verified.

### Safety

State low-voltage DC only; no exposed household mains; verify component ratings; measurement accuracy depends on module, shunt, calibration, wiring and sampling; not a certified electricity meter. Do not publish wiring instructions until exact components and ratings are confirmed.

## 5. Web application

Routes: /app (Energy Command Centre), /app/devices, /app/history, /app/commands, /app/settings. Add /app/sign-in only when real authentication exists. First implementation should prioritise one complete dashboard, not empty sidebar pages.

### Desktop shell

- 232px deep-ink sidebar with wordmark, primary navigation, selected-device context and settings.
- Topbar with page title, source badge (DEMO or HARDWARE), freshness, theme control and account entry only if real auth exists.
- Main content uses 12-column grid with aligned panel edges.
- Page title Energy overview, selected device and last-updated timestamp.

### Energy Command Centre

1. **Header:** Energy overview, selected device, source badge, last updated.
2. **Device state band:** Online / Stale / Offline / Demo, last seen and reported load state. Never use a green dot alone.
3. **Four measurement panels:** Voltage (V), Current (A), Power (W), Energy (Wh). Show value, unit, context and timestamp/provenance. Use em dash for unavailable values, not invented zeroes.
4. **Power history:** line chart with 1h / 6h / 24h / 7d only when data supports the range. Tooltip has timestamp, value, source. Missing intervals remain missing.
5. **Load control:** reported state, ON/OFF actions, pending state, command status and confirmation where appropriate. Disable when offline/stale or a prior command is pending. Demo actions only change simulated state and remain labelled.
6. **Recent activity:** only real events or clearly labelled demo fixtures.
7. **Technical detail drawer:** device ID, firmware, sensor, sample interval and signal metadata only when known.

### Secondary views

- Devices: honest empty state “No device connected yet”; explain registration; offer demo dashboard if provisioning is not implemented.
- History: date range and metric selector; meaningful no-data state; export only if implemented.
- Commands: lifecycle timeline; pending, expired and failed are distinct.
- Settings: local theme/UI preferences; account/security controls only when backed by real auth.

## 6. Components and interactions

Components: BrandWordmark, PublicHeader, MobileNavigation, PublicFooter, AppShell, AppSidebar, AppTopbar, Breadcrumbs, SourceBadge, ConnectionStatus, MetricPanel, TimeRangeSelector, PowerHistoryChart, LoadControl, CommandTimelineItem, EmptyState, ErrorState, LoadingSkeleton, StaleDataNotice, OfflineBanner, DeviceSelector, ThemeToggle, ConfirmationDialog, Toast.

Every control defines default, hover, active, focus-visible, disabled and loading states. Inputs add validation/error. Async actions add pending/success/failure. Never optimistically present requested physical state as confirmed.

### Data visualisation

Use a clean Cartesian power line/area chart, minimal gridlines, legible ticks, real units and timestamps. Brand green for primary series, amber for stale/threshold annotations, blue for secondary comparison. No decorative chart gradients. Never fill gaps with fake values. No-data state is explanatory, not a flat zero line. Mobile chart reduces tick density while preserving accessible data inspection.

### Icons and media

Use Lucide consistently, 1.75px stroke, 18px controls and 20–22px navigation. Important controls retain text labels. Use custom SVG line diagrams for system flow. Hero imagery is a composed product illustration or real app screenshot, never generic stock photography. Hardware photos must show the actual assembled prototype and be captioned accurately.

### Motion

- Route/content transition: 140–180ms opacity and 4px translate.
- Button feedback: 100–140ms.
- Panel reveal: 180–240ms, one-time.
- Telemetry value update: subtle crossfade, no flashing/rolling odometer.
- Live indicator may pulse only when genuinely connected.
- Chart range transition: 160–220ms.
- Respect prefers-reduced-motion; disable nonessential transitions and ambient animation.
- No scroll-jacking, large parallax, autoplay video or WebGL.

## 7. Responsive behavior

**Mobile 360–639px:** public header collapses; hero stacks; CTAs become full width when useful. App uses bottom navigation for Overview, Devices, History, Activity; settings in topbar/menu. Metrics are 2×2, collapsing to one column if values clip. Chart and controls stack. Touch targets minimum 44px. No accidental horizontal overflow.

**Tablet 640–1023px:** public 8-column layout; app sidebar collapses to accessible drawer or labelled icon rail; metrics 2×2; chart full width.

**Desktop 1024px+:** full sidebar and 12-column dashboard; chart 7–8 columns, control/activity use remaining space. At 1440×900, key metrics should be visible without excessive scrolling.

## 8. Technical guidance and demo boundary

Recommended implementation: TypeScript React; Next.js if public routes, app routes and server rendering should share one codebase; Tailwind with semantic CSS variables; Lucide React; Recharts or similarly lightweight chart library when chart implementation begins. Define typed TelemetrySample, DeviceStatus, DeviceSource and DeviceCommand. Separate DemoDeviceProvider from future HardwareDeviceProvider. Keep privileged backend credentials server-side. Supabase Auth/Postgres/Realtime are proposed choices, not provisioned services. Do not enable a database or deploy before schemas, policies, secrets and ownership rules are reviewed.

| Feature | Design prototype | Integrated requirement |
|---|---|---|
| Marketing pages | Static real copy | Static |
| Dashboard shell | Working navigation/layout | Same |
| Demo metrics | Deterministic, labelled simulation | Isolated from hardware |
| History chart | Labelled demo dataset | Persisted telemetry |
| Theme | Local preference | Optional account sync |
| Load switch | Simulated state only | Authenticated command + device acknowledgement |
| Online state | Demo state only | Derived from last-seen telemetry |
| Sign-in | Not shown as live | Real auth/authorization |
| Provisioning | Explanatory UI only | Secure backend/device credential flow |

## 9. Quality gate

- First viewport explains VOLTIX and gives a meaningful next action.
- Public website and application are related but structurally distinct.
- No fake metrics, customers, savings, accuracy claims or hardware claims.
- Demo cannot be confused with hardware mode.
- Every button/link works or is clearly disabled/absent.
- Check 390×844, 768×1024 and 1440×900.
- No overflow, clipping, broken focus or unreadable chart labels.
- Keyboard navigation, reduced motion and contrast are checked.
- No secrets in frontend or repository.
- Tests/build checks are reported only after actually run.
- Backend, authentication, physical switching and sensor readings are not claimed until verified.

## 10. Implementation order

1. Tokens, typography and contrast.
2. Public/app shells and navigation.
3. Marketing home and product explanation pages.
4. Dashboard shell with labelled deterministic demo provider.
5. Measurement panels and responsive history chart.
6. Demo-only load control and command feedback.
7. Honest device/history/command empty states.
8. Backend contracts, schema, auth and RLS review.
9. Real telemetry and command integration.
10. Hardware verification and responsive/accessibility/performance audit.
