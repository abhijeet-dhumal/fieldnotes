"""Validate and export portable trip plans."""

from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from datetime import date, datetime, time, timedelta, timezone
from decimal import Decimal
from pathlib import Path
from typing import Any
from urllib.parse import unquote, urlsplit, urlunsplit
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

import yaml
from icalendar import Calendar, Event
from jsonschema import Draft202012Validator, FormatChecker


ROOT = Path(__file__).resolve().parents[2]
TRIPS = ROOT / "trips"
SCHEMA = ROOT / "schemas" / "trip.schema.json"
TEMPLATES = ROOT / "templates"
STALE_AFTER_DAYS = 180
COST = re.compile(r"(\d+(?:\.\d+)?) +([A-Za-z]{3})")
TEXT_FIELDS = {"Place", "Address", "Directions", "Duration", "Buffer", "Fallback", "Accessibility", "Notes", "Details"}
DAY_HEADER = re.compile(r"^## (\d{4}-\d{2}-\d{2}) — (.+)$")
ITEM_HEADER = re.compile(r"^### (Flexible|TBD|(?:[01]\d|2[0-3]):[0-5]\d(?:–(?:[01]\d|2[0-3]):[0-5]\d)?) — (.+)$")
FIELD = re.compile(r"^\s*- \*\*([^*]+):\*\*\s*(.*)$")


def _normalize(value: Any) -> Any:
    if isinstance(value, (datetime, date)):
        return value.isoformat()
    if isinstance(value, dict):
        return {key: _normalize(item) for key, item in value.items()}
    if isinstance(value, list):
        return [_normalize(item) for item in value]
    return value


def _trip_path(trip_id: str) -> Path:
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", trip_id):
        raise ValueError("Trip ID must use lowercase letters, digits, and hyphens.")
    path = TRIPS / trip_id / "trip.md"
    if not path.is_file():
        raise FileNotFoundError(f"No trip found with ID '{trip_id}'.")
    return path


def _source(value: str) -> dict[str, Any]:
    parts = [part.strip() for part in value.split("|")]
    source: dict[str, Any] = {"url": parts[0]} if parts and parts[0] not in ("", "TBD", "—") else {}
    for part in parts[1:]:
        key, separator, content = part.partition(":")
        if not separator:
            continue
        key, content = key.strip().lower(), content.strip()
        if key == "checked" and content:
            source["checked_at"] = content
        elif key == "recheck" and content:
            source["recheck_after"] = content
        elif key == "note" and content:
            source["note"] = content
    return source


def _parse_day_plans(markdown: str) -> list[dict[str, Any]]:
    days: list[dict[str, Any]] = []
    day: dict[str, Any] | None = None
    item: dict[str, Any] | None = None
    target: dict[str, Any] | None = None
    last_field = ""
    in_itinerary = False
    day_fields = {"ID", "City", "Timezone", "Summary", "Source", "Sources"}
    item_fields = {"ID", "Place", "Address", "Directions", "Duration", "Buffer", "Booking status",
                   "Booking required", "Cost", "Source", "Sources", "Fallback", "Accessibility", "Notes", "Details", "Image query"}

    def save_item() -> None:
        nonlocal item, target
        if day is not None and item is not None:
            day["items"].append(item)
        item = None
        target = day

    def save_day() -> None:
        nonlocal day
        save_item()
        if day is not None:
            days.append(day)
        day = None

    for line_number, line in enumerate(markdown.splitlines(), start=1):
        if line == "## Daily itinerary":
            save_day()
            in_itinerary = True
            target = None
            continue
        if not in_itinerary:
            continue
        day_match = DAY_HEADER.fullmatch(line)
        if day_match:
            save_day()
            day = {"date": day_match.group(1), "title": day_match.group(2), "items": [], "sources": []}
            target = day
            last_field = ""
            continue
        item_match = ITEM_HEADER.fullmatch(line)
        if item_match and day is not None:
            save_item()
            time_text, title = item_match.groups()
            item = {"title": title, "sources": []}
            if time_text == "Flexible":
                item["time_flexible"] = True
            elif time_text != "TBD":
                times = time_text.split("–", 1)
                item["start_time"] = times[0]
                if len(times) == 2:
                    item["end_time"] = times[1]
            target = item
            last_field = ""
            continue
        if line.startswith("###") and day is not None:
            raise ValueError(f"Expected a time, Flexible, or TBD item heading on Markdown line {line_number}.")
        if line.startswith("## "):
            save_day()
            in_itinerary = False
            target = None
            if line != "## Notes":
                raise ValueError(f"Expected a dated day heading on Markdown line {line_number}.")
            continue
        field_match = FIELD.fullmatch(line)
        if field_match and target is not None:
            label, value = field_match.groups()
            if label not in (day_fields if target is day else item_fields):
                raise ValueError(f"Unknown itinerary label '{label}' on Markdown line {line_number}.")
            last_field = label
            if value == "" and label in ("Directions", "Buffer", "Fallback", "Accessibility", "Notes", "Details"):
                last_field = {"Directions": "directions", "Fallback": "fallback", "Accessibility": "accessibility",
                              "Buffer": "buffer", "Notes": "details", "Details": "details"}[label]
                target[last_field] = ""
                continue
            if value == "TBD" and label in TEXT_FIELDS:
                value = "TBD"  # keep it, so the dashboard shows the gap
            elif value in ("", "TBD", "—"):
                last_field = ""
                continue
            if label == "ID":
                target["id"] = value
                last_field = "id"
            elif target is day and label == "City":
                target["city"] = value
                last_field = "city"
            elif target is day and label == "Timezone":
                target["timezone"] = value
                last_field = "timezone"
            elif target is day and label == "Summary":
                target["summary"] = value
                last_field = "summary"
            elif label in ("Source", "Sources"):
                source = _source(value)
                if source:
                    target["sources"].append(source)
                last_field = ""
            elif label == "Place":
                target["place"] = value
                last_field = "place"
            elif label == "Address":
                target["address"] = value
                last_field = "address"
            elif label == "Image query":
                target["image_query"] = value
                last_field = "image_query"
            elif label == "Directions":
                target["directions"] = value
                last_field = "directions"
            elif label == "Duration":
                target["duration"] = value
                last_field = "duration"
            elif label == "Buffer":
                target["buffer"] = value
                last_field = "buffer"
            elif label == "Booking status":
                state = value.lower().replace(" ", "_")
                target["status"] = {"not_booked": "proposed", "not_required": "proposed", "confirmed": "booked"}.get(state, state)
                last_field = "status"
            elif label == "Booking required":
                booking_required = value.lower()
                if booking_required not in ("yes", "no", "true", "false"):
                    raise ValueError(f"Booking required must be yes/no on Markdown line {line_number}.")
                target["booking_required"] = booking_required in ("yes", "true")
                last_field = ""
            elif label == "Cost":
                cost = COST.fullmatch(value)
                if not cost:
                    raise ValueError(f"Cost must look like '18 EUR' or TBD on Markdown line {line_number}.")
                target["estimated_cost"] = {"amount": float(cost.group(1)), "currency": cost.group(2).upper()}
                last_field = ""
            elif label == "Fallback":
                target["fallback"] = value
                last_field = "fallback"
            elif label == "Accessibility":
                target["accessibility"] = value
                last_field = "accessibility"
            elif label in ("Notes", "Details"):
                target["details"] = value
                last_field = "details"
            continue
        if target is not None and last_field and line.startswith("  ") and line.strip():
            target[last_field] = f"{target.get(last_field, '')}\n{line.strip()}".strip()
        elif target is not None and line.strip():
            raise ValueError(f"Unrecognized itinerary text on Markdown line {line_number}; "
                             "indent continuation lines by two spaces.")
    save_day()

    for day in days:
        if not day["sources"]:
            day.pop("sources")
        for activity in day["items"]:
            if not activity["sources"]:
                activity.pop("sources")
    return days


