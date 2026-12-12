---
name: travel-planner
description: Use when working in this personal travel planner repository, including selecting trips, understanding the Markdown data model, managing multiple trip folders, validating plans, or generating dashboard and calendar exports.
---

# Travel planner project workflow

This repository is a local-first workspace for planning multiple trips with Claude, Codex, or another agent runtime. Each trip is independent. `trips/<trip-id>/trip.md` is canonical; the site JSON and calendar exports are generated views.

## Start every task

1. Read [`AGENT_GUIDE.md`](../../../AGENT_GUIDE.md). It is the policy source for privacy, approvals, trip scope, validation, and publishing.
2. Identify the exact trip ID or IDs the user named. Use `uv run tripctl list` if needed. Do not merge facts or assumptions between trips.
3. For each selected trip, read `trip.md`, `brief.md`, and `research.md` before editing. Check its `change-log.md` when you need recent decisions.
4. Load the specialized skill when applicable: [`trip-planning`](../trip-planning/SKILL.md) for full itinerary work; [`booking-reconciliation`](../booking-reconciliation/SKILL.md) for confirmed reservations and calendar imports.

## Repository map

- `trips/<trip-id>/`: independent trip source files and generated per-trip export folders.
- `templates/`: schema conventions and the labeled Markdown format used by `tripctl` and the dashboard.
- `schemas/trip.schema.json`: validation contract for trip data.
- `tools/tripctl/`: parser, validator, and export commands.
- `site/`: static dashboard. `site/data/trips.json` is generated; do not edit it by hand.
- `1_prep/`, `2_reference/`, `3_daily/`, `exports/`, and root archives: legacy or supplied source material. Treat them as evidence, not as a second source of truth.

## Common commands

Run from the repository root:

```sh
uv run tripctl list
uv run tripctl show <trip-id>
uv run tripctl validate <trip-id>
uv run tripctl new <trip-id> --title "Trip title" --destination trips/<trip-id>
uv run tripctl export <trip-id> --format overview --output /tmp/<trip-id>-overview.md
uv run tripctl export <trip-id> --format days --output /tmp/<trip-id>-days
uv run tripctl export <trip-id> --format ics --output /tmp/<trip-id>.ics
uv run tripctl export <trip-id> --format csv --output /tmp/<trip-id>-locations.csv
uv run tripctl export-site --output site/data/trips.json --force
```

`tripctl new` refuses to overwrite an existing trip. It creates only `trip.md`; companion notes and export folders are optional. If `uv` is unavailable but the project virtualenv exists, use `.venv/bin/python -m tools.tripctl.tripctl <command> ...`.

## Multiple-trip rules

- Use a distinct lowercase, hyphenated ID for every trip, such as `example-trip-2027`.
- Keep plans, bookings, budgets, and open questions under that trip's own directory.
- Edit shared templates or project instructions only when requested; otherwise keep changes within the selected trip.
- Generate a site export only from canonical trip files. Only `site_visibility: public` trips are included. Public trips expose trip dates, routes, lodging, and itinerary details even though the exporter uses an allowlist.
- The dashboard stores checklist and navigation state in the visitor's browser; it does not write those changes back into trip files or sync them between devices.

## Finish

Follow `AGENT_GUIDE.md`: validate each changed trip when the CLI is available, report warnings without inventing values to silence them, regenerate only requested exports, record material changes in that trip's `change-log.md`, and summarize unresolved traveler decisions. Never spend money, make or cancel reservations, or message a provider without explicit user authorization.
