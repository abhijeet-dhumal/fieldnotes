---
schema_version: 1
trip_id: "{{trip_id}}"
title: {{title_yaml}}
purpose: ""
status: idea
site_visibility: private
created: {{today}}
updated: {{today}}
travellers: []
trip_window:
  start_date: null
  end_date: null
  timezone: Etc/UTC
stops: []
transport_legs: []
stays: []
activities: []
# Optional image_query can be added to transport, stay, activity, or daily itinerary records
# to choose dashboard photo search terms. All dashboard trip data belongs in this file.
tasks: []
budget:
  base_currency: INR
  target_total: null
  exchange_rates:
    checked_at: null
    display_currencies: [INR]
    per_unit: {}
  entries: []
open_questions: []
---

# {{title}}

## Trip overview

Describe the purpose and outcome in the `purpose` frontmatter field so the dashboard can show it.

## Daily itinerary

Add one dated day section per day using the labels and conventions in [`../../templates/day-plan.md`](../../templates/day-plan.md). Leave unknown values marked `TBD`; do not invent times, routes, bookings, or prices.

## Notes

Keep trip-specific decisions, constraints, and context here. Put facts in frontmatter or a labeled day item when the UI needs to render them.