def _load(path: Path) -> dict[str, Any]:
    content = path.read_text(encoding="utf-8")
    if path.suffix == ".md":
        parts = content.split("---", 2)
        if len(parts) != 3 or parts[0].strip():
            raise ValueError(f"{path} must start with YAML frontmatter delimited by ---.")
        data = _normalize(yaml.safe_load(parts[1]))
        if not isinstance(data, dict):
            raise ValueError(f"{path} frontmatter must contain a YAML mapping.")
        data["day_plans"] = _parse_day_plans(parts[2])
    else:
        data = _normalize(yaml.safe_load(content))
    if not isinstance(data, dict):
        raise ValueError(f"{path} must contain a YAML mapping.")
    return data


def _messages(trip_path: Path) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    data = _load(trip_path)
    schema = json.loads(SCHEMA.read_text(encoding="utf-8"))
    validator = Draft202012Validator(schema, format_checker=FormatChecker())
    for error in sorted(validator.iter_errors(data), key=lambda item: list(map(str, item.path))):
        location = ".".join(map(str, error.absolute_path)) or "trip"
        errors.append(f"{location}: {error.message}")

    trip_dir = trip_path.parent
    if data.get("trip_id") != trip_dir.name:
        errors.append(f"trip_id '{data.get('trip_id')}' does not match folder '{trip_dir.name}'.")
    if errors:
        return errors, warnings

    window = data["trip_window"]
    try:
        ZoneInfo(window["timezone"])
    except ZoneInfoNotFoundError:
        errors.append(f"Unknown trip timezone '{window['timezone']}'.")
    start = _as_date(window.get("start_date"))
    end = _as_date(window.get("end_date"))
    if start and end and end < start:
        errors.append("trip_window.end_date is before start_date.")
    elif (start is None) != (end is None):
        warnings.append("Trip window has only one boundary date; set both or leave both open.")
    elif start is None and end is None:
        warnings.append("Trip window is not set yet.")

    record_groups = ("stops", "transport_legs", "stays", "activities", "day_plans", "tasks")
    all_ids: set[str] = set()
    for group in record_groups:
        for record in data.get(group, []):
            record_id = record.get("id")
            if record_id in all_ids:
                errors.append(f"Duplicate record ID '{record_id}'.")
            all_ids.add(record_id)
            record_start = _as_date(record.get("arrival_date") or record.get("check_in") or record.get("date"))
            record_end = _as_date(record.get("departure_date") or record.get("check_out") or record.get("date"))
            if record_start and record_end and record_end < record_start:
                errors.append(f"{record_id}: end date is before start date.")
            if start and record_start and record_start < start:
                warnings.append(f"{record_id}: starts before the trip window.")
            if end and record_end and record_end > end:
                warnings.append(f"{record_id}: ends after the trip window.")
            _check_sources(record, record_id, errors, warnings, trip_dir)

    for stop in data.get("stops", []):
        if stop.get("latitude") is None or stop.get("longitude") is None:
            warnings.append(f"{stop.get('id')}: stop has no latitude/longitude, so it will not appear on the dashboard map.")
    budget = data.get("budget") or {}
    rates = budget.get("exchange_rates") or {}
    known_currencies = {budget.get("base_currency"), *(rates.get("per_unit") or {})}
    for currency in rates.get("display_currencies") or []:
        if currency not in known_currencies:
            warnings.append(f"budget.exchange_rates: display currency {currency} has no rate in per_unit.")

    _check_stay_overlaps(data.get("stays", []), warnings)
    _check_transport(data.get("transport_legs", []), errors, warnings)
    conference = data.get("conference")
    if conference:
        conference_start = _as_date(conference.get("start_date"))
        conference_end = _as_date(conference.get("end_date"))
        if conference_end and conference_start and conference_end < conference_start:
            errors.append("conference.end_date is before start_date.")
        if start and conference_start and conference_start < start:
            warnings.append("Conference begins before the trip window.")
        if end and conference_end and conference_end > end:
            warnings.append("Conference ends after the trip window.")
        if conference.get("status") == "verified" and not conference.get("sources"):
            errors.append("Verified conference is missing source records.")
        _check_sources(conference, "conference", errors, warnings, trip_dir)

    _check_activity_overlaps(data.get("activities", []), errors, warnings)
    _check_day_plans(data.get("day_plans", []), window.get("timezone", "Etc/UTC"), errors, warnings, trip_dir)
    _check_markdown_links(trip_dir, errors)
    for task in data.get("tasks", []):
        due = _as_date(task.get("due_date"))
        if due and due < date.today() and task["status"] in ("open", "in_progress"):
            warnings.append(f"{task['id']}: task was due {due} and is still {task['status']}.")
    for question in data.get("open_questions", []):
        warnings.append(f"Open question: {question}")
    return errors, warnings


