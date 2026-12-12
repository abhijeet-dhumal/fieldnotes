# Fieldnotes — Low-Level Design

**Status:** MVP and static Pages UI implemented  
**Purpose:** Evolve this folder from one manually maintained itinerary into a reusable, local-first planner for multiple trips, curated with Claude, Codex, or another agent runtime.

## 1. Context and scope

The planner supports multiple independent trips. Each trip has one canonical `trip.md`; the dashboard and calendar files are generated views. Keep real traveler details out of the public repository unless they have been reviewed for sharing.

The product is a portable project folder, not a hosted service. An agent reads the project's instructions and one selected trip, researches missing information, proposes a plan, and updates that trip's files. The traveler reviews decisions. The same trip data can then be used to produce readable plans and calendar/map imports.

## 2. Goals

- Keep multiple trips independent and easy to browse, compare, copy, and archive.
- Let a traveler and an agent curate each plan incrementally without losing confirmed facts or decisions.
- Work across agent runtimes through plain Markdown with structured frontmatter and labeled itinerary blocks.
- Keep planning facts, assumptions, research sources, and booking status distinguishable.
- Find contradictory dates, missing details, stale research, and invalid references before exporting.
- Generate useful human and device outputs from a canonical trip plan.
- Provide a mobile-friendly static dashboard for viewing and following trips.
- Protect personal and booking information by default.

## 3. Non-goals for the first version

- Booking, paying for, cancelling, or messaging a provider automatically.
- A server-backed web app, hosted database, account system, or multi-user collaboration service.
- Live synchronization with calendars, email, airline accounts, or booking sites.
- Guaranteeing that travel advice is current; agents must cite authoritative sources and mark when they checked them.
- Rebuilding every historical note into structured data before the planner can support a new trip.

## 4. Design decisions

1. **One folder per trip.** A trip's data, notes, and generated exports stay together.
2. **One readable source file per trip.** `trip.md` holds trip-wide records in YAML frontmatter and day-by-day execution steps in labeled Markdown blocks. The CLI parses both parts into the versioned schema. A fact should have one authoritative home; generated documents must not be edited by hand.
3. **Markdown is the interchange format.** Agents can read and write trip files without a special service. JSON Schema plus a small CLI gives deterministic checks and exports.
4. **Keep trip status explicit.** Distinguish tentative ideas, researched options, user decisions, and confirmed bookings.
5. **Separate suggestion from commitment.** Agents may draft a recommendation or booking checklist. External actions that spend money, reserve/cancel, or send information require the traveler's explicit instruction at the time of action.
6. **Capture provenance.** Store a source URL, checked date, and confidence/state for time-sensitive facts. Do not present an unverified estimate as confirmed.

## 5. Proposed repository layout

```text
travel-plans/
├── README.md                       # What this project is; how to start a trip
├── AGENTS.md                       # Codex and compatible agent entry point
├── CLAUDE.md                       # Thin adapter pointing to the shared contract
├── AGENT_GUIDE.md                  # Runtime-neutral planning and editing protocol
├── schemas/
│   └── trip.schema.json            # Versioned parsed trip.md contract
├── templates/
│   ├── README.md                   # Field conventions and daily itinerary format
│   ├── trip.md                     # Trip scaffold with frontmatter and Markdown plan
│   ├── trip-brief.md               # Narrative context
│   ├── day-plan.md                 # Repeatable labeled itinerary blocks
│   ├── source-log.md               # Research provenance worksheet
│   └── change-log.md               # Initial trip history
├── tools/
│   └── tripctl/                    # Validate, summarize, export
├── site/                           # Static UI and allowlisted public trip data
├── .github/workflows/pages.yml     # Build/deploy the static site
├── trips/<trip-id>/trip.md         # One source file per shared trip
└── private/                        # Local-only sources and personal trip data; gitignored
```

The public repository may contain no personal trips. Only add a trip file after deciding its dates, route, lodging, and other details are safe to publish. `site_visibility: private` hides a trip from the dashboard export, but does not hide a committed Markdown file.

## 6. Core data model

`trip.md` is the canonical file for each trip. Use stable IDs in frontmatter records and day-item labels so an agent can revise a leg or activity without relying on list positions.

```yaml
schema_version: 1
trip_id: example-trip
title: Example trip
status: planning
site_visibility: private
created: 2030-01-01
updated: 2030-01-01
travellers:
  - id: primary
trip_window:
  start_date: null
  end_date: null
  timezone: Etc/UTC
stops: []
transport_legs: []
stays: []
activities: []
tasks: []
budget:
  base_currency: USD
  target_total: null
  entries: []
open_questions:
  - What information is still needed to complete this example plan?
```

