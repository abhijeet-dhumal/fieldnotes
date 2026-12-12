# Agent guide

This repository is a local-first personal travel planner. Each directory under `trips/` is an independent trip. `trip.md` is its source of truth: YAML frontmatter holds trip-wide facts and labeled Markdown day blocks hold the itinerary. Exports are generated views.

## Before editing

1. Read this guide and the selected trip's `trip.md`, `brief.md`, and `research.md`.
2. Work only in the requested trip directory unless the user asks to edit shared templates or preferences.
3. Never copy another trip's route, prices, bookings, or assumptions without asking whether they still apply.
4. Protect personal data. Never write payment-card numbers, passwords, one-time codes, or unredacted identity documents into this project. Do not include booking locators or private contact details in generated exports.

## Planning rules

- Separate known facts, sourced facts, assumptions, suggestions, selections, and confirmed bookings.
- For changing information (entry rules, event details, fares, schedules, operating hours), consult an authoritative current source. Record its URL and `checked_at` date in the relevant record's `sources`.
- Keep unresolved decisions in `open_questions`; do not infer missing dates or preferences.
- Use stable IDs for stops, transport legs, stays, activities, tasks, and budget entries. Preserve IDs when editing a record.
- Keep the complete day-by-day itinerary in the labeled Markdown blocks in `trip.md`. Use the exact labels in `templates/day-plan.md`; the dashboard renders those fields. The schema validates the parsed plan.
- Use ISO dates, ISO currency codes, and local timezones for timed events.
- `booked` means the traveler has confirmed a booking. A recommendation, search result, or draft does not count.
- Planning does not authorize spending money, making/cancelling a reservation, or sending a message. Do those only after the user's explicit instruction.
- `site_visibility` defaults to `private`. Change a trip to `public` only when the traveler intends its route, dates, lodging, transport, activities, and task titles to be visible on the public travel dashboard.
- A public GitHub repository exposes all committed files. `site_visibility: private` filters the dashboard export but does not hide a committed `trip.md`.
- The canonical `trip.md` is the file intended for the public dashboard. Keep booking locators, account/card numbers, passport/document numbers, credentials, and private contact details out of it. Companion notes, traveler preferences, legacy source calendars, and generated dashboard JSON are gitignored.
- Never put secrets or booking locators in a trip file. The Pages exporter uses an allowlist and omits private fields, but published trip dates and locations are still public.
- When facts materially change, update `trip.md` and the applicable note, then append a dated item to `change-log.md`.

## Finish each planning change

1. Run `uv run tripctl validate <trip-id>` when the CLI is available. Report validation warnings instead of inventing values to silence them.
2. If asked for an export, write it to a user-approved or clearly specified output path with `tripctl export ... --output <path>`. Never overwrite without `--force`.
3. For the Pages dashboard, run `tripctl export-site --output site/data/trips.json`; this exports only explicitly public trips and uses a field allowlist.
4. Summarize updated files, sourced facts, open questions, and decisions that still need the traveler.

For a new plan, read `templates/README.md`, then use `uv run tripctl new <trip-id> --title "..." --destination trips/<trip-id>`; the command creates only the canonical `trip.md` and refuses to overwrite an existing directory. All dashboard data belongs in this file; companion notes are optional.