def _as_date(value: Any) -> date | None:
    if not value:
        return None
    if isinstance(value, date) and not isinstance(value, datetime):
        return value
    try:
        return date.fromisoformat(str(value)[:10])
    except ValueError:
        return None


def _check_sources(record: dict[str, Any], label: str, errors: list[str], warnings: list[str],
                   trip_dir: Path) -> None:
    state = record.get("status")
    sources = record.get("sources", [])
    if state == "verified" and not sources:
        errors.append(f"{label}: verified record has no sources.")
    # A source checked "today" in the traveler's timezone can be a day ahead of the
    # machine running the check (for example CI on UTC), so compare against the
    # latest calendar date anywhere on Earth (UTC+14).
    today = datetime.now(timezone(timedelta(hours=14))).date()
    for source in sources:
        source_url = source.get("url", "")
        if source_url.startswith("file:"):
            local_source = (trip_dir / unquote(source_url[5:])).resolve()
            if not local_source.is_file():
                errors.append(f"{label}: local source file does not exist: {source_url}")
        checked = _as_date(source.get("checked_at"))
        if not checked:
            continue
        if checked > today:
            errors.append(f"{label}: source check date is in the future ({checked}).")
        elif (today - checked).days > STALE_AFTER_DAYS:
            warnings.append(f"{label}: source checked {checked} is older than {STALE_AFTER_DAYS} days.")
        recheck = _as_date(source.get("recheck_after"))
        if recheck and recheck < today:
            warnings.append(f"{label}: source recheck date {recheck} has passed.")


def _check_activity_overlaps(activities: list[dict[str, Any]], errors: list[str], warnings: list[str]) -> None:
    by_day: dict[str, list[tuple[str, str, str]]] = {}
    for item in activities:
        day = item.get("date")
        start = item.get("start_time")
        end = item.get("end_time")
        if bool(start) != bool(end):
            warnings.append(f"{item['id']}: provide both start_time and end_time, or neither.")
        activity_zone = item.get("timezone")
        if activity_zone:
            try:
                ZoneInfo(activity_zone)
            except ZoneInfoNotFoundError:
                errors.append(f"{item['id']}: unknown timezone '{activity_zone}'.")
        if day and start and end and end <= start:
            warnings.append(f"{item['id']}: end_time is not after start_time.")
        if day and start and end:
            by_day.setdefault(day, []).append((start, end, item["id"]))
    for day, items in by_day.items():
        items.sort()
        for previous, current in zip(items, items[1:]):
            if current[0] < previous[1]:
                warnings.append(f"Activities {previous[2]} and {current[2]} overlap on {day}.")


def _check_day_plans(days: list[dict[str, Any]], default_timezone: str, errors: list[str], warnings: list[str],
                     trip_dir: Path) -> None:
    all_item_ids: set[str] = set()
    for day in days:
        try:
            ZoneInfo(day.get("timezone") or default_timezone)
        except ZoneInfoNotFoundError:
            errors.append(f"Day plan {day['id']}: unknown timezone '{day.get('timezone')}'.")
        ordered = sorted((item for item in day.get("items", []) if item.get("start_time") and item.get("end_time")),
                         key=lambda item: item["start_time"])
        for item in day.get("items", []):
            if item["id"] in all_item_ids:
                errors.append(f"Duplicate itinerary item ID '{item['id']}'.")
            all_item_ids.add(item["id"])
            if item.get("start_time") and item.get("end_time") and item["end_time"] <= item["start_time"]:
                errors.append(f"{day['id']}/{item['id']}: end time must be after start time.")
            _check_sources(item, f"{day['id']}/{item['id']}", errors, warnings, trip_dir)
        for previous, current in zip(ordered, ordered[1:]):
            if current["start_time"] < previous["end_time"]:
                warnings.append(f"Itinerary items {previous['id']} and {current['id']} overlap on {day['date']}.")