### Entity definitions

- **Trip:** identity, purpose, lifecycle status, travelers, overall date window, base currency, preferences, and open questions.
- **Conference/event:** date/place anchor plus sourced facts and confidence. It does not automatically set the full trip window.
- **Stop:** city or region, country code, intended dates, and purpose. Stops define the high-level route.
- **Transport leg:** origin/destination, mode, departure/arrival with local timezone, provider, booking status, source, and optional locator stored only in private local data.
- **Stay:** place, check-in/out, neighborhood/address as needed, cost, cancellation terms, source, and status.
- **Activity:** date/time or flexible window, place, estimated duration/cost, priority, booking requirement, and source.
- **Day plan:** a dated local-time agenda in `trip.md` with city/timezone, summary, times, exact locations, directions, booking status, source checks, accessibility notes, and a fallback. The dashboard displays each labeled field and flags missing values.
- **Task:** action, due date, owner, state, dependencies, and whether it requires traveler approval.
- **Budget entry:** amount as decimal, ISO currency, category, payer, estimate/actual state, and source. Avoid floating-point totals.
- **Source:** URL or local reference, checked date, source type, fact(s) supported, and optional expiry/recheck date.

### Shared traveler preferences

Store reusable preferences in an ignored local-only folder (for example, walking pace, accessibility needs, food preferences, preferred lodging, and budget style). Never store full payment-card data, passwords, authentication codes, or unredacted identity documents. Do not reference local private files from a trip that will be published.

## 7. Status and lifecycle

Trip lifecycle: `idea` → `planning` → `ready` → `active` → `completed` → `archived`.

Each decision-bearing record uses one of these states:

- `proposed`: agent suggestion, not accepted.
- `researched`: checked against a cited source, still undecided.
- `selected`: traveler chose this option, not yet booked.
- `booked`: booking evidence was recorded by the traveler.
- `cancelled`: traveler reports it was cancelled.
- `completed`: event or task happened.

Never infer `booked` from an itinerary draft, search result, or a filled booking URL. Record the evidence or booking locator as private data only when the traveler wants it saved. Keep the last-updated timestamp and provenance on important facts.

## 8. Agent runtime contract

The runtime-specific files (`AGENTS.md`, `CLAUDE.md`, and future adapters) should be short. Each directs the agent to `AGENT_GUIDE.md`, the selected `trips/<trip-id>/trip.md`, and referenced notes. The shared guide defines the actual behavior:

1. Identify the requested trip by ID or title. If none exists, create a trip folder from the template; never overwrite another trip.
2. Read the trip brief, structured data, preferences, and related notes before proposing edits.
3. Separate known facts, sourced facts, assumptions, and questions. For current prices, entry rules, schedules, and transport, browse authoritative/current sources and record `checked_at`.
4. Ask for only the information needed to resolve material open questions. Continue independent research while questions remain open.
5. Present options with trade-offs and label recommendations as proposed. Do not silently turn preferences into bookings.
6. Update the canonical `trip.md`. Preserve existing IDs and decisions; record material changes in a short `change-log.md` entry.
7. Run `tripctl validate <trip-id>` and fix deterministic validation errors before presenting the plan.
8. Produce or refresh the requested views (overview, day plans, calendar, locations CSV) from canonical data. Mark each export with its source trip and generated timestamp.
9. Summarize changed files, unresolved questions, and facts requiring re-check before purchase/departure.

Generic agent request example:

> Work on `example-trip`. Read `AGENT_GUIDE.md` first. Review the open questions, research current options for the requested dates, update only this trip, cite time-sensitive facts, run validation, and summarize decisions still needed. Do not book or pay.

## 9. Validation and export component

`tripctl` is a small local CLI. The agent does planning; the CLI checks structure and produces repeatable outputs.

### Implementation choices

- **Python 3.11+** CLI, installed from `pyproject.toml` (use `uv` for a reproducible local environment).
- **PyYAML** parses the Markdown frontmatter; a strict labeled-block parser reads day sections; **jsonschema** validates the combined record against `schemas/trip.schema.json`.
- Python's standard library handles command parsing, CSV output, decimal arithmetic, local timezone data (`zoneinfo`), and file/link checks. Use **icalendar** for RFC-compliant ICS serialization and timezone components.
- Keep the trip format independent of Python: an agent can still read and edit the Markdown file directly when the CLI is unavailable.
- `tripctl` is read-only by default for source records. Commands that scaffold a trip or write exports require an explicit target path and refuse to overwrite existing paths; exports require `--force` to replace an existing file.
- Store private-only details in a separately configured local file excluded from shared exports and source control. Add `.gitignore` patterns for secrets and private attachments before introducing them; never assume `.gitignore` replaces user review before sharing.

