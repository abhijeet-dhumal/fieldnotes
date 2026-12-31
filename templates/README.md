# Trip templates and data format

## Source of truth

Each trip lives in `trips/<trip-id>/`. Its `trip.md` is the single canonical plan. YAML frontmatter holds trip-wide records; labeled Markdown blocks hold the day-by-day plan. `tripctl` parses the file and validates the resulting record against [`../schemas/trip.schema.json`](../schemas/trip.schema.json). Exports and `site/data/trips.json` are generated views; edit the trip source, then regenerate them.

Only `trip.md` is required to populate the dashboard. Companion notes such as `trip-brief.md` and `source-log.md` are optional planning references; the UI does not read them.

Use `uv run tripctl new <trip-id> --title "Trip title" --destination trips/<trip-id>` to scaffold a trip. The command creates only `trip.md`, with the requested title, ID, and creation date. That file contains all dashboard inputs; no companion files are needed. The `days/` directory is created only if you later generate daily exports; curated dashboard itinerary content belongs in labeled day sections in `trip.md`.

## Record conventions

- Use lowercase IDs with digits and hyphens. Keep IDs stable when editing records.
- Use ISO dates (`YYYY-MM-DD`), ISO country codes, ISO currency codes, and IANA timezones.
- The scaffold starts with `INR` and `Etc/UTC`; change the base currency and timezone to match the trip before relying on them.
- Use `proposed`, `researched`, `selected`, or `booked` to distinguish suggestions from traveler decisions. Only the traveler can confirm a booking.
- Put a `sources` list beside time-sensitive or verified facts. Each source has a URL and `checked_at` date; use `recheck_after` when the information may expire.
- Put detailed, ordered daily guidance in `trip.md` using the labels in [`day-plan.md`](day-plan.md). Missing values should be marked `TBD`, not guessed.
- Keep private details out of public trip data. `site_visibility: public` publishes the fields explicitly allowlisted by the site exporter.

## Trip-wide frontmatter

The frontmatter follows the schema. Its main sections are:

- **Trip identity:** `trip_id`, `title`, `purpose`, `status`, `site_visibility`, `created`, `updated`, and optional `historical_outcome`.
- **People and event:** `travellers`, optional `conference`, and `trip_window` with start, end, and timezone.
- **Route and logistics:** `stops`, `transport_legs`, `stays`, and `activities`. Each record has a stable `id`, status, and sources where facts need checking.
- **Planning:** `tasks`, `budget`, `open_questions`, and optional `notes`.

Use the fields in [`../schemas/trip.schema.json`](../schemas/trip.schema.json) for each record. For example, a transport leg records mode, origin, destination, provider, local departure and arrival, booking status, cost, and sources. A stay records the name, city, address, check-in/out, status, cost, and sources. Do not put passwords, payment details, or booking locators in public trip data.

The day-block format is in [`day-plan.md`](day-plan.md). Each day has a date, title, ID, city, timezone, summary, and optional sources. Each step has a time in its heading and labeled fields for place, address, directions, duration, buffer, booking state, booking requirement, cost, sources and check date, fallback, accessibility, and notes. Use `TBD` when a value is unknown; the site shows `TBD` for text fields and leaves out an unknown cost or source.

## Dashboard photo keywords

Add an optional `image_query` to a `transport_legs`, `stays`, `activities`, or daily itinerary item record to control its dashboard photo search. These terms live in the trip's `trip.md`, never in UI code. For example:

```yaml
stays:
  - id: example-hotel
    name: Example Hotel
    city: Example City
    check_in: 2030-06-14
    check_out: 2030-06-17
    status: selected
    image_query: Example City waterfront hotel exterior
```

The app's **Show times as** preference applies to itinerary and booking times. It can show trip-local time, India time, US Eastern time, or combinations. Eastern time uses `America/New_York` and displays EST or EDT according to the event date. The preference is stored in the browser, while each event's source timezone stays in `trip.md`.

## Add a trip to the dashboard

Create one folder at `trips/<trip-id>/` and add its `trip.md` in this format. Include all details the dashboard should display in its frontmatter and daily blocks. Set `site_visibility: public` only when you intend to publish the trip; private trips are excluded from the public dashboard. On GitHub Pages, the workflow reads every `trips/*/trip.md`, validates public trips, and rebuilds the dashboard data automatically after a push. For local preview, regenerate `site/data/trips.json` with the `tripctl export-site` command in the README. The page layout and generic labels are part of the app; trip-specific titles, dates, routes, steps, booking data, sources, costs, and image keywords come from each `trip.md`.

Daily itinerary items use the labeled Markdown field `- **Image query:** ...` in [`day-plan.md`](day-plan.md). When the field is omitted, the dashboard builds search terms from that record's title and place fields. Booking records can declare the same field in YAML:

```yaml
transport_legs:
  - id: train-example-route
    mode: train
    origin: Example Central Station
    destination: Example City Station
    status: selected
    image_query: intercity train station

activities:
  - id: city-museum
    name: City museum visit
    status: selected
    image_query: Example City museum exterior
```

## Files in this folder

- `trip.md`: canonical trip file with structured YAML frontmatter and readable itinerary blocks.
- `trip-brief.md`: optional trip goals, route, budget constraints, and decisions.
- `source-log.md`: optional research provenance worksheet.
- `day-plan.md`: repeatable day and item format; parsed and rendered by the dashboard.
- `change-log.md`: optional dated record of material edits.
