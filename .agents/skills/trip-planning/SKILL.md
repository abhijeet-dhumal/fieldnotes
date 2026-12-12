---
name: trip-planning
description: Use when creating a new trip or turning a travel brief, conference, calendar, or research notes into a complete day-by-day itinerary in this repository.
---

# End-to-end trip planning

Follow [`AGENT_GUIDE.md`](../../../AGENT_GUIDE.md) and [`travel-planner`](../travel-planner/SKILL.md). A user request to plan a trip authorizes research and drafting; it does not authorize purchases or reservations.

## Create or select the trip

1. Confirm the requested trip ID from the user or current project context. If it is new, use a unique lowercase hyphenated ID and scaffold it:

   ```sh
   uv run tripctl new <trip-id> --title "<Title>" --destination trips/<trip-id>
   ```

2. Read the trip's `trip.md`, `brief.md`, and `research.md`. For an existing trip, preserve its IDs and decisions. For multiple trips, plan each independently.
3. Record the trip purpose, dates, timezone, destinations, travelers only as needed, budget constraints, and unresolved choices. Leave unknown dates or preferences open rather than guessing.

## Plan in evidence-backed stages

1. **Anchor:** Record fixed events such as conferences, weddings, or booked flights first, with local dates, timezone, venue, and official sources.
2. **Route:** Order stops and travel legs around those anchors. Research current transport, entry rules, operating hours, and fares from authoritative sources. Store source URL and `checked_at`; add a recheck date for facts likely to change.
3. **Stay and activities:** Add lodging and attraction records with stable IDs, dates, addresses, statuses, and sources. Use `booked` only for a traveler-confirmed reservation.
4. **Daily plan:** Add one `## YYYY-MM-DD — Title` section per planned day to `trip.md`. Follow [`templates/day-plan.md`](../../../templates/day-plan.md) exactly. Give each step a stable ID and local time; include place/address, ordered directions, duration, transfer or arrival buffer, booking state, booking requirement, cost, source, fallback, accessibility, and useful notes when known.
5. **Blind-follow review:** Check that the plan tells the traveler where to go, how to get there, what to do next, when to leave, how to pay or validate transit when supported by sources, what is booked, and what to do if a leg fails. Surface unresolved route or time conflicts as questions; do not silently choose between conflicting source records.
6. **Budget and preparation:** Keep estimates distinct from actual costs. Put unresolved choices in `open_questions`; add practical preparation tasks with due dates and whether they require traveler approval.

## Data conventions

- `trip.md` is canonical. The dashboard parses its YAML frontmatter plus labeled Markdown day blocks. Do not hand-edit generated JSON or calendar exports.
- Use ISO dates, local times with IANA timezones, ISO country and currency codes, and stable lowercase IDs.
- Use `templates/day-plan.md` labels verbatim. Mark unknown values `TBD` in the source file; never invent an address, time, fare, buffer, confirmation, or accessibility detail.
- Distinguish fact, sourced fact, assumption, suggestion, traveler selection, and confirmed booking in wording and status.
- Keep every trip independent. Never reuse another trip's prices, routes, hotel, or booking without the traveler confirming they apply.
- Protect personal data. Do not put payment data, credentials, booking locators, or unredacted identity documents in the trip files or public site data.

## Finish the plan

Run `uv run tripctl validate <trip-id>` when available. Fix errors; report warnings and keep unresolved questions visible. Update the trip's `brief.md`, `research.md`, and `change-log.md` when the planning change materially affects those records. Regenerate the dashboard with `uv run tripctl export-site --output site/data/trips.json --force` only when the user requests a site-ready export or the project workflow needs its generated data refreshed. Summarize sources, changes, conflicts, and decisions the traveler still needs to make.