def _check_stay_overlaps(stays: list[dict[str, Any]], warnings: list[str]) -> None:
    dated = sorted((stay for stay in stays if stay.get("check_in") and stay.get("check_out")),
                   key=lambda stay: stay["check_in"])
    for previous, current in zip(dated, dated[1:]):
        if current["check_in"] < previous["check_out"]:
            warnings.append(f"Stays {previous['id']} and {current['id']} overlap.")


def _check_transport(legs: list[dict[str, Any]], errors: list[str], warnings: list[str]) -> None:
    dated: list[tuple[datetime, datetime, dict[str, Any]]] = []
    for leg in legs:
        departure = leg.get("departure")
        arrival = leg.get("arrival")
        if not departure or not arrival:
            continue
        try:
            depart_at = datetime.fromisoformat(departure.replace("Z", "+00:00"))
            arrive_at = datetime.fromisoformat(arrival.replace("Z", "+00:00"))
        except ValueError:
            continue  # JSON Schema reports malformed date-time values.
        if arrive_at < depart_at:
            errors.append(f"{leg['id']}: arrival is before departure.")
        dated.append((depart_at, arrive_at, leg))
    dated.sort(key=lambda item: item[0])
    for previous, current in zip(dated, dated[1:]):
        if previous[2].get("destination", "").strip().casefold() != current[2].get("origin", "").strip().casefold():
            warnings.append(f"Transport legs {previous[2]['id']} and {current[2]['id']} do not connect by place name.")
        if current[0] < previous[1]:
            warnings.append(f"Transport legs {previous[2]['id']} and {current[2]['id']} overlap in time.")


def _check_markdown_links(trip_dir: Path, errors: list[str]) -> None:
    pattern = re.compile(r"\[[^\]]*\]\(([^)]+)\)")
    for markdown in trip_dir.rglob("*.md"):
        for target in pattern.findall(markdown.read_text(encoding="utf-8")):
            target = target.strip().split("#", 1)[0]
            if not target or target.startswith(("http://", "https://", "mailto:", "tel:")):
                continue
            resolved = (markdown.parent / unquote(target)).resolve()
            if not resolved.exists():
                errors.append(f"Broken link in {markdown.relative_to(trip_dir)}: {target}")


def _cmd_list(_args: argparse.Namespace) -> int:
    paths = sorted(TRIPS.glob("*/trip.md"))
    if not paths:
        print("No trip records found.")
        return 0
    for path in paths:
        data = _load(path)
        window = data.get("trip_window", {})
        dates = f"{window.get('start_date') or '?'} to {window.get('end_date') or '?'}"
        print(f"{data.get('trip_id', path.parent.name)}\t{data.get('status', '?')}\t{dates}\t{data.get('title', '')}")
    return 0


def _cmd_show(args: argparse.Namespace) -> int:
    path = _trip_path(args.trip_id)
    print(path.read_text(encoding="utf-8"), end="")
    return 0


def _cmd_validate(args: argparse.Namespace) -> int:
    path = _trip_path(args.trip_id)
    errors, warnings = _messages(path)
    for message in errors:
        print(f"ERROR: {message}")
    for message in warnings:
        print(f"WARN: {message}")
    if errors:
        print(f"Validation failed: {len(errors)} error(s), {len(warnings)} warning(s).")
        return 1
    print(f"Valid: {args.trip_id} ({len(warnings)} warning(s)).")
    return 0


def _cmd_new(args: argparse.Namespace) -> int:
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", args.trip_id):
        raise ValueError("Trip ID must use lowercase letters, digits, and hyphens.")
    destination = Path(args.destination).expanduser().resolve()
    trips_root = TRIPS.resolve()
    if not destination.is_relative_to(trips_root) or destination == trips_root:
        raise ValueError("New trip destination must be a child of the project's trips/ folder.")
    if destination.exists():
        raise FileExistsError(f"Refusing to overwrite existing path: {destination}")
    if destination.name != args.trip_id:
        raise ValueError("Destination folder name must match the trip ID.")
    today = date.today().isoformat()
    replacements = {
        "{{trip_id}}": args.trip_id,
        "{{title}}": args.title,
        "{{title_yaml}}": json.dumps(args.title, ensure_ascii=False),
        "{{today}}": today,
    }

    def render_template(name: str) -> str:
        content = (TEMPLATES / name).read_text(encoding="utf-8")
        for marker, value in replacements.items():
            content = content.replace(marker, value)
        return content

    destination.mkdir(parents=True)
    trip_file = destination / "trip.md"
    trip_file.write_text(render_template("trip.md"), encoding="utf-8")
    print(f"Created {trip_file.relative_to(ROOT)}")
    return 0


def _output_path(args: argparse.Namespace) -> Path:
    requested = Path(args.output).expanduser()
    if requested.is_symlink():
        raise ValueError(f"Refusing to write through a symbolic link: {requested}")
    output = requested.resolve()
    if output.exists() and not args.force:
        raise FileExistsError(f"Refusing to overwrite {output}; pass --force to replace it.")
    if output.exists() and output.is_dir():
        raise IsADirectoryError(f"Output path is a directory: {output}")
    output.parent.mkdir(parents=True, exist_ok=True)
    return output


