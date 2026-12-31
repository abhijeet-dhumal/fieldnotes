# Day section format

Copy the section below into `trip.md` for each planned day. Keep the labels exactly as written so `tripctl` can validate and the UI can render them. Repeat `Source` as needed. Use one field per line; indent continuation lines by two spaces.

```markdown
## 2030-06-15 — Example City highlights
- **ID:** day-08
- **City:** Example City
- **Timezone:** Etc/UTC
- **Summary:** Visit a central landmark, then continue to a nearby museum.
- **Source:** https://example.org/route | checked: 2030-06-01 | recheck: 2030-06-10 | note: Example source format

### 09:00–11:30 — Visit the central square
- **ID:** central-square
- **Place:** Central Square
- **Image query:** Example City central square
- **Address:** Central Square, Example City
- **Directions:**
  1. Start at the main entrance to the square.
  2. Walk to the museum using the route link.
- **Duration:** 2 h 45 min
- **Buffer:** 15 min before the next fixed booking
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://example.org/visit | checked: 2030-06-01 | note: Example source format
- **Fallback:** If running late, skip the optional stop and go directly to the station.
- **Accessibility:** Note stairs, step-free access, or other relevant needs.
- **Notes:** Keep valuables secure in crowded areas.

### 12:15–13:15 — Transfer to the museum
- **ID:** transfer-to-museum
- **Place:** Central Square → City Museum
- **Address:** City Museum, Example City
- **Directions:**
  1. Check the live departure board for the Brugge train and platform.
  2. Keep the ticket available for inspection.
- **Duration:** 1 h
- **Buffer:** 20 min at the station before departure
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://example.org/transit | checked: 2030-06-01 | note: Example source format
- **Fallback:** If this departure is missed, check the next train and adjust the Bruges plan.
- **Accessibility:** Confirm step-free boarding if needed.
- **Notes:** Arrive at the station with a buffer before departure.
```

## Labels and meaning

- **Day labels:** `ID`, `City`, `Timezone`, `Summary`, and optional `Source`.
- **Item labels:** `ID`, `Place`, `Address`, `Image query` (optional search keywords for the dashboard photo), `Directions`, `Duration`, `Buffer`, `Booking status`, `Booking required`, `Cost`, `Source`, `Fallback`, `Accessibility`, and `Notes`.
- **Booking status:** `proposed`, `researched`, `selected`, `booked`, `cancelled`, or `completed`. A confirmed reservation is `booked`.
- **Source:** `URL | checked: YYYY-MM-DD | recheck: YYYY-MM-DD | note: ...`. `checked` is required for current or time-sensitive facts.
- **Time:** Include local start and end times in the day heading. Use `Flexible` when the time is intentionally open and `TBD` when it is not known.
- **Cost:** Use an amount and ISO currency code, such as `18 EUR`; use `TBD` when unknown.
- **Unknowns:** Keep the label and write `TBD`. The dashboard shows `TBD` for text fields; an unknown cost or source is left out.

## Notes and callouts

The dashboard shows each sentence of `Notes` as a coloured callout. Start a sentence with a tag to choose its kind; the tag itself is not shown:

- `Warning:` for anything that can cost a boarding, a fee, or a wasted trip.
- `Unconfirmed:` for a fact that still needs checking.
- `Money:` for fares, prices, and savings.
- `Tip:` for everything else.

Untagged sentences are sorted by their wording, which is right most of the time but not always. Tag the ones that matter.

## Map and currency

- Every stop in `stops` needs `latitude` and `longitude`; a stop without them is left off the dashboard map, and `tripctl validate` warns about it.
- `budget.exchange_rates` sets which currencies amounts are shown in (`display_currencies`) and the rough rates (`per_unit`: how many units of `base_currency` one unit of another currency is worth). Record when the rates were checked in `checked_at`.
