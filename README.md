# Fieldnotes

An agent-friendly trip planning workspace. Each plan is stored as readable Markdown, validated by `tripctl`, and rendered in a mobile-friendly dashboard.

## Add a trip

Create a single trip file with:

```sh
uv sync
uv run tripctl new <trip-id> --title "Trip title" --destination trips/<trip-id>
```

Add bookings and trip-wide details to the YAML frontmatter in `trips/<trip-id>/trip.md`. Add the day-by-day plan using the labeled format in [`templates/day-plan.md`](templates/day-plan.md). Set `site_visibility: public` only for plans intended to appear on a public dashboard. GitHub Pages rebuilds the dashboard when trip files are pushed.

For local preview, regenerate dashboard data and serve `site/`:

```sh
uv run tripctl export-site --output site/data/trips.json --force
python3 -m http.server --directory site 8000
```

Open `http://localhost:8000` in a browser. If there are no public trips, the dashboard shows an empty state.

## Public repository privacy

This repository is public. Every committed file is visible, even if it is not included in the dashboard. The canonical `trips/<trip-id>/trip.md` is intended to be published when you want that plan on GitHub Pages; `site_visibility: private` filters dashboard output but does not protect a committed Markdown file. Keep booking locators, account or card numbers, passport/document numbers, credentials, private contact details, and identity documents out of `trip.md`. Review the file before committing it. `.gitignore` keeps companion notes, local preferences, source calendars, and generated JSON out of the repository.

The `private/` folder is for local source material and is ignored by Git. The dashboard uses Openverse for optional card images; search terms from titles, locations, or `image_query` are sent from the visitor's browser to Openverse. Keep private names and booking details out of image keywords.

See [the data format guide](templates/README.md), [the agent guide](AGENT_GUIDE.md), and [the design](docs/TRAVEL_PLANNER_LLD.md) for details.

For agent workflows, see [the project skills](.agents/skills/README.md). The shared instructions in `AGENT_GUIDE.md` remain the source of truth across runtimes.