def _event(calendar: Calendar, uid: str, summary: str, start: date | datetime, end: date | datetime,
           location: str = "", status: str = "TENTATIVE", description: str = "") -> None:
    event = Event()
    event.add("uid", uid)
    event.add("dtstamp", datetime.now(timezone.utc))
    event.add("summary", summary)
    event.add("dtstart", start)
    event.add("dtend", end)
    event.add("status", status)
    if location:
        event.add("location", location)
    if description:
        event.add("description", description)
    calendar.add_component(event)


def _export_ics(data: dict[str, Any], output: Path) -> None:
    calendar = Calendar()
    calendar.add("prodid", "-//Personal Travel Planner//EN")
    calendar.add("version", "2.0")
    calendar.add("name", data["title"])
    calendar.add("x-wr-caldesc", f"Trip {data['trip_id']}; generated {datetime.now(timezone.utc).isoformat(timespec='seconds')}")
    timezone_name = data["trip_window"].get("timezone") or "Etc/UTC"
    try:
        ZoneInfo(timezone_name)
    except ZoneInfoNotFoundError as exc:
        raise ValueError(f"Unknown trip timezone '{timezone_name}'.") from exc

    conference = data.get("conference")
    day_item_ids = {item["id"] for plan in data.get("day_plans", []) for item in plan.get("items", [])}
    if conference:
        start = _as_date(conference["start_date"])
        end = _as_date(conference["end_date"])
        status = "CONFIRMED" if conference.get("status") == "verified" else "TENTATIVE"
        location = ", ".join(filter(None, [conference.get("venue"), conference.get("city"), conference.get("country")]))
        note = conference.get("program_note", "")
        _event(calendar, f"{data['trip_id']}-conference@travel-planner.local", conference["name"], start,
               end + timedelta(days=1), location, status, note)

    for stay in data.get("stays", []):
        start = _as_date(stay["check_in"])
        end = _as_date(stay["check_out"])
        status = "CONFIRMED" if stay.get("status") in ("booked", "completed") else "TENTATIVE"
        location = ", ".join(filter(None, [stay.get("address"), stay.get("city")]))
        _event(calendar, f"{data['trip_id']}-{stay['id']}@travel-planner.local", f"Stay: {stay['name']}",
               start, end, location, status)

    for leg in data.get("transport_legs", []):
        if not leg.get("departure") or not leg.get("arrival"):
            continue
        start = datetime.fromisoformat(leg["departure"].replace("Z", "+00:00")).astimezone(timezone.utc)
        end = datetime.fromisoformat(leg["arrival"].replace("Z", "+00:00")).astimezone(timezone.utc)
        status = "CONFIRMED" if leg.get("status") in ("booked", "completed") else "TENTATIVE"
        summary = f"{leg['mode']}: {leg['origin']} to {leg['destination']}"
        _event(calendar, f"{data['trip_id']}-{leg['id']}@travel-planner.local", summary, start, end,
               leg.get("provider", ""), status)

    for activity in data.get("activities", []):
        activity_date = _as_date(activity.get("date"))
        covered_by_conference = conference and activity["name"] == conference["name"]
        if not activity_date or activity["id"] in day_item_ids or covered_by_conference:
            continue
        timezone_name = activity.get("timezone") or data["trip_window"].get("timezone") or "Etc/UTC"
        try:
            zone = ZoneInfo(timezone_name)
        except ZoneInfoNotFoundError as exc:
            raise ValueError(f"Activity {activity['id']} has unknown timezone '{timezone_name}'.") from exc
        if activity.get("start_time") and activity.get("end_time"):
            start = datetime.combine(activity_date, time.fromisoformat(activity["start_time"]), zone)
            end = datetime.combine(activity_date, time.fromisoformat(activity["end_time"]), zone)
            start = start.astimezone(timezone.utc)
            end = end.astimezone(timezone.utc)
        else:
            start = activity_date
            end = activity_date + timedelta(days=1)
        status = "CONFIRMED" if activity.get("status") in ("booked", "completed") else "TENTATIVE"
        place = ", ".join(filter(None, [activity.get("place"), activity.get("address"), activity.get("city")]))
        _event(calendar, f"{data['trip_id']}-{activity['id']}@travel-planner.local", activity["name"],
               start, end, place, status)
    for plan in data.get("day_plans", []):
        try:
            zone = ZoneInfo(plan.get("timezone") or data["trip_window"]["timezone"])
        except ZoneInfoNotFoundError as exc:
            raise ValueError(f"Day plan {plan['id']} has an unknown timezone.") from exc
        plan_date = _as_date(plan["date"])
        for item in plan.get("items", []):
            if item.get("start_time") and item.get("end_time"):
                start = datetime.combine(plan_date, time.fromisoformat(item["start_time"]), zone).astimezone(timezone.utc)
                end = datetime.combine(plan_date, time.fromisoformat(item["end_time"]), zone).astimezone(timezone.utc)
            else:
                start, end = plan_date, plan_date + timedelta(days=1)
            place = ", ".join(filter(None, [item.get("place") if item.get("place") != "TBD" else None, plan["city"]]))
            _event(calendar, f"{data['trip_id']}-{plan['id']}-{item['id']}@travel-planner.local",
                   item["title"], start, end, place,
                   "CONFIRMED" if item.get("status") in ("booked", "completed") else "TENTATIVE", item.get("details", ""))
    for task in data.get("tasks", []):
        task_date = _as_date(task.get("due_date"))
        if not task_date:
            continue
        _event(calendar, f"{data['trip_id']}-{task['id']}@travel-planner.local", f"Travel task: {task['title']}",
               task_date, task_date + timedelta(days=1), status="CONFIRMED" if task.get("status") == "done" else "TENTATIVE")
    output.write_bytes(calendar.to_ical())


