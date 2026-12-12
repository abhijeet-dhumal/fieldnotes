---
name: booking-reconciliation
description: Use when adding or reconciling confirmed flights, hotels, transport, event tickets, or other reservations from calendars, booking files, or traveler-provided details.
---

# Booking and calendar reconciliation

Read [`AGENT_GUIDE.md`](../../../AGENT_GUIDE.md), the selected trip's `trip.md`, `brief.md`, and `research.md`, and [`travel-planner`](../travel-planner/SKILL.md) first. Keep edits within that trip directory unless the user asks for a shared change.

## Reconcile evidence before editing

1. Identify the exact trip and source files the traveler supplied. Inspect calendar events, booking documents, and existing itinerary records for matching dates, place, provider, and trip segment.
2. Treat a booking as confirmed only when the source clearly shows the traveler completed it. A search result, proposal, tentative calendar event, or remembered price is not `booked` evidence.
3. Compare the event's actual local timezone, start/end times, address, route, and itinerary date. Calendars may store UTC while describing local time; use the event timezone and description, not a raw timestamp alone.
4. Reconcile duplicates and contradictions. Reuse stable IDs for the same reservation, preserve useful directions and price estimates, and record unresolved conflicts in `open_questions` and relevant step notes. Do not silently prefer an ambiguous time, station, bus number, or fare.

## Record useful booking details

Add booking-safe facts to the trip's `trip.md` frontmatter:

- `transport_legs`: mode, provider, origin, destination, local departure and arrival, status, supported fare estimate, and source.
- `stays`: property name, city/address, check-in/out, status, and source.
- `activities`: ticket or attraction, date/time/timezone, venue/address, status, booking requirement, estimate, and source.

Mirror the details a traveler needs at the point of use in the matching daily itinerary step: booked status, whether a booking is required, exact public venue or station, arrival instructions, route, duration, buffers, ticket-use instructions, and a fallback when documented. Keep useful calendar bullet lists as readable multiline `Directions` or `Notes` in the day block so they appear in the dashboard's “More details” panel. The project parser accepts two-space-indented continuation lines; use the labels in [`templates/day-plan.md`](../../../templates/day-plan.md).

Avoid double-counting a reservation as two separate bookings. A hotel record is one stay even if it also appears as an itinerary step; a timed ticket should share its stable ID with its matching activity when the schema and exporter use that same record for deduplication.

## Privacy and approvals

- Never copy booking locators, confirmation codes, full payment-card details, passwords, one-time codes, or unredacted identity documents into trip files or generated exports. Omit private phone numbers and personal contact details unless the traveler specifically needs them in a private source document.
- Do not expose raw booking files or calendars through `site/`. The Pages exporter includes only explicitly public trips and still reveals dates and itinerary locations.
- A request to record bookings does not authorize making, changing, cancelling, or paying for them, nor contacting a provider. Do those only after explicit user authorization.
- If a booking source has conflicting dates or nights, prefer neither by default. Preserve the source evidence, mark the record carefully, and ask the traveler to resolve the material ambiguity.

## Finish

Validate the selected trip with `uv run tripctl validate <trip-id>` when available. Report warnings instead of fabricating values. Regenerate `site/data/trips.json` only when a site export is requested or required. Summarize what was recorded, which sources support it, what private fields were omitted, and any conflict the traveler must resolve.