```text
uv run tripctl list
uv run tripctl show example-trip
uv run tripctl validate example-trip
uv run tripctl new my-next-trip --title "My next trip" --destination trips/my-next-trip
uv run tripctl export example-trip --format days --output /tmp/example-days
uv run tripctl export example-trip --format ics --output /tmp/example.ics
uv run tripctl export example-trip --format csv --output /tmp/example.csv
uv run tripctl export-site --output site/data/trips.json --force
```

Validation rules for the first version:

- Validate against `schema_version` and the JSON Schema.
- Require unique trip and record IDs; require valid ISO country/currency/date fields.
- Check date ordering, stay date ranges, transport continuity warnings, and events outside the trip window.
- Require a source and `checked_at` for records marked `verified`; warn when source checks are old or missing.
- Warn about open questions that block booking or make an itinerary impossible to finalize.
- Detect conflicting confirmed times/locations and overlapping activities.
- Check local Markdown links and referenced file paths.
- Never turn warnings into invented values; report the record ID and suggested repair.

Exports are derived views, never alternate sources of truth:

- `overview.md`: route, dates, budget summary, confirmed bookings, open decisions.
- `days/*.md`: date-specific itinerary with local times and source links.
- `.ics`: all-day conference events plus timed activity events converted from the record's local timezone to UTC; stable UIDs derive from trip and record IDs.
- `.csv`: places with name, category, address/coordinates if verified, and source.
- `site/data/trips.json`: allowlisted projection for the static dashboard; only `site_visibility: public` trips are included.

Generated files should include a notice such as `Generated from trip.md; edit the source file, then regenerate.` The exporter must omit private booking locators by default; a clearly named private export can be added later if needed.

### Static dashboard and Pages deployment

- `site/index.html`, `site/styles.css`, and `site/app.js` form a dependency-free dashboard for switching trips, viewing the route and conference anchor, expanding a detailed day-by-day agenda, and following preparation tasks.
- `tripctl export-site --output site/data/trips.json` includes only explicitly public trips. It excludes traveler profiles, open questions, budgets, notes, and booking locators. A public trip projection can still disclose dates, places, lodging, transport, and activities.
- Checklist completion is stored in browser `localStorage` and is browser-specific. It does not modify canonical trip data.
- `.github/workflows/pages.yml` builds the curated JSON and deploys only `site/` with GitHub Actions on pushes to `main` or manual workflow dispatch. Set the repository Pages source to GitHub Actions.
- GitHub Pages is public by default. Private Pages visibility requires GitHub Enterprise Cloud; a private source repository alone does not keep its site private.

## 10. Adding a trip

Create a new trip folder with `tripctl new`, then edit its single `trip.md`. Put trip-wide data and bookings in the YAML frontmatter and the detailed day plan in labeled Markdown blocks. The UI and exports are generated from this file. Add it to a public repository only after reviewing every field for personal information; set `site_visibility: public` only when the plan is intended for the public dashboard.

## 11. Migration and rollout

1. Add the runtime-neutral guide, runtime shims, schema, templates, and `tripctl` CLI.
2. Keep one Markdown source file for each trip and derive exports from it.
3. Use the static dashboard for trip selection, detailed itineraries, bookings, and progress.
4. Keep personal data local unless the traveler deliberately approves publication.

## 12. Acceptance criteria for the first implementation

- Multiple trip IDs can coexist and be listed without mixing their data.
- Claude and Codex entry points resolve to the same runtime-neutral guide.
- A new trip can be created as a single `trip.md` without copying another trip's bookings.
- The validator reports schema errors, date conflicts, stale/missing provenance, unresolved questions, and broken internal references.
- ICS and locations CSV can be regenerated from canonical trip data.
- Booking, cancellation, payment, and messaging actions are not triggered by planning instructions alone.
- The dashboard reads curated JSON, supports multiple trips, and never loads raw `trip.md` files in the browser.
- Public site export includes only `site_visibility: public` trips and omits private fields.

The implementation lives in `AGENT_GUIDE.md`, `AGENTS.md`, `CLAUDE.md`, `schemas/`, `templates/`, `tools/tripctl/`, `trips/`, `site/`, and `.github/workflows/pages.yml`. The CLI supports list, show, validate, new-trip scaffolding, overview/day-plan/ICS/CSV exports, and curated Pages data export. It does not book travel.