def _export_csv(data: dict[str, Any], output: Path) -> None:
    generated = datetime.now(timezone.utc).isoformat()
    fields = ["trip_id", "generated_at", "name", "category", "address", "city", "country",
              "latitude", "longitude", "source"]
    with output.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        for stop in data.get("stops", []):
            writer.writerow({"trip_id": data["trip_id"], "generated_at": generated,
                             "name": stop["name"], "category": "stop", "address": stop.get("address", ""),
                             "city": stop["name"], "country": stop.get("country", ""),
                             "latitude": stop.get("latitude", ""), "longitude": stop.get("longitude", ""),
                             "source": "; ".join(source["url"] for source in stop.get("sources", []))})
        for stay in data.get("stays", []):
            writer.writerow({"trip_id": data["trip_id"], "generated_at": generated,
                             "name": stay["name"], "category": "stay", "address": stay.get("address", ""),
                             "city": stay.get("city", ""), "source": "; ".join(source["url"] for source in stay.get("sources", []))})
        for activity in data.get("activities", []):
            writer.writerow({"trip_id": data["trip_id"], "generated_at": generated,
                             "name": activity["name"], "category": "activity", "address": activity.get("address", ""),
                             "city": activity.get("city", ""), "latitude": activity.get("latitude", ""),
                             "longitude": activity.get("longitude", ""),
                             "source": "; ".join(source["url"] for source in activity.get("sources", []))})


def _export_overview(data: dict[str, Any], output: Path) -> None:
    window = data["trip_window"]
    generated = datetime.now(timezone.utc).isoformat(timespec="seconds")
    lines = [f"# {data['title']}", "", f"**Trip ID:** `{data['trip_id']}`  ",
             f"**Status:** {data['status']}  ", f"**Generated:** {generated}", ""]
    lines += [f"**Trip window:** {window.get('start_date') or 'TBD'} to {window.get('end_date') or 'TBD'}", ""]
    lines += ["## Route", ""]
    lines += [f"- {stop['name']} ({stop['country']}) — {stop['purpose']}" for stop in data.get("stops", [])]
    conference = data.get("conference")
    if conference:
        lines += ["", "## Conference", "", f"- {conference['name']}: {conference['start_date']} to {conference['end_date']}",
                  f"- {conference['city']}, {conference['country']} — {conference.get('venue', '')}"]
    budget = data["budget"]
    lines += ["", "## Budget", ""]
    target = budget.get("target_total")
    lines += [f"- Target: {target} {budget['base_currency']}" if target is not None else "- Target: not set"]
    totals: dict[tuple[str, str], Decimal] = {}
    for entry in budget.get("entries", []):
        key = (entry["state"], entry["currency"])
        totals[key] = totals.get(key, Decimal("0")) + Decimal(str(entry["amount"]))
    for (state, currency), amount in sorted(totals.items()):
        lines.append(f"- {state.title()} entries: {amount.normalize()} {currency}")
    bookings = [f"- Stay: {stay['name']} ({stay['city']})" for stay in data.get("stays", []) if stay.get("status") == "booked"]
    bookings += [f"- {leg['mode']}: {leg['origin']} to {leg['destination']}" for leg in data.get("transport_legs", []) if leg.get("status") == "booked"]
    lines += ["", "## Confirmed bookings", ""] + (bookings or ["- None recorded."])
    lines += ["", "## Open questions", ""]
    lines += [f"- {question}" for question in data.get("open_questions", [])] or ["- None recorded."]
    lines += ["", "---", "Generated from trip.md. Edit the source records, then regenerate.", ""]
    output.write_text("\n".join(lines), encoding="utf-8")


def _export_days(data: dict[str, Any], output_dir: Path, force: bool) -> None:
    requested_dir = output_dir.expanduser()
    if requested_dir.is_symlink():
        raise ValueError(f"Refusing to write through a symbolic link: {requested_dir}")
    output_dir = requested_dir.resolve()
    if output_dir.exists() and not output_dir.is_dir():
        raise NotADirectoryError(f"Days output path is not a directory: {output_dir}")
    if output_dir.exists() and not force:
        raise FileExistsError(f"Refusing to overwrite {output_dir}; pass --force to update generated day files.")
    output_dir.mkdir(parents=True, exist_ok=True)
    by_day: dict[date, list[str]] = {}
    conference = data.get("conference")
    day_plans = data.get("day_plans", [])
    for plan in day_plans:
        plan_date = _as_date(plan["date"])
        parts = [f"**{item.get('start_time', '')}{'–' + item['end_time'] if item.get('end_time') else ''}** {item['title']}"
                 + (f" — {item['place']}" if item.get("place") else "")
                 + (f"\n\n{item['details']}" if item.get("details") else "")
                 for item in plan.get("items", [])]
        body = f"### {plan['title']}\n\n{plan['summary']}\n\nTimezone: {plan.get('timezone') or data['trip_window']['timezone']}"
        if parts:
            body += "\n\n" + "\n\n".join(f"- {part}" for part in parts)
        by_day.setdefault(plan_date, []).append(body)
    if conference and not day_plans:
        day = _as_date(conference["start_date"])
        final_day = _as_date(conference["end_date"])
        while day <= final_day:
            note = conference.get("program_note", "")
            sources = "\n".join(f"- [{source.get('note') or source['url']}]({source['url']})"
                                  for source in conference.get("sources", []))
            details = "\n\n".join(part for part in (note, sources) if part)
            by_day.setdefault(day, []).append(f"### {conference['name']}\n\n{details}".rstrip())
            day += timedelta(days=1)
    for activity in data.get("activities", []):
        day = _as_date(activity.get("date"))
        if not day:
            continue
        time_range = ""
        if activity.get("start_time") and activity.get("end_time"):
            time_range = f" — {activity['start_time']}–{activity['end_time']} {activity.get('timezone') or data['trip_window']['timezone']}"
        place = activity.get("place") or activity.get("address") or activity.get("city") or ""
        sources = "\n".join(f"- [{source.get('note') or source['url']}]({source['url']})"
                              for source in activity.get("sources", []))
        details = "\n\n".join(part for part in (f"Status: {activity['status']}", place, sources) if part)
        by_day.setdefault(day, []).append(f"### {activity['name']}{time_range}\n\n{details}".rstrip())
    for stay in data.get("stays", []):
        day = _as_date(stay.get("check_in"))
        if day:
            by_day.setdefault(day, []).append(f"### Check in: {stay['name']}\n\n{stay.get('address', stay['city'])}")
    for leg in data.get("transport_legs", []):
        if not leg.get("departure"):
            continue
        depart_at = datetime.fromisoformat(leg["departure"].replace("Z", "+00:00"))
        when = depart_at.strftime("%H:%M %Z").strip()
        by_day.setdefault(depart_at.date(), []).append(
            f"### {leg['mode']}: {leg['origin']} to {leg['destination']} — {when}\n\nStatus: {leg['status']}")
    for task in data.get("tasks", []):
        day = _as_date(task.get("due_date"))
        if day:
            by_day.setdefault(day, []).append(f"### Task: {task['title']}\n\nStatus: {task['status']}")
    generated = datetime.now(timezone.utc).isoformat(timespec="seconds")
    for day, items in sorted(by_day.items()):
        city = next((activity.get("city") for activity in data.get("activities", [])
                     if _as_date(activity.get("date")) == day and activity.get("city")), None)
        if not city:
            city = next((stop["name"] for stop in data.get("stops", [])
                         if _as_date(stop.get("arrival_date")) and _as_date(stop.get("departure_date"))
                         and _as_date(stop["arrival_date"]) <= day <= _as_date(stop["departure_date"])), None)
        if not city and conference and _as_date(conference["start_date"]) <= day <= _as_date(conference["end_date"]):
            city = conference["city"]
        city = city or "Trip"
        content = f"# {day.isoformat()} — {city}\n\nGenerated from `{data['trip_id']}/trip.md` at {generated}.\n\n" + "\n\n".join(items) + "\n"
        target = output_dir / f"{day.isoformat()}.md"
        if target.exists() and not force:
            raise FileExistsError(f"Refusing to overwrite {target}; pass --force to replace it.")
        target.write_text(content, encoding="utf-8")


def _cmd_export(args: argparse.Namespace) -> int:
    trip_path = _trip_path(args.trip_id)
    errors, _warnings = _messages(trip_path)
    if errors:
        for message in errors:
            print(f"ERROR: {message}")
        print("Fix validation errors before exporting.", file=sys.stderr)
        return 1
    data = _load(trip_path)
    if args.format == "days":
        output_dir = Path(args.output).expanduser()
        _export_days(data, output_dir, args.force)
        print(f"Wrote day plans to {output_dir}")
        return 0
    output = _output_path(args)
    if args.format == "ics":
        _export_ics(data, output)
    elif args.format == "csv":
        _export_csv(data, output)
    else:
        _export_overview(data, output)
    print(f"Wrote {output}")
    return 0


def _public_source(source: dict[str, Any]) -> dict[str, str] | None:
    parts = urlsplit(source.get("url", ""))
    if parts.scheme not in ("http", "https") or not parts.netloc:
        return None
    try:
        host = parts.hostname
        if not host:
            return None
        netloc = f"{host}:{parts.port}" if parts.port else host
    except ValueError:
        return None
    safe_url = urlunsplit((parts.scheme, netloc, parts.path, "", ""))
    safe_source = {"url": safe_url, "label": host}
    if source.get("checked_at"):
        safe_source["checked_at"] = source["checked_at"]
    if source.get("recheck_after"):
        safe_source["recheck_after"] = source["recheck_after"]
    return safe_source


def _site_projection(data: dict[str, Any]) -> dict[str, Any]:
    conference = data.get("conference")
    public_conference = None
    if conference:
        public_conference = {key: conference[key] for key in (
            "name", "start_date", "end_date", "city", "country", "venue", "timezone", "program_note")
            if conference.get(key) is not None}
        public_conference["sources"] = [item for source in conference.get("sources", [])
                                        if (item := _public_source(source))]
    return {
        "id": data["trip_id"],
        "title": data["title"],
        "purpose": data.get("purpose", ""),
        "status": data["status"],
        **({"historical_outcome": data["historical_outcome"]} if data.get("historical_outcome") else {}),
        "trip_window": data["trip_window"],
        "conference": public_conference,
        "stops": [{key: stop[key] for key in (
            "id", "name", "country", "purpose", "arrival_date", "departure_date", "status", "address", "latitude", "longitude")
            if stop.get(key) is not None}
            | {"sources": [item for source in stop.get("sources", []) if (item := _public_source(source))]}
            for stop in data.get("stops", [])],
        "transport_legs": [{key: leg[key] for key in (
            "id", "mode", "origin", "destination", "provider", "departure", "arrival", "status", "estimated_cost", "image_query")
            if leg.get(key) is not None}
            | {"sources": [item for source in leg.get("sources", []) if (item := _public_source(source))]}
            for leg in data.get("transport_legs", [])],
        "stays": [{key: stay[key] for key in (
            "id", "name", "city", "address", "check_in", "check_out", "status", "estimated_cost", "image_query")
            if stay.get(key) is not None}
            | {"sources": [item for source in stay.get("sources", []) if (item := _public_source(source))]}
            for stay in data.get("stays", [])],
        "activities": [{key: activity[key] for key in (
            "id", "name", "date", "start_time", "end_time", "timezone", "place", "city", "address", "status", "booking_required", "estimated_cost", "image_query")
            if activity.get(key) is not None}
            | {"sources": [item for source in activity.get("sources", []) if (item := _public_source(source))]}
            for activity in data.get("activities", [])],
        "day_plans": [{
            "id": plan["id"], "date": plan["date"], "city": plan["city"], "timezone": plan.get("timezone", ""),
            "title": plan["title"], "summary": plan["summary"],
            "sources": [item for source in plan.get("sources", []) if (item := _public_source(source))],
            "items": [{key: item[key] for key in (
                "id", "title", "start_time", "end_time", "time_flexible", "place", "address", "directions", "duration", "buffer",
                "status", "booking_required", "estimated_cost", "fallback", "accessibility", "details", "image_query")
                if item.get(key) is not None}
                | {"sources": [source for item_source in item.get("sources", [])
                               if (source := _public_source(item_source))]}
                for item in plan.get("items", [])],
        } for plan in data.get("day_plans", [])],
        "tasks": [{key: task[key] for key in ("id", "title", "due_date", "status")
                   if task.get(key) is not None}
                  for task in data.get("tasks", [])],
        "budget": {
            "base_currency": (data.get("budget") or {}).get("base_currency", ""),
            "target_total": (data.get("budget") or {}).get("target_total"),
            "exchange_rates": (data.get("budget") or {}).get("exchange_rates"),
            "entries": [{key: entry[key] for key in ("id", "category", "amount", "currency", "state")
                         if entry.get(key) is not None}
                        for entry in (data.get("budget") or {}).get("entries", [])],
        },
    }


def _cmd_export_site(args: argparse.Namespace) -> int:
    trips: list[dict[str, Any]] = []
    for path in sorted(TRIPS.glob("*/trip.md")):
        data = _load(path)
        if data.get("site_visibility") != "public":
            continue
        errors, warnings = _messages(path)
        if errors:
            for message in errors:
                print(f"ERROR {data.get('trip_id')}: {message}", file=sys.stderr)
            raise ValueError("A public trip has validation errors; fix them before building site data.")
        for warning in warnings:
            print(f"WARN {data['trip_id']}: {warning}", file=sys.stderr)
        trips.append(_site_projection(data))
    output = _output_path(args)
    payload = {"generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"), "trips": trips}
    output.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote curated public data for {len(trips)} trip(s) to {output}")
    return 0


def _parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="tripctl", description="Validate and export travel plans.")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("list", help="List trip records.").set_defaults(handler=_cmd_list)
    for name, help_text, handler in (
        ("show", "Print one trip record.", _cmd_show),
        ("validate", "Validate one trip record.", _cmd_validate),
    ):
        command = commands.add_parser(name, help=help_text)
        command.add_argument("trip_id")
        command.set_defaults(handler=handler)
    new = commands.add_parser("new", help="Create a single-file trip plan from the template.")
    new.add_argument("trip_id")
    new.add_argument("--title", required=True)
    new.add_argument("--destination", required=True, help="New folder under this project's trips/ directory.")
    new.set_defaults(handler=_cmd_new)
    export = commands.add_parser("export", help="Generate an overview, ICS calendar, or locations CSV.")
    export.add_argument("trip_id")
    export.add_argument("--format", choices=("overview", "days", "ics", "csv"), required=True)
    export.add_argument("--output", required=True, help="Output file path; use a directory for days.")
    export.add_argument("--force", action="store_true", help="Replace an existing output file or generated day files.")
    export.set_defaults(handler=_cmd_export)
    site_export = commands.add_parser("export-site", help="Build the allowlisted JSON for the GitHub Pages UI.")
    site_export.add_argument("--output", required=True, help="Output JSON path, for example site/data/trips.json.")
    site_export.add_argument("--force", action="store_true", help="Replace an existing JSON file.")
    site_export.set_defaults(handler=_cmd_export_site)
    return parser


def main() -> int:
    args = _parser().parse_args()
    try:
        return args.handler(args)
    except (OSError, ValueError, yaml.YAMLError, ZoneInfoNotFoundError) as error:
        print(f"tripctl: {error}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
