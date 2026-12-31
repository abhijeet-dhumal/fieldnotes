const app = document.querySelector("#app");
const updatedAt = document.querySelector("#updated-at");
const state = { trips: [], trip: null, day: null, bookTab: "stays" };
window.history.scrollRestoration = "manual";

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const dateLabel = (value, options = { day: "numeric", month: "short", year: "numeric" }) => {
  if (!value) return "Dates to be decided";
  const parsed = new Date(`${value}T12:00:00`);
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat(undefined, options).format(parsed);
};

const tripWindowLabel = (trip) => {
  const start = trip.trip_window?.start_date;
  const end = trip.trip_window?.end_date;
  if (start && end) return `${dateLabel(start)} – ${dateLabel(end)}`;
  if (start) return `From ${dateLabel(start)}`;
  if (end) return `Through ${dateLabel(end)}`;
  return "";
};

const timeRange = (item) => {
  if (item.start_time) return `${item.start_time}${item.end_time ? `–${item.end_time}` : ""}`;
  return item.time_flexible ? "Flexible time" : "";
};

const storageGet = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};

const storageSet = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* Keep navigation usable if storage is unavailable. */ }
};

const stepDone = (trip, item) => storageGet(`travel-planner:step:${trip.id}:${item.id}`) === "true";
const taskDone = (trip, task) => {
  const saved = storageGet(`travel-planner:task:${trip.id}:${task.id}`);
  return saved === null ? task.status === "done" : saved === "true";
};

const dateStringInTimezone = (timeZone) => {
  if (!timeZone) {
    const date = new Date();
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  }
  const parts = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const safeLink = (source) => {
  try {
    const url = new URL(source.url);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const link = el("a", "source-link", source.label || url.hostname);
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  } catch { return null; }
};

const TIME_DISPLAY_KEY = "travel-planner:time-display";
const INDIA_TIME_ZONE = "Asia/Kolkata";
const EASTERN_TIME_ZONE = "America/New_York";
const timeDisplayModes = ["trip", "india", "eastern", "both", "all"];
function timeDisplayMode() {
  const saved = storageGet(TIME_DISPLAY_KEY);
  return timeDisplayModes.includes(saved) ? saved : "trip";
}

function localDateTimeToInstant(date, time, timeZone) {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const desired = Date.UTC(year, month - 1, day, hour, minute);
  let instant = desired;
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    });
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const parts = Object.fromEntries(formatter.formatToParts(new Date(instant)).map(({ type, value }) => [type, value]));
      const represented = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
      const adjustment = desired - represented;
      if (!adjustment) return new Date(instant);
      instant += adjustment;
    }
  } catch { /* Invalid IANA zones fall back to the source time label. */ }
  return null;
}

function formatInstantAt(instant, timeZone, sourceDate) {
  const formatter = new Intl.DateTimeFormat(timeZone === EASTERN_TIME_ZONE ? "en-US" : "en-GB", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short",
  });
  const parts = Object.fromEntries(formatter.formatToParts(instant).map(({ type, value }) => [type, value]));
  const actualDate = `${parts.year}-${parts.month}-${parts.day}`;
  const dayDelta = (Date.parse(`${actualDate}T00:00:00Z`) - Date.parse(`${sourceDate}T00:00:00Z`)) / 86400000;
  const offset = dayDelta ? ` (${dayDelta > 0 ? "+" : ""}${dayDelta}d)` : "";
  const zoneLabel = timeZone === INDIA_TIME_ZONE ? "IST" : parts.timeZoneName;
  return { clock: `${parts.hour}:${parts.minute}`, zone: zoneLabel, offset, date: actualDate };
}

function addDateDay(date, days) {
  const shifted = new Date(`${date}T00:00:00Z`);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted.toISOString().slice(0, 10);
}

function formatTimeRangeInZone(item, day, sourceZone, targetZone) {
  if (!item.start_time || !sourceZone || !targetZone) return timeRange(item);
  const endDate = item.end_time && item.end_time < item.start_time ? addDateDay(day.date, 1) : day.date;
  const startInstant = localDateTimeToInstant(day.date, item.start_time, sourceZone);
  const endInstant = item.end_time ? localDateTimeToInstant(endDate, item.end_time, sourceZone) : null;
  if (!startInstant || (item.end_time && !endInstant)) return timeRange(item);
  const start = formatInstantAt(startInstant, targetZone, day.date);
  const end = endInstant ? formatInstantAt(endInstant, targetZone, day.date) : null;
  const offsets = [...new Set([start.offset, end?.offset].filter(Boolean))].join(" ");
  const zone = end && end.zone !== start.zone ? `${start.zone}/${end.zone}` : start.zone;
  return `${start.clock}${end ? `–${end.clock}` : ""} ${zone}${offsets ? ` ${offsets}` : ""}`;
}

function formatStepTime(item, day, fallbackZone) {
  if (!item.start_time) return timeRange(item);
  const sourceZone = day.timezone || fallbackZone;
  const zones = timeZonesForMode(timeDisplayMode(), sourceZone);
  return zones.map((zone) => formatTimeRangeInZone(item, day, sourceZone, zone)).join(" · ");
}

function timeZonesForMode(mode, tripZone) {
  if (mode === "india") return [INDIA_TIME_ZONE];
  if (mode === "eastern") return [EASTERN_TIME_ZONE];
  if (mode === "both") return [...new Set([tripZone, INDIA_TIME_ZONE].filter(Boolean))];
  if (mode === "all") return [...new Set([tripZone, INDIA_TIME_ZONE, EASTERN_TIME_ZONE].filter(Boolean))];
  return [tripZone].filter(Boolean);
}

function renderTimeDisplayControl(trip) {
  const hasTimedEvents = (trip.day_plans || []).some((day) => (day.items || []).some((item) => item.start_time))
    || (trip.transport_legs || []).some((leg) => leg.departure || leg.arrival)
    || (trip.activities || []).some((activity) => activity.start_time);
  if (!hasTimedEvents) return null;
  const control = el("div", "time-display-control mb-3");
  const label = el("label", "small text-secondary fw-semibold", "Show times as");
  label.htmlFor = "time-display-select";
  const select = el("select", "form-select form-select-sm");
  select.id = "time-display-select";
  select.setAttribute("aria-label", "Choose itinerary time zone display");
  for (const [value, title] of [
    ["trip", "Trip local"],
    ["india", "India (IST)"],
    ["eastern", "US Eastern (EST/EDT)"],
    ["both", "Trip + India"],
    ["all", "Trip + India + Eastern"],
  ]) {
    const option = el("option", "", title);
    option.value = value;
    option.selected = value === timeDisplayMode();
    select.append(option);
  }
  select.addEventListener("change", () => {
    storageSet(TIME_DISPLAY_KEY, select.value);
    render();
  });
  control.append(label, select);
  return control;
}

const appendSource = (parent, source) => {
  const link = safeLink(source);
  if (!link) return;
  const row = el("div", "source-row");
  row.append(link);
  const meta = [];
  if (source.checked_at) meta.push(`Checked ${dateLabel(source.checked_at)}`);
  if (source.recheck_after) meta.push(`Recheck by ${dateLabel(source.recheck_after)}`);
  if (meta.length) row.append(el("small", "text-secondary", meta.join(" · ")));
  parent.append(row);
};

function setUrl(trip, day) {
  const url = new URL(window.location.href);
  url.hash = trip.id;
  if (day) url.searchParams.set("day", day.date);
  else url.searchParams.delete("day");
  window.history.replaceState(null, "", url);
}

function chooseDay(trip, preferredDate) {
  const days = trip.day_plans || [];
  if (!days.length) return null;
  return days.find((day) => day.date === preferredDate)
    || days.find((day) => day.date === dateStringInTimezone(trip.trip_window?.timezone))
    || days.find((day) => day.date === storageGet(`travel-planner:day:${trip.id}`))
    || days[0];
}

const routeStops = (place) => place?.split(/\s*[→➜]\s*/).filter(Boolean) || [];

function directionsUrl(origin, destination, waypoints = []) {
  const params = new URLSearchParams({ api: "1", origin, destination });
  if (waypoints.length) params.set("waypoints", waypoints.join("|"));
  return `https://www.google.com/maps/dir/?${params}`;
}

function mapLink(item) {
  const place = [item.address, item.place].find((value) => value && value !== "TBD");
  if (!place) return null;
  const route = routeStops(item.place);
  const url = route.length > 1
    ? directionsUrl(route[0], (item.address !== "TBD" && item.address) || route.at(-1), route.slice(1, -1))
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
  const link = el("a", "btn btn-sm btn-outline-primary", "Open in Maps");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function formatBookingWhen(record, trip) {
  const mode = timeDisplayMode();
  const tripZone = record.timezone || trip.trip_window?.timezone;
  if (record.departure || record.arrival) {
    const formatEndpoint = (value) => {
      if (!value) return "";
      const instant = new Date(value);
      if (Number.isNaN(instant.getTime())) return value;
      const offset = value.endsWith("Z") ? "UTC" : (value.match(/([+-]\d{2}:\d{2})$/)?.[1] || "UTC");
      const local = `${dateLabel(value.slice(0, 10), { day: "numeric", month: "short" })} · ${value.slice(11, 16)} ${offset === "UTC" ? "UTC" : `UTC${offset}`}`;
      const formatted = new Map([
        [INDIA_TIME_ZONE, formatInstantAt(instant, INDIA_TIME_ZONE, value.slice(0, 10))],
        [EASTERN_TIME_ZONE, formatInstantAt(instant, EASTERN_TIME_ZONE, value.slice(0, 10))],
      ]);
      const zoneLabel = (zone) => {
        const converted = formatted.get(zone);
        return `${dateLabel(converted.date, { day: "numeric", month: "short" })} · ${converted.clock} ${converted.zone}${converted.offset}`;
      };
      if (mode === "trip") return local;
      if (mode === "india") return zoneLabel(INDIA_TIME_ZONE);
      if (mode === "eastern") return zoneLabel(EASTERN_TIME_ZONE);
      const labels = [local, zoneLabel(INDIA_TIME_ZONE)];
      if (mode === "all") labels.push(zoneLabel(EASTERN_TIME_ZONE));
      return labels.join(" · ");
    };
    return [record.departure, record.arrival].filter(Boolean).map(formatEndpoint).join(" → ");
  }
  const targetZones = timeZonesForMode(mode, tripZone);
  if (record.date && record.start_time && tripZone) {
    const day = { date: record.date, timezone: record.timezone || tripZone };
    const item = { start_time: record.start_time, end_time: record.end_time };
    return targetZones.map((zone) => `${dateLabel(record.date, { day: "numeric", month: "short" })} · ${formatTimeRangeInZone(item, day, day.timezone, zone)}`).join(" · ");
  }
  return record.when || "";
}

const costLabel = (cost) => money(cost);

function collectBookings(trip) {
  const recordsById = new Map();
  const add = (record) => {
    if (!(record.title || record.location || record.status || record.bookingRequired !== undefined)) return;
    const key = record.id || `${record.kind}:${record.title}`;
    const existing = recordsById.get(key);
    if (!existing) {
      recordsById.set(key, record);
      return;
    }
    for (const [field, value] of Object.entries(record)) {
      if (field === "sources") {
        const sources = [...(existing.sources || []), ...(value || [])];
        existing.sources = [...new Map(sources.map((source) => [source.url, source])).values()];
      } else if (value !== undefined && value !== null && value !== ""
        && (existing[field] === undefined || existing[field] === null || existing[field] === "")) {
        existing[field] = value;
      }
    }
  };

  for (const leg of trip.transport_legs || []) {
    add({
      id: leg.id,
      kind: leg.mode || "Transport",
      title: [leg.origin, leg.destination].filter(Boolean).join(" → ") || leg.provider,
      when: [leg.departure, leg.arrival].filter(Boolean).map((value) => `${dateLabel(value.slice(0, 10))} · ${value.slice(11, 16)}`).join(" → "),
      sortKey: leg.departure || leg.arrival || "9999",
      status: leg.status,
      provider: leg.provider,
      image_query: leg.image_query,
      place: [leg.origin, leg.destination].filter(Boolean).join(" "),
      city: trip.stops?.find((stop) => stop.name === leg.origin)?.name || "",
      departure: leg.departure,
      arrival: leg.arrival,
      cost: costLabel(leg.estimated_cost),
      origin: leg.origin,
      destination: leg.destination,
      sources: leg.sources || [],
    });
  }

  for (const stay of trip.stays || []) {
    add({
      id: stay.id,
      kind: "Stay",
      title: stay.name,
      image_query: stay.image_query,
      place: stay.city,
      city: stay.city,
      when: [stay.check_in && `Check-in ${dateLabel(stay.check_in)}`, stay.check_out && `Check-out ${dateLabel(stay.check_out)}`].filter(Boolean).join(" · "),
      sortKey: stay.check_in || stay.check_out || "9999",
      status: stay.status,
      location: [stay.address, stay.city].filter(Boolean).join(", "),
      cost: costLabel(stay.estimated_cost),
      sources: stay.sources || [],
    });
  }

  for (const activity of trip.activities || []) {
    if (activity.booking_required === undefined && !activity.status) continue;
    const route = routeStops(activity.place);
    add({
      id: activity.id,
      kind: "Activity",
      title: activity.name,
      image_query: activity.image_query,
      place: activity.place || activity.city,
      city: activity.city,
      when: [activity.date && dateLabel(activity.date), activity.start_time && `${activity.start_time}${activity.end_time ? `–${activity.end_time}` : ""}`].filter(Boolean).join(" · "),
      sortKey: `${activity.date || "9999"}T${activity.start_time || ""}`,
      date: activity.date,
      start_time: activity.start_time,
      end_time: activity.end_time,
      timezone: activity.timezone,
      status: activity.status,
      bookingRequired: activity.booking_required,
      origin: route.length > 1 ? route[0] : undefined,
      destination: route.length > 1 ? activity.address || route.at(-1) : undefined,
      waypoints: route.slice(1, -1),
      location: route.length > 1
        ? activity.address || route.at(-1)
        : [activity.address, activity.place, activity.city].filter(Boolean).join(", "),
      cost: costLabel(activity.estimated_cost),
      sources: activity.sources || [],
    });
  }

  for (const day of trip.day_plans || []) {
    for (const item of day.items || []) {
      // Only things that need a reservation; lunch, rest and free walks stay in the itinerary.
      if (!item.booking_required && !["booked", "completed"].includes(item.status) && !recordsById.has(item.id)) continue;
      add({
        id: item.id,
        kind: "Itinerary item",
        title: item.title,
        image_query: item.image_query,
        place: item.place || day.city,
        city: day.city,
        when: [dateLabel(day.date), timeRange(item)].filter(Boolean).join(" · "),
        sortKey: `${day.date}T${item.start_time || ""}`,
        date: day.date,
        start_time: item.start_time,
        end_time: item.end_time,
        timezone: day.timezone,
        status: item.status,
        bookingRequired: item.booking_required,
        location: [item.address, item.place || day.city].filter(Boolean).join(", "),
        cost: costLabel(item.estimated_cost),
        sources: item.sources || [],
      });
    }
  }

  return [...recordsById.values()].sort((left, right) => left.sortKey.localeCompare(right.sortKey));
}

function bookingMapLink(record) {
  if (record.origin && record.destination) {
    const link = el("a", "btn btn-sm btn-outline-primary", "Open route in Maps");
    link.href = directionsUrl(record.origin, record.destination, record.waypoints);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }
  if (!record.location) return null;
  const link = el("a", "btn btn-sm btn-outline-primary", "Open in Maps");
  link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(record.location)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

/* ---------- Single-page view ---------- */

const CITY_COLORS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"];
const NEUTRAL_COLOR = "#9aa3a0";
const STATUS_TEXT = {
  proposed: "Idea, nothing to book yet",
  researched: "Priced, not confirmed",
  selected: "Chosen, not booked",
  booked: "Booked",
  completed: "Done",
  cancelled: "Cancelled",
};
const STATUS_SHORT = {
  proposed: "Idea", researched: "Priced", selected: "Chosen", booked: "Booked", completed: "Done", cancelled: "Cancelled",
};
const STATUS_MARK = { proposed: "○", researched: "◔", selected: "◑", booked: "✓", completed: "✓", cancelled: "✕" };
let mapHandle = null;

const norm = (value) => (value || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const cleanName = (value) => (value || "").replace(/\s*\([^)]*\)\s*/g, " ").trim();
const known = (value) => value !== undefined && value !== null && value !== "" && value !== "TBD";
const shortDate = (value) => dateLabel(value, { day: "numeric", month: "short" });
const weekDate = (value) => dateLabel(value, { weekday: "short", day: "numeric", month: "short" });
const dayDiff = (from, to) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);
const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;
const today = (trip) => dateStringInTimezone(trip.trip_window?.timezone);

const plainMoney = (amount, currency, digits = 0) => new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US",
  { style: "currency", currency, maximumFractionDigits: digits }).format(amount);

// Rates and the currencies to show come from the trip's budget.exchange_rates. Each amount is
// shown in every display currency; "≈" marks a converted figure. With no rates, an amount shows as quoted.
function money(cost) {
  if (!cost || !known(cost.amount)) return "";
  const amount = Number(cost.amount);
  if (!Number.isFinite(amount)) return [cost.amount, cost.currency].filter(Boolean).join(" ");
  if (amount === 0) return "Free";
  if (!cost.currency) return String(amount);
  const exact = (value, currency) => plainMoney(value, currency, Number.isInteger(value) ? 0 : 2);
  try {
    const budget = state.trip?.budget || {};
    const base = budget.base_currency;
    const perUnit = { ...(budget.exchange_rates?.per_unit || {}), ...(base ? { [base]: 1 } : {}) };
    const shown = budget.exchange_rates?.display_currencies || [];
    if (!shown.length || !perUnit[cost.currency]) return exact(amount, cost.currency);
    const inBase = amount * perUnit[cost.currency];
    return shown.filter((currency) => perUnit[currency]).map((currency) => {
      if (currency === cost.currency) return exact(amount, currency);
      const value = inBase / perUnit[currency];
      // Converted figures are rough, so large ones are rounded to the nearest ten.
      return `≈${plainMoney(value >= 1000 ? Math.round(value / 10) * 10 : Math.max(1, Math.round(value)), currency)}`;
    }).join(" · ") || exact(amount, cost.currency);
  } catch { return `${amount} ${cost.currency}`; }
}

function rangeLabel(start, end) {
  if (!start && !end) return "";
  if (!end || start === end) return shortDate(start || end);
  if (start && start.slice(0, 7) === end.slice(0, 7)) return `${Number(start.slice(8, 10))}–${shortDate(end)}`;
  return `${shortDate(start)} – ${shortDate(end)}`;
}

function modeIcon(mode = "") {
  const text = mode.toLowerCase();
  if (/flight|plane|fly/.test(text)) return "✈️";
  if (/train|rail|metro|tram/.test(text)) return "🚆";
  if (/bus|coach/.test(text)) return "🚌";
  if (/ferry|boat/.test(text)) return "⛴️";
  if (/taxi|car/.test(text)) return "🚕";
  return "🧭";
}

function statusChip(status, long = false) {
  if (!status) return null;
  const chip = el("span", `chip status status-${status}`);
  chip.append(el("span", "status-mark", STATUS_MARK[status] || "•"), (long ? STATUS_TEXT : STATUS_SHORT)[status] || status);
  chip.title = STATUS_TEXT[status] || status;
  return chip;
}

/* ---------- Trip model ---------- */

function buildModel(trip) {
  const stops = trip.stops || [];
  const multiDay = stops.filter((stop) => stop.arrival_date && stop.departure_date && stop.departure_date > stop.arrival_date);
  const bases = multiDay.length ? multiDay : stops;
  const dayTrips = stops.filter((stop) => !bases.includes(stop));
  const color = new Map(bases.map((stop, index) => [stop.id, CITY_COLORS[index] || NEUTRAL_COLOR]));
  const items = new Map();
  for (const day of trip.day_plans || []) for (const item of day.items || []) items.set(item.id, { day, item });
  const model = { trip, stops, bases, dayTrips, color, items, legs: trip.transport_legs || [], stays: trip.stays || [] };
  model.baseFor = (date) => bases.find((stop) => stop.arrival_date <= date && date < stop.departure_date)
    || (bases.length && bases.at(-1).departure_date === date ? bases.at(-1) : null);
  const homeBase = (stop) => bases.find((base) => stop.arrival_date >= base.arrival_date && stop.arrival_date <= base.departure_date);
  model.tripsFrom = (base) => dayTrips.filter((stop) => homeBase(stop) === base)
    .sort((left, right) => left.arrival_date.localeCompare(right.arrival_date));
  model.stayFor = (stop) => model.stays.find((stay) => norm(stay.city) === norm(stop.name))
    || model.stays.find((stay) => stay.check_in === stop.arrival_date);
  model.matches = (text, stop) => norm(text).includes(norm(stop.name));
  model.legBetween = (from, to) => model.legs.find((leg) => model.matches(leg.origin, from) && model.matches(leg.destination, to))
    || model.legs.find((leg) => model.matches(leg.origin, to) && model.matches(leg.destination, from));
  const isStop = (text) => stops.some((stop) => model.matches(text, stop));
  model.legIn = bases.length ? model.legs.find((leg) => model.matches(leg.destination, bases[0]) && !isStop(leg.origin)) : null;
  model.legOut = bases.length ? model.legs.find((leg) => model.matches(leg.origin, bases.at(-1)) && !isStop(leg.destination)) : null;
  model.legWhen = (leg) => {
    if (leg.departure || leg.arrival) return formatBookingWhen(leg, trip);
    const found = items.get(leg.id);
    if (!found) return "";
    return [weekDate(found.day.date), formatStepTime(found.item, found.day, trip.trip_window?.timezone)].filter(Boolean).join(" · ");
  };
  model.legSort = (leg, index) => leg.departure || (items.has(leg.id)
    ? `${items.get(leg.id).day.date}T${items.get(leg.id).item.start_time || "00:00"}` : `9999-${String(index).padStart(3, "0")}`);
  model.legCost = (leg) => money(leg.estimated_cost) || money(items.get(leg.id)?.item.estimated_cost);
  return model;
}

function taskParts(task) {
  const match = task.title.match(/^([^:]{2,24}):\s*(.+)$/);
  if (!match) return { group: "Other", text: task.title };
  return { group: match[1], text: match[2].charAt(0).toUpperCase() + match[2].slice(1) };
}

function dueLabel(trip, date) {
  if (!date) return "";
  const days = dayDiff(today(trip), date);
  if (days < 0) return `${plural(-days, "day")} overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `In ${days} days`;
}

function bookingRecords(trip) {
  return collectBookings(trip).filter((record) => known(record.status) || record.bookingRequired);
}

function budgetSummary(trip) {
  const budget = trip.budget;
  const entries = (budget?.entries || []).filter((entry) => Number(entry.amount) > 0);
  if (!entries.length) return null;
  const currency = budget.base_currency || entries[0].currency;
  const same = entries.filter((entry) => (entry.currency || currency) === currency);
  const total = same.reduce((sum, entry) => sum + Number(entry.amount), 0);
  return { entries: same, currency, total, target: Number(budget.target_total) || null };
}

/* ---------- Hover pop-ups ---------- */

const tipBox = el("div", "tip");
tipBox.setAttribute("role", "tooltip");
document.body.append(tipBox);

function tipContent(info) {
  const box = el("div", "tip-inner");
  if (info.kicker) box.append(el("div", "tip-kicker", info.kicker));
  box.append(el("div", "tip-title", info.title));
  const rows = (info.rows || []).filter(([, value]) => known(value));
  if (rows.length) {
    const list = el("dl", "tip-rows");
    for (const [label, value] of rows) list.append(el("dt", "", label), el("dd", "", String(value)));
    box.append(list);
  }
  if (info.note) box.append(el("div", "tip-note", info.note));
  return box;
}

function placeTip(x, y) {
  const pad = 12;
  const { width, height } = tipBox.getBoundingClientRect();
  let left = x + 16;
  let top = y + 18;
  if (left + width + pad > window.innerWidth) left = Math.max(pad, x - width - 16);
  if (top + height + pad > window.innerHeight) top = Math.max(pad, y - height - 14);
  tipBox.style.left = `${left}px`;
  tipBox.style.top = `${top}px`;
}

const hideTip = () => tipBox.classList.remove("is-on");
window.addEventListener("scroll", hideTip, { passive: true });

function attachTip(node, info) {
  if (!node || !info) return node;
  node.classList.add("has-tip");
  const show = (x, y) => {
    tipBox.replaceChildren(tipContent(info));
    tipBox.classList.add("is-on");
    placeTip(x, y);
  };
  node.addEventListener("mouseenter", (event) => show(event.clientX, event.clientY));
  node.addEventListener("mousemove", (event) => placeTip(event.clientX, event.clientY));
  node.addEventListener("mouseleave", hideTip);
  node.addEventListener("focus", () => {
    const box = node.getBoundingClientRect();
    show(box.left + Math.min(box.width / 2, 120), box.bottom - 8);
  });
  node.addEventListener("blur", hideTip);
  return node;
}

function stopInfo(model, stop) {
  const stay = model.stayFor(stop);
  const nights = stop.arrival_date && stop.departure_date ? dayDiff(stop.arrival_date, stop.departure_date) : 0;
  const trips = model.bases.includes(stop) ? model.tripsFrom(stop) : [];
  return {
    kicker: [stop.country, nights ? plural(nights, "night") : "Day trip"].filter(Boolean).join(" · "),
    title: stop.name,
    rows: [
      ["Dates", rangeLabel(stop.arrival_date, stop.departure_date)],
      ["Why", stop.purpose],
      ["Stay", nights && stay ? cleanName(stay.name) : ""],
      ["Stay cost", nights && stay ? money(stay.estimated_cost) : ""],
      ["Stay status", nights && stay ? STATUS_TEXT[stay.status] || stay.status : ""],
      ["Day trips", trips.map((trip) => `${trip.name} (${shortDate(trip.arrival_date)})`).join(", ")],
      ["Arrive by", stop === model.bases[0] && model.legIn ? `${model.legIn.mode} from ${cleanName(model.legIn.origin)}` : ""],
      ["Leave by", stop === model.bases.at(-1) && model.legOut ? `${model.legOut.mode} to ${cleanName(model.legOut.destination)}` : ""],
    ],
  };
}

function legInfo(model, leg) {
  return {
    kicker: `${modeIcon(leg.mode)} ${leg.mode || "Transport"}`,
    title: `${leg.origin} → ${leg.destination}`,
    rows: [
      ["When", model.legWhen(leg)],
      ["With", leg.provider],
      ["Cost", model.legCost(leg)],
      ["Status", STATUS_TEXT[leg.status] || leg.status],
    ],
  };
}

function dayCosts(day) {
  const sums = new Map();
  for (const item of day.items || []) {
    const amount = Number(item.estimated_cost?.amount);
    if (amount > 0) sums.set(item.estimated_cost.currency || "", (sums.get(item.estimated_cost.currency || "") || 0) + amount);
  }
  return [...sums].map(([currency, amount]) => money({ amount: Math.round(amount * 100) / 100, currency }));
}

function dayInfo(model, day, index) {
  const items = day.items || [];
  const toBook = items.filter((item) => item.booking_required && !["booked", "completed"].includes(item.status));
  return {
    kicker: `Day ${index + 1} · ${weekDate(day.date)}`,
    title: day.title,
    rows: [
      ["Where", day.city],
      ["Plan", day.summary],
      ["Steps", items.map((item) => [item.start_time, item.title].filter(Boolean).join(" ")).join("\n")],
      ["Cost", dayCosts(day).join(" + ")],
      ["To book", toBook.map((item) => item.title).join(", ")],
    ],
  };
}

/* ---------- Section frame ---------- */

function sectionFrame(id, title, lead) {
  const section = el("section", `block block-${id}`);
  section.id = `sec-${id}`;
  const head = el("header", "block-head");
  head.append(el("h2", "block-title", title));
  if (lead) head.append(el("p", "block-lead", lead));
  section.append(head);
  return section;
}

/* ---------- Calendar export ---------- */

// Builds an iCalendar (.ics) file in the browser from the plan already on the page, so it
// also works offline. Timed steps are written in UTC, which every calendar app reads the
// same way; steps without a time and checklist deadlines become all-day events.
const icsEscape = (value) => String(value ?? "").replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");
const icsUtc = (instant) => instant.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsDay = (date) => date.replace(/-/g, "");

// Lines longer than 75 bytes must be folded; a multi-byte character is never split.
function icsFold(line) {
  const encoder = new TextEncoder();
  const out = [];
  let current = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > (out.length ? 74 : 75)) { out.push(current); current = ""; size = 0; }
    current += char;
    size += bytes;
  }
  out.push(current);
  return out.join("\r\n ");
}

function icsAlarm(minutes, text, allDay) {
  if (minutes === null) return [];
  // An all-day event starts at midnight, so its reminder is set for 09:00 that morning.
  const trigger = allDay ? "PT9H" : `-PT${minutes}M`;
  return ["BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEscape(text)}`, `TRIGGER:${trigger}`, "END:VALARM"];
}

function stepEvent(trip, day, item, minutes, stamp) {
  const zone = day.timezone || trip.trip_window?.timezone || "UTC";
  const lines = ["BEGIN:VEVENT", `UID:${trip.id}-${item.id}@fieldnotes`, `DTSTAMP:${stamp}`];
  const start = item.start_time ? localDateTimeToInstant(day.date, item.start_time, zone) : null;
  if (start) {
    let end = item.end_time ? localDateTimeToInstant(day.date, item.end_time, zone) : null;
    if (end && end <= start) end = new Date(end.getTime() + 86400000);
    if (!end) end = new Date(start.getTime() + 30 * 60000);
    lines.push(`DTSTART:${icsUtc(start)}`, `DTEND:${icsUtc(end)}`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${icsDay(day.date)}`, `DTEND;VALUE=DATE:${icsDay(addDateDay(day.date, 1))}`);
  }
  const needsBooking = item.booking_required && !["booked", "completed"].includes(item.status);
  lines.push(`SUMMARY:${icsEscape(`${needsBooking ? "⚑ " : ""}${item.title}`)}`);
  const place = [item.place, item.address].filter(known).join(", ");
  if (place) lines.push(`LOCATION:${icsEscape(place)}`);
  const notes = [];
  if (needsBooking) notes.push("NOT BOOKED YET.");
  if (known(item.directions)) notes.push(item.directions);
  if (known(item.details)) {
    for (const group of noteCallouts(item.details)) notes.push(`${CALLOUT_KINDS[group.kind].label.toUpperCase()}: ${group.lines.join(" ")}`);
  }
  if (known(item.fallback)) notes.push(`If plans change: ${item.fallback}`);
  const cost = money(item.estimated_cost);
  if (cost) notes.push(`Cost: ${cost}`);
  if (notes.length) lines.push(`DESCRIPTION:${icsEscape(notes.join("\n\n"))}`);
  lines.push(`STATUS:${["booked", "completed"].includes(item.status) ? "CONFIRMED" : "TENTATIVE"}`);
  lines.push(...icsAlarm(minutes, item.title, !start), "END:VEVENT");
  return lines;
}

function taskEvent(trip, task, minutes, stamp) {
  const parts = taskParts(task);
  return ["BEGIN:VEVENT", `UID:${trip.id}-task-${task.id}@fieldnotes`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${icsDay(task.due_date)}`, `DTEND;VALUE=DATE:${icsDay(addDateDay(task.due_date, 1))}`,
    `SUMMARY:${icsEscape(`☐ ${parts.text}`)}`, `DESCRIPTION:${icsEscape(`${parts.group} deadline for ${trip.title}.`)}`,
    "TRANSP:TRANSPARENT", ...icsAlarm(minutes, `Due today: ${parts.text}`, true), "END:VEVENT"];
}

// scope: "trip" (every day plus open deadlines), "day" (the selected day), or "tasks" (open deadlines only).
function buildCalendar(trip, scope, minutes) {
  const stamp = icsUtc(new Date());
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fieldnotes travel planner//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${icsEscape(trip.title)}`];
  let count = 0;
  const days = (trip.day_plans || []).filter((day) => scope === "trip" || (scope === "day" && day.date === state.day));
  for (const day of days) {
    for (const item of day.items || []) { lines.push(...stepEvent(trip, day, item, minutes, stamp)); count += 1; }
  }
  if (scope !== "day") {
    for (const task of trip.tasks || []) {
      if (!task.due_date || taskDone(trip, task)) continue;
      lines.push(...taskEvent(trip, task, minutes, stamp));
      count += 1;
    }
  }
  lines.push("END:VCALENDAR");
  return { text: `${lines.map(icsFold).join("\r\n")}\r\n`, count };
}

function downloadCalendar(trip, scope, minutes) {
  const { text, count } = buildCalendar(trip, scope, minutes);
  if (!count) return 0;
  const suffix = scope === "day" ? `-${state.day}` : scope === "tasks" ? "-deadlines" : "";
  const link = el("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  link.download = `${trip.id}${suffix}.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 4000);
  return count;
}

function renderCalendarExport(trip) {
  if (!(trip.day_plans || []).length && !(trip.tasks || []).length) return null;
  const box = el("details", "cal-export");
  box.append(el("summary", "btn", "📅 Add to calendar"));
  const panel = el("div", "cal-export-panel");
  panel.append(el("p", "cal-export-lead", "Download a calendar file and open it with Google Calendar or any calendar app."));
  const row = el("label", "cal-export-row");
  row.append(el("span", "", "Remind me"));
  const select = el("select", "select");
  for (const [value, label] of [["30", "30 minutes before"], ["15", "15 minutes before"], ["60", "1 hour before"], ["120", "2 hours before"], ["none", "No reminders"]]) {
    const option = el("option", "", label);
    option.value = value;
    select.append(option);
  }
  select.value = storageGet("travel-planner:ics-reminder") || "30";
  select.addEventListener("change", () => storageSet("travel-planner:ics-reminder", select.value));
  row.append(select);
  panel.append(row);
  const status = el("p", "cal-export-status");
  status.setAttribute("role", "status");
  const choices = [];
  if ((trip.day_plans || []).length) choices.push(["trip", "Whole trip and deadlines"], ["day", "Only the selected day"]);
  if ((trip.tasks || []).some((task) => task.due_date && !taskDone(trip, task))) choices.push(["tasks", "Only the deadlines"]);
  for (const [scope, label] of choices) {
    const button = el("button", "btn cal-export-btn", label);
    button.type = "button";
    button.addEventListener("click", () => {
      const count = downloadCalendar(trip, scope, select.value === "none" ? null : Number(select.value));
      status.textContent = count ? `Downloaded ${plural(count, "event")}. Open the file to import it.` : "Nothing to export.";
    });
    panel.append(button);
  }
  panel.append(status, el("p", "cal-export-note", "Deadline reminders fire at 09:00. Importing again updates the same events in most calendar apps."));
  box.append(panel);
  return box;
}

/* ---------- Hero ---------- */

function renderHero(trip, model) {
  const hero = el("section", "hero");
  hero.id = "sec-top";
  const copy = el("div", "hero-copy");
  const now = today(trip);
  const start = trip.trip_window?.start_date;
  const end = trip.trip_window?.end_date;
  let moment = trip.status === "completed" ? "Trip completed" : "Planning";
  if (start && end && trip.status !== "completed") {
    if (now < start) moment = `${plural(dayDiff(now, start), "day")} to go`;
    else if (now <= end) moment = `Day ${dayDiff(start, now) + 1} of ${dayDiff(start, end) + 1}`;
    else moment = "Trip finished";
  }
  const titleRow = el("div", "hero-title-row");
  titleRow.append(el("h1", "hero-title", trip.title), el("span", "pill pill-strong", moment));
  if (state.trips.length > 1) {
    const select = el("select", "select hero-select");
    select.id = "trip-select";
    select.setAttribute("aria-label", "Switch trip");
    for (const optionTrip of state.trips) {
      const option = el("option", "", optionTrip.short_title || optionTrip.title);
      option.value = optionTrip.id;
      select.append(option);
    }
    select.value = trip.id;
    select.addEventListener("change", () => switchTrip(state.trips.find((item) => item.id === select.value)));
    titleRow.append(select);
  }
  const calendarExport = renderCalendarExport(trip);
  if (calendarExport) titleRow.append(calendarExport);
  copy.append(titleRow);
  const sub = el("p", "hero-purpose", [tripWindowLabel(trip), trip.purpose].filter(Boolean).join(" · "));
  sub.title = trip.purpose || "";
  sub.addEventListener("click", () => sub.classList.toggle("is-open"));
  copy.append(sub);

  const tiles = el("div", "tiles");
  const tile = (value, label, info) => {
    const node = el("div", "tile");
    node.tabIndex = 0;
    node.append(el("div", "tile-value", String(value)), el("div", "tile-label", label));
    tiles.append(info ? attachTip(node, info) : node);
  };
  const days = trip.day_plans || [];
  const countries = new Set(model.stops.map((stop) => stop.country).filter(Boolean));
  tile(days.length, "days", { title: `${days.length} days`, rows: [["Dates", tripWindowLabel(trip)],
    ["Planned steps", days.reduce((sum, day) => sum + (day.items || []).length, 0)]] });
  tile(model.bases.length, model.bases.length === 1 ? "city" : "cities", { title: "Where you stay",
    rows: [["Cities", model.bases.map((stop) => stop.name).join(" → ")], ["Day trips", model.dayTrips.map((stop) => stop.name).join(", ")],
      ["Countries", [...countries].join(", ")]] });
  const records = bookingRecords(trip);
  if (records.length) {
    const booked = records.filter((record) => ["booked", "completed"].includes(record.status));
    const open = records.filter((record) => !booked.includes(record));
    tile(`${booked.length}/${records.length}`, "booked", { title: "Bookings",
      rows: [["Booked", booked.length], ["Still to book", open.length], ["Next to book", open.slice(0, 4).map((record) => cleanName(record.title)).join("\n")]] });
  }
  const budget = budgetSummary(trip);
  if (budget) tile(money({ amount: budget.total, currency: budget.currency }), "budget", { title: "Estimated spend",
    rows: [["Total", money({ amount: budget.total, currency: budget.currency })],
      ["Target", budget.target ? money({ amount: budget.target, currency: budget.currency }) : ""]] });
  const tasks = trip.tasks || [];
  if (tasks.length) {
    const open = tasks.filter((task) => !taskDone(trip, task)).sort((left, right) => (left.due_date || "9999").localeCompare(right.due_date || "9999"));
    tile(`${tasks.length - open.length}/${tasks.length}`, "tasks done", { title: "Checklist",
      rows: [["Left", open.length], ["Next", open.slice(0, 4).map((task) => `${shortDate(task.due_date)} ${taskParts(task).text}`).join("\n")]] });
  }
  const top = el("div", "hero-top");
  top.append(copy, tiles);
  hero.append(top);

  const bands = el("div", "bands");
  if (trip.conference) {
    const conf = trip.conference;
    const band = el("div", "band");
    band.tabIndex = 0;
    band.append(el("span", "band-mark", "◆"), el("strong", "", conf.name),
      el("span", "", [rangeLabel(conf.start_date, conf.end_date), conf.venue].filter(Boolean).join(" · ")));
    bands.append(attachTip(band, { kicker: "Trip anchor", title: conf.name,
      rows: [["Dates", rangeLabel(conf.start_date, conf.end_date)], ["Venue", conf.venue], ["City", conf.city]], note: conf.program_note }));
  }
  if (bands.childNodes.length) hero.append(bands);
  const strip = renderDeadlines(trip, now);
  if (strip) hero.append(strip);
  return hero;
}

/* ---------- Do this next ---------- */

let deadlinesOpen = false;

// Open tasks that are overdue or due within a week, side by side under the title.
// When nothing is that close, the next three show so the strip never goes blank.
function renderDeadlines(trip, now) {
  if (trip.status === "completed") return null;
  const open = (trip.tasks || []).filter((task) => !taskDone(trip, task) && task.due_date)
    .sort((left, right) => left.due_date.localeCompare(right.due_date));
  if (!open.length) return null;
  const soon = open.filter((task) => dayDiff(now, task.due_date) <= 7);
  const shown = soon.length ? soon : open.slice(0, 3);
  const late = shown.filter((task) => task.due_date < now).length;
  // Closed by default so the map stays near the top; it remembers being opened while the page is open.
  const strip = el("details", `deadlines${late ? " has-late" : ""}`);
  strip.open = deadlinesOpen;
  strip.addEventListener("toggle", () => { deadlinesOpen = strip.open; });
  const head = el("summary", "deadlines-head");
  head.append(el("strong", "", soon.length ? "Due this week" : "Next deadlines"));
  const summary = [plural(shown.length, "task")];
  if (late) summary.push(`${late} overdue`);
  if (open.length > shown.length) summary.push(`${open.length - shown.length} later`);
  head.append(el("span", late ? "is-late" : "", summary.join(" · ")));
  strip.append(head);
  const rail = el("ol", "deadline-rail");
  for (const task of shown) {
    const days = dayDiff(now, task.due_date);
    const parts = taskParts(task);
    const card = el("li", `deadline${days < 0 ? " is-late" : days <= 1 ? " is-soon" : ""}`);
    const label = el("label", "deadline-main");
    const copy = el("span", "deadline-copy");
    copy.append(el("span", "deadline-group", parts.group), el("span", "deadline-text", parts.text));
    label.append(taskCheckbox(trip, task), copy);
    card.append(label, el("span", "deadline-due", `${weekDate(task.due_date)} · ${dueLabel(trip, task.due_date)}`));
    if (task.notes) card.title = task.notes;
    rail.append(card);
  }
  strip.append(rail);
  return strip;
}

function taskCheckbox(trip, task) {
  const input = el("input", "check");
  input.type = "checkbox";
  input.checked = taskDone(trip, task);
  input.setAttribute("aria-label", `Mark “${task.title}” ${input.checked ? "not done" : "done"}`);
  input.addEventListener("change", () => {
    storageSet(`travel-planner:task:${trip.id}:${task.id}`, String(input.checked));
    refresh(["top", "checklist"]);
  });
  return input;
}


/* ---------- Route: map, flow diagram, calendar ---------- */

function coordsFor(stop) {
  // Positions come only from the trip file; a stop without them is left off the map.
  return Number.isFinite(stop?.latitude) && Number.isFinite(stop?.longitude) ? [stop.latitude, stop.longitude] : null;
}

function travelPath(model) {
  const points = [];
  for (const base of model.bases) {
    points.push(base);
    // Places visited on the same day are chained into one outing.
    model.tripsFrom(base).forEach((trip, index, list) => {
      points.push(trip);
      if (list[index + 1]?.arrival_date !== trip.arrival_date) points.push(base);
    });
  }
  return points.filter((stop) => coordsFor(stop));
}

function stopMapTeardown() {
  if (!mapHandle) return;
  cancelAnimationFrame(mapHandle.frame);
  for (const timer of mapHandle.timers) clearTimeout(timer);
  mapHandle.map.remove();
  mapHandle = null;
}

// A gentle curve between two [lat, lng] points; flights bow to the north.
function arcPoints(a, b, bend, north) {
  let offLat = (b[1] - a[1]) * bend;
  let offLng = -(b[0] - a[0]) * bend;
  if (north && offLat < 0) { offLat = -offLat; offLng = -offLng; }
  const control = [(a[0] + b[0]) / 2 + offLat, (a[1] + b[1]) / 2 + offLng];
  const points = [];
  for (let step = 0; step <= 40; step += 1) {
    const t = step / 40;
    const u = 1 - t;
    points.push([u * u * a[0] + 2 * u * t * control[0] + t * t * b[0], u * u * a[1] + 2 * u * t * control[1] + t * t * b[1]]);
  }
  return points;
}

function legKind(leg) {
  const text = (leg?.mode || "").toLowerCase();
  if (/flight|plane|fly/.test(text)) return "flight";
  if (/train|rail|metro|tram/.test(text)) return "train";
  if (/bus|coach/.test(text)) return "bus";
  return "walk";
}

const VEHICLE = { flight: "✈️", train: "🚄", bus: "🚌", walk: "🚶" };

function renderMap(model) {
  const path = travelPath(model);
  if (path.length < 2) return null;
  const trip = model.trip;
  const wrap = el("section", "block block-map map-card");
  wrap.id = "sec-map";
  const stage = el("div", "map-stage");
  const canvas = el("div", "map-canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `Map of the route: ${model.bases.map((stop) => stop.name).join(", ")}`);
  const sky = el("div", "map-sky");
  sky.setAttribute("aria-hidden", "true");
  for (const index of [1, 2, 3]) sky.append(el("span", `cloud cloud-${index}`, "☁️"));
  stage.append(canvas, sky);
  const mapBody = el("div", "map-body");
  const dayCard = el("aside", "map-day");
  dayCard.setAttribute("aria-live", "off");
  mapBody.append(stage, dayCard);
  const dots = el("div", "map-dots");
  const bar = el("div", "map-bar");
  const caption = el("div", "map-caption");
  const controls = el("div", "map-controls");
  const button = (text, label) => {
    const node = el("button", "btn", text);
    node.type = "button";
    node.setAttribute("aria-label", label);
    return node;
  };
  const toggle = button("Pause", "Pause or play the journey");
  const replay = button("Replay", "Replay the journey from the start");
  const speedButton = button("1×", "Change the animation speed");
  const followButton = button("Follow", "Zoom the map to follow each leg");
  followButton.setAttribute("aria-pressed", "true");
  followButton.classList.add("is-on");
  controls.append(toggle, replay, speedButton, followButton);
  bar.append(caption, controls);
  wrap.append(mapBody, dots, bar);

  if (!window.L) {
    stage.classList.add("map-missing");
    stage.replaceChildren(el("p", "", "The map needs an internet connection. The route strip above shows the same journey."));
    dayCard.remove();
    dots.remove();
    bar.remove();
    return wrap;
  }

  // Leaflet measures its container, so build the map once the card is on the page.
  requestAnimationFrame(() => {
    if (!canvas.isConnected) return;
    const L = window.L;
    const map = L.map(canvas, { scrollWheelZoom: false, zoomSnap: 0.25 });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 12,
      attribution: "© <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener noreferrer\">OpenStreetMap</a> contributors",
    }).addTo(map);
    const all = L.latLngBounds(path.map((stop) => coordsFor(stop)));
    const fitAll = (animate) => (animate ? map.flyToBounds(all.pad(0.22), { duration: 0.9 }) : map.fitBounds(all.pad(0.22)));
    // Day-trip names crowd the whole-route view, so they show only when zoomed in.
    const farView = () => canvas.classList.toggle("is-far", map.getZoom() < 7);
    map.on("zoomend", farView);
    fitAll(false);
    farView();

    const days = trip.day_plans || [];
    const dayNumber = (date) => {
      const index = days.findIndex((day) => day.date === date);
      return index < 0 ? "" : `Day ${index + 1}`;
    };
    const first = model.bases[0];
    const last = model.bases.at(-1);
    const farEast = all.getEast() + (all.getEast() - all.getWest()) * 0.45;
    const segments = [];
    const addSegment = (segment) => {
      segment.date = model.items.get(segment.leg?.id)?.day.date || segment.date;
      const hints = segment.leg ? "" : [...(days.find((day) => day.date === segment.date)?.items || []).map((item) => item.title),
        ...(trip.activities || []).filter((activity) => activity.date === segment.date).map((activity) => activity.name)].join(" ");
      segment.kind = legKind(segment.leg || { mode: hints.replace(/flight|fly|plane/gi, "") });
      const flying = segment.kind === "flight";
      segment.points = arcPoints(segment.a, segment.b, flying ? 0.2 : 0.1, flying);
      segments.push(segment);
    };
    if (model.legIn) addSegment({ a: [coordsFor(first)[0] - 2.5, farEast], b: coordsFor(first), leg: model.legIn, date: first.arrival_date,
      title: `${cleanName(model.legIn.origin)} → ${first.name}`, to: first, far: true });
    for (let index = 0; index < path.length - 1; index += 1) {
      const from = path[index];
      const to = path[index + 1];
      const date = model.dayTrips.includes(to) ? to.arrival_date : (model.dayTrips.includes(from) ? from.arrival_date : to.arrival_date);
      addSegment({ a: coordsFor(from), b: coordsFor(to), leg: model.legBetween(from, to), date, title: `${from.name} → ${to.name}`, to });
    }
    if (model.legOut) addSegment({ a: coordsFor(last), b: [coordsFor(last)[0] - 3.5, farEast], leg: model.legOut, date: last.departure_date,
      title: `${last.name} → ${cleanName(model.legOut.destination)}`, to: null, far: true });

    const tipOptions = { direction: "top", className: "map-tip", opacity: 1, sticky: true };
    for (const segment of segments) {
      L.polyline(segment.points, { color: segment.far ? "#5f6b66" : "#33413b", weight: segment.far ? 2 : 3, dashArray: segment.far ? "2 8" : "6 7",
        opacity: 0.55, className: "map-route", interactive: false }).addTo(map);
      L.polyline(segment.points, { color: "#000", weight: 18, opacity: 0 }).addTo(map)
        .bindTooltip(tipContent(segment.leg ? legInfo(model, segment.leg) : { kicker: "Route", title: segment.title, rows: [["When", shortDate(segment.date)]] }), tipOptions);
    }
    const travelled = L.polyline([], { color: "#235d47", weight: 4, opacity: 0.95, className: "map-done", interactive: false }).addTo(map);

    const pins = new Map();
    for (const stop of path) {
      if (pins.has(stop.id)) continue;
      const isBase = model.bases.includes(stop);
      const pin = el("div", `map-pin${isBase ? "" : " is-trip"}`, isBase ? String(model.bases.indexOf(stop) + 1) : "");
      pin.style.setProperty("--pin", isBase ? model.color.get(stop.id) : "#ffffff");
      pins.set(stop.id, pin);
      L.marker(coordsFor(stop), { icon: L.divIcon({ className: "", html: pin, iconSize: [isBase ? 30 : 16, isBase ? 30 : 16] }), keyboard: true, title: stop.name })
        .addTo(map)
        .on("click", () => pickDate(trip, stop.arrival_date))
        .bindTooltip(tipContent(stopInfo(model, stop)), { ...tipOptions, sticky: false, offset: [0, -12] });
      const label = el("span", "", stop.name);
      L.marker(coordsFor(stop), { interactive: false, keyboard: false,
        icon: L.divIcon({ className: `map-label${isBase ? "" : " is-trip"}`, html: label, iconSize: [0, 0] }) }).addTo(map);
    }

    const vehicle = el("span", "map-vehicle", "🧳");
    const body = el("div", "map-traveller");
    body.append(vehicle);
    const traveller = L.marker(segments[0].points[0], { interactive: false, keyboard: false, zIndexOffset: 900,
      icon: L.divIcon({ className: "", html: body, iconSize: [40, 40] }) }).addTo(map);

    // The timeline: to-dos before leaving, then every day (its journeys first, then a pause on the day itself).
    const steps = [];
    const groups = [];
    const firstDate = days[0]?.date || "";
    const tasks = trip.tasks || [];
    const prepTasks = tasks.filter((task) => !task.due_date || task.due_date < firstDate);
    const prepMonths = [...new Set(prepTasks.map((task) => (task.due_date || "").slice(0, 7)))].sort();
    if (prepMonths.length) {
      const group = { first: 0, last: 0, label: "📝", info: { kicker: "Before you go", title: plural(prepTasks.length, "task"), note: "Click to play from here" } };
      for (const month of prepMonths) {
        steps.push({ prep: true, key: `prep-${month}`, label: month ? dateLabel(`${month}-01`, { month: "long" }) : "Any time",
          tasks: prepTasks.filter((task) => (task.due_date || "").slice(0, 7) === month), before: 0, at: segments[0].points[0] });
      }
      group.last = steps.length - 1;
      groups.push(group);
    }
    let used = 0;
    days.forEach((day, dayIndex) => {
      const group = { first: steps.length, day };
      const lastDay = dayIndex === days.length - 1;
      const start = used;
      while (used < segments.length && (segments[used].date <= day.date || lastDay)) {
        steps.push({ day, key: day.date, segment: segments[used], before: used });
        used += 1;
      }
      const lastSegment = segments[used - 1];
      const inConference = trip.conference && trip.conference.start_date <= day.date && day.date <= trip.conference.end_date;
      steps.push({ day, key: day.date, before: used, quiet: used === start, at: lastSegment ? lastSegment.points.at(-1) : segments[0].points[0],
        icon: lastSegment && !lastSegment.to ? "🏠" : (inConference ? "🎤" : "📸") });
      group.last = steps.length - 1;
      group.label = used > start ? VEHICLE[segments[start].kind] : String(Number(day.date.slice(8)));
      group.info = { kicker: `Day ${dayIndex + 1} · ${weekDate(day.date)}`, title: day.title, rows: [["City", day.city]], note: "Click to play from here" };
      groups.push(group);
    });
    const dotNodes = groups.map((group) => {
      const dot = el("button", "map-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Play from ${group.day ? weekDate(group.day.date) : "the to-do list"}`);
      dot.append(el("span", "", group.label));
      attachTip(dot, group.info);
      dot.addEventListener("click", () => { stopAt = null; playing = true; toggle.textContent = "Pause"; run(group.first); });
      dots.append(dot);
      return dot;
    });

    let cardKey = "";
    const cardRow = (lead, text, flag, done) => {
      const row = el("li", done ? "is-done" : "");
      row.append(el("span", "map-day-lead", lead), el("span", "map-day-text", text));
      if (flag) row.append(el("span", "map-day-flag", flag));
      return row;
    };
    const showCard = (step) => {
      if (step.key === cardKey) return;
      cardKey = step.key;
      const nodes = [];
      const more = (count, where) => { if (count > 0) nodes.push(el("p", "map-day-more", `+${count} more in ${where}`)); };
      const jump = (text, action) => {
        const node = el("button", "btn map-day-open", text);
        node.type = "button";
        node.addEventListener("click", action);
        nodes.push(node);
      };
      if (step.prep) {
        const open = step.tasks.filter((task) => !taskDone(trip, task));
        nodes.push(el("p", "map-day-kicker", "Before you go"), el("h3", "", step.label),
          el("p", "map-day-sub", `${open.length} of ${plural(step.tasks.length, "task")} still to do`));
        const list = el("ul", "map-day-list");
        for (const task of step.tasks.slice(0, 7)) {
          const done = taskDone(trip, task);
          list.append(cardRow(task.due_date ? shortDate(task.due_date) : "", taskParts(task).text, done ? "✓" : "☐", done));
        }
        nodes.push(list);
        more(step.tasks.length - 7, "the checklist");
        jump("Open checklist", () => document.getElementById("sec-checklist")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
      } else {
        const day = step.day;
        const items = day.items || [];
        const dayIndex = days.indexOf(day);
        nodes.push(el("p", "map-day-kicker", `Day ${dayIndex + 1} of ${days.length} · ${weekDate(day.date)}`), el("h3", "", day.title));
        if (day.city) nodes.push(el("p", "map-day-sub", `📍 ${day.city}`));
        if (day.summary) nodes.push(el("p", "map-day-summary", day.summary));
        if (items.length) {
          nodes.push(el("p", "map-day-head", "Plan"));
          const list = el("ul", "map-day-list");
          for (const item of items.slice(0, 5)) {
            const done = stepDone(trip, item);
            const toBook = item.booking_required === true && !["booked", "completed"].includes(item.status);
            list.append(cardRow(item.start_time || "Any", item.title, done ? "✓" : (toBook ? "⚑" : ""), done));
          }
          nodes.push(list);
          more(items.length - 5, "the day plan");
        }
        const due = tasks.filter((task) => task.due_date === day.date);
        const toBook = items.filter((item) => item.booking_required === true && !["booked", "completed"].includes(item.status) && !stepDone(trip, item));
        if (due.length || toBook.length) {
          nodes.push(el("p", "map-day-head", "To do"));
          const list = el("ul", "map-day-list");
          for (const task of due) list.append(cardRow("☐", taskParts(task).text, "", taskDone(trip, task)));
          if (toBook.length) list.append(cardRow("⚑", `Book ahead: ${toBook.map((item) => item.title).join("; ")}`));
          nodes.push(list);
        }
        jump("Open this day", () => pickDate(trip, day.date));
      }
      dayCard.replaceChildren(...nodes);
      dayCard.scrollTop = 0;
      dayCard.classList.remove("is-in");
      void dayCard.offsetWidth;
      dayCard.classList.add("is-in");
    };

    const handle = { map, frame: 0, timers: new Set() };
    mapHandle = handle;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let playing = !reduced;
    let speed = 1;
    let follow = true;
    let current = 0;
    let token = 0;
    let effects = [];
    const alive = (stamp) => mapHandle === handle && stamp === token;
    const later = (task, delay, stamp) => {
      const id = setTimeout(() => { handle.timers.delete(id); if (alive(stamp)) task(); }, delay / speed);
      handle.timers.add(id);
    };
    const halt = () => {
      token += 1;
      cancelAnimationFrame(handle.frame);
      for (const id of handle.timers) clearTimeout(id);
      handle.timers.clear();
    };
    const clearEffects = () => { for (const layer of effects) map.removeLayer(layer); effects = []; };
    const effect = (latlng, node, life) => {
      const layer = L.marker(latlng, { interactive: false, keyboard: false, zIndexOffset: 1000, icon: L.divIcon({ className: "map-effect", html: node, iconSize: [0, 0] }) }).addTo(map);
      effects.push(layer);
      if (life) setTimeout(() => { if (mapHandle === handle) map.removeLayer(layer); }, life);
    };
    const liveDay = (date) => {
      for (const cell of document.querySelectorAll(".cal-cell")) cell.classList.toggle("is-live", Boolean(date) && cell.dataset.date === date);
    };
    const say = (strong, light) => {
      caption.replaceChildren(el("strong", "", strong));
      if (light) caption.append(el("span", "", light));
    };
    const paint = (done) => {
      travelled.setLatLngs(segments.slice(0, done).map((segment) => segment.points));
      for (const [id, pin] of pins) {
        const visited = segments.slice(0, done).some((segment) => segment.to?.id === id);
        pin.classList.toggle("is-visited", visited);
        pin.classList.toggle("is-todo", !visited);
      }
    };
    const mark = (stepIndex) => groups.forEach((group, index) => {
      dotNodes[index].classList.toggle("is-done", group.last < stepIndex);
      dotNodes[index].classList.toggle("is-now", group.first <= stepIndex && stepIndex <= group.last);
    });
    const finish = () => {
      paint(segments.length);
      mark(steps.length);
      liveDay(null);
      playing = false;
      toggle.textContent = "Play";
      vehicle.textContent = "🏠";
      vehicle.style.transform = "none";
      say("Trip complete 🎉", "Press Play or pick a leg to watch again.");
      if (follow) fitAll(true);
    };
    const arrive = (segment, index, stamp) => {
      paint(index + 1);
      vehicle.style.transform = "none";
      const stop = segment.to;
      if (!stop) { later(() => run(current + 1), 500, stamp); return; }
      const isBase = model.bases.includes(stop);
      const firstVisit = !segments.slice(0, index).some((earlier) => earlier.to === stop);
      const nights = isBase ? dayDiff(stop.arrival_date, stop.departure_date) : 0;
      const stay = isBase ? model.stayFor(stop) : null;
      const pin = pins.get(stop.id);
      pin.classList.remove("is-pop");
      void pin.offsetWidth;
      pin.classList.add("is-pop");
      vehicle.textContent = isBase ? "🛏️" : "🎒";

      const sparkle = el("div", "map-sparkle");
      for (let ray = 0; ray < 6; ray += 1) {
        const star = el("span", "", ray % 2 ? "✨" : "⭐");
        star.style.setProperty("--angle", `${ray * 60}deg`);
        sparkle.append(star);
      }
      effect(coordsFor(stop), sparkle, 1200);
      effect(coordsFor(stop), el("div", "map-ripple"), 1300);

      const bubble = el("div", "map-bubble");
      bubble.append(el("strong", "", firstVisit || !isBase ? stop.name : `Back in ${stop.name}`));
      if (isBase && firstVisit) {
        const moons = el("div", "map-moons");
        if (nights <= 7) {
          for (let night = 0; night < nights; night += 1) {
            const moon = el("span", "", "🌙");
            moon.style.animationDelay = `${night * 130}ms`;
            moons.append(moon);
          }
        } else moons.append(`🌙 × ${nights}`);
        bubble.append(moons, el("span", "", plural(nights, "night")));
        const conference = trip.conference;
        if (conference?.city && norm(conference.city) === norm(stop.name)) bubble.append(el("span", "map-bubble-tag", `🎤 ${conference.name.split(/\s+[+—–-]\s+/)[0]}`));
      } else bubble.append(el("span", "", isBase ? "Back for the night" : "Day trip"));
      effect(coordsFor(stop), bubble, 0);

      say(isBase && firstVisit ? `🛏 ${stop.name} · ${plural(nights, "night")}` : `${isBase ? "Back in" : "🎒 Day trip to"} ${stop.name}`,
        isBase && stay ? [cleanName(stay.name), money(stay.estimated_cost)].filter(Boolean).join(" · ") : stop.purpose);
      later(() => run(current + 1), isBase && firstVisit ? 1500 + Math.min(nights, 7) * 130 : 1100, stamp);
    };
    const move = (segment, index, stamp) => {
      const duration = (segment.far ? 3000 : 2400) / speed;
      let startedAt = 0;
      let lastPuff = 0;
      const frame = (now) => {
        if (!alive(stamp)) return;
        if (!startedAt) startedAt = now;
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = progress < 0.5 ? 2 * progress * progress : 1 - ((-2 * progress + 2) ** 2) / 2;
        const along = eased * (segment.points.length - 1);
        const at = Math.min(segment.points.length - 2, Math.floor(along));
        const from = segment.points[at];
        const to = segment.points[at + 1];
        const here = [from[0] + (to[0] - from[0]) * (along - at), from[1] + (to[1] - from[1]) * (along - at)];
        traveller.setLatLng(here);
        travelled.setLatLngs([...segments.slice(0, index).map((earlier) => earlier.points), [...segment.points.slice(0, at + 1), here]]);
        const start = map.latLngToLayerPoint(from);
        const end = map.latLngToLayerPoint(to);
        vehicle.style.transform = segment.kind === "flight"
          ? `rotate(${Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI + 45}deg)`
          : (end.x > start.x ? "scaleX(-1)" : "none");
        if (now - lastPuff > 200 && progress < 0.97) {
          lastPuff = now;
          const puff = L.circleMarker(here, { radius: segment.kind === "flight" ? 4 : 3, stroke: false, fillColor: segment.kind === "flight" ? "#ffffff" : "#235d47",
            fillOpacity: 0.85, className: "map-puff", interactive: false }).addTo(map);
          effects.push(puff);
          setTimeout(() => { if (mapHandle === handle) map.removeLayer(puff); }, 900);
        }
        if (progress < 1) { handle.frame = requestAnimationFrame(frame); return; }
        arrive(segment, index, stamp);
      };
      handle.frame = requestAnimationFrame(frame);
    };
    let camera = "";
    let stopAt = null;
    handle.playDay = (date) => {
      const group = groups.find((entry) => entry.day?.date === date);
      if (!group || (playing && steps[current]?.day?.date === date)) return;
      stopAt = group.last;
      playing = true;
      toggle.textContent = "Pause";
      run(group.first);
    };
    function run(index) {
      halt();
      clearEffects();
      current = index;
      const stamp = token;
      if (index >= steps.length) { stopAt = null; finish(); return; }
      if (stopAt !== null && index > stopAt) {
        // A day picked in the day-by-day box plays once, then waits.
        stopAt = null;
        playing = false;
        toggle.textContent = "Play";
        return;
      }
      const step = steps[index];
      const segment = step.segment;
      paint(step.before);
      mark(index);
      showCard(step);
      liveDay(step.day?.date || null);
      vehicle.style.transform = "none";
      body.classList.toggle("is-flying", segment?.kind === "flight");
      if (segment) {
        traveller.setLatLng(segment.points[0]);
        vehicle.textContent = VEHICLE[segment.kind];
        say([dayNumber(segment.date), shortDate(segment.date), segment.title].filter(Boolean).join(" · "),
          segment.leg ? [cleanName(segment.leg.mode), model.legCost(segment.leg)].filter(Boolean).join(" · ") : "On the way");
        if (!playing) return;
        camera = "";
        if (follow) map.flyToBounds(segment.far ? all.pad(0.22) : L.latLngBounds(segment.points).pad(0.7), { duration: 0.8, maxZoom: 8.5 });
        later(() => move(segment, step.before, stamp), follow ? 950 : 300, stamp);
        return;
      }
      traveller.setLatLng(step.at);
      if (step.prep) {
        vehicle.textContent = "📝";
        say(`📝 Before you go · ${step.label}`, `${plural(step.tasks.filter((task) => !taskDone(trip, task)).length, "task")} to do`);
      } else {
        vehicle.textContent = step.icon;
        say([dayNumber(step.day.date), shortDate(step.day.date), step.day.city].filter(Boolean).join(" · "), step.day.title);
      }
      if (!playing) return;
      const view = step.prep || step.icon === "🏠" ? "all" : (step.quiet ? step.at.join() : camera);
      if (follow && view !== camera) {
        camera = view;
        if (view === "all") fitAll(true); else map.flyTo(step.at, 7.5, { duration: 0.8 });
      }
      later(() => run(index + 1), step.prep ? 3800 : 2800, stamp);
    }

    toggle.addEventListener("click", () => {
      stopAt = null;
      if (current >= steps.length) { playing = true; toggle.textContent = "Pause"; run(0); return; }
      playing = !playing;
      toggle.textContent = playing ? "Pause" : "Play";
      if (playing) run(current); else halt();
    });
    replay.addEventListener("click", () => { stopAt = null; playing = true; toggle.textContent = "Pause"; run(0); });
    speedButton.addEventListener("click", () => {
      speed = speed === 1 ? 2 : (speed === 2 ? 0.5 : 1);
      speedButton.textContent = `${speed}×`;
    });
    followButton.addEventListener("click", () => {
      follow = !follow;
      followButton.classList.toggle("is-on", follow);
      followButton.setAttribute("aria-pressed", String(follow));
      if (!follow) fitAll(true);
    });

    paint(0);
    if (playing) later(() => run(0), 800, token);
    else {
      toggle.textContent = "Play";
      run(0);
    }
  });
  return wrap;
}

function renderFlow(model) {
  if (!model.bases.length) return null;
  const flow = el("section", "block block-flow flow");
  flow.id = "sec-flow";
  flow.setAttribute("aria-label", "Route, city by city");
  const endNode = (leg, text, label) => {
    const node = el("div", "flow-node flow-end");
    node.tabIndex = 0;
    node.append(el("div", "flow-name", cleanName(text)), el("div", "flow-meta", label));
    return attachTip(node, legInfo(model, leg));
  };
  const link = (leg, date) => {
    const node = el("div", "flow-link");
    node.append(el("span", "flow-icon", leg ? modeIcon(leg.mode) : "→"));
    const found = leg ? model.items.get(leg.id) : null;
    const when = found ? shortDate(found.day.date) : (leg?.departure ? shortDate(leg.departure.slice(0, 10)) : (date ? shortDate(date) : ""));
    if (when) node.append(el("span", "flow-when", when));
    node.tabIndex = 0;
    return leg ? attachTip(node, legInfo(model, leg)) : node;
  };
  if (model.legIn) flow.append(endNode(model.legIn, model.legIn.origin, "Start"), link(model.legIn));
  model.bases.forEach((stop, index) => {
    const node = el("button", "flow-node");
    node.type = "button";
    node.style.setProperty("--city", model.color.get(stop.id));
    const nights = dayDiff(stop.arrival_date, stop.departure_date);
    const name = el("div", "flow-name");
    name.append(el("span", "flow-dot", String(index + 1)), stop.name);
    node.append(name, el("div", "flow-meta", `${rangeLabel(stop.arrival_date, stop.departure_date)} · ${plural(nights, "night")}`));
    const trips = model.tripsFrom(stop);
    if (trips.length) node.append(el("div", "flow-trip", `↳ ${trips.map((trip) => trip.name).join(", ")}`));
    node.addEventListener("click", () => pickDate(model.trip, stop.arrival_date));
    flow.append(attachTip(node, stopInfo(model, stop)));
    const next = model.bases[index + 1];
    if (next) flow.append(link(model.legBetween(stop, next), next.arrival_date));
  });
  if (model.legOut) flow.append(link(model.legOut), endNode(model.legOut, model.legOut.destination, "Home"));
  return flow;
}

function renderCalendar(trip, model, selected) {
  const days = trip.day_plans || [];
  const grid = el("div", "cal");
  const conf = trip.conference;
  const now = today(trip);
  days.forEach((day, index) => {
    const base = model.baseFor(day.date);
    const cell = el("button", "cal-cell");
    cell.type = "button";
    cell.style.setProperty("--city", base ? model.color.get(base.id) : NEUTRAL_COLOR);
    if (day.date === now) cell.classList.add("is-today");
    if (day === selected) { cell.classList.add("is-selected"); cell.setAttribute("aria-current", "date"); }
    const isConf = conf?.start_date && day.date >= conf.start_date && day.date <= (conf.end_date || conf.start_date);
    const date = new Date(`${day.date}T12:00:00`);
    cell.append(el("span", "cal-week", new Intl.DateTimeFormat(undefined, { weekday: "narrow" }).format(date)));
    cell.append(el("span", "cal-num", String(date.getDate())));
    cell.append(el("span", "cal-mark", isConf ? "◆" : ""));
    cell.dataset.date = day.date;
    cell.setAttribute("aria-label", `${weekDate(day.date)}: ${day.title}`);
    cell.addEventListener("click", () => selectDay(trip, day));
    grid.append(attachTip(cell, dayInfo(model, day, index)));
  });
  return grid;
}


/* ---------- Day by day ---------- */

// Notes are free text. Each sentence is sorted into a kind by its wording, so the
// things that can cost a boarding, a fee or a wasted trip stand out from plain tips.
const CALLOUT_KINDS = {
  warn: { icon: "⚠️", label: "Watch out" },
  check: { icon: "❓", label: "Not confirmed" },
  money: { icon: "💶", label: "Money" },
  tip: { icon: "💡", label: "Tip" },
};
const CALLOUT_RULES = [
  ["check", /not (yet )?(confirmed|checked|published|stated|verified)|unconfirmed|recheck|reread|placeholder|sources? disagree|reports disagree|may differ|may have changed|is not known|not known|check (the|it|on|with|which|before|again|how)|confirm (the|it|before|with)/i],
  ["warn", /refused|pickpocket|scam|never |do not |don't |avoid|not valid|is closed|are closed|closes? (early|on|at|in the)|closed (on|sunday|monday)|shut|must |cancel|slippery|skip |cannot |can't |no transfer|sell out|sells out|selling out|fills? up|barred|fenced|be (there|at the) .*(early|by \d)|arrive .*early|leave earlier|last (bus|train|one)|at least \d+ minutes|non-refundable|charged at the gate|costs? EUR \d+ .*(airport|gate)|overpriced|tourist trap|clash/i],
  ["money", /EUR|€|INR|₹|\bfree\b|cheap|fare|price|cost|ticket|budget|cash/i],
];
// A note line can name its own kind with a leading tag ("Warning: …", "Unconfirmed: …",
// "Money: …", "Tip: …"). The tag wins and is not shown; untagged lines are sorted by wording.
const CALLOUT_TAGS = [["warn", /^(warning|watch out|caution|important)\s*:\s*/i], ["check", /^(unconfirmed|not confirmed|recheck|to check)\s*:\s*/i],
  ["money", /^(money|cost|budget)\s*:\s*/i], ["tip", /^(tip|note|good to know)\s*:\s*/i]];
const calloutTag = (text) => CALLOUT_TAGS.find(([, rule]) => rule.test(text));
const stripTag = (text) => {
  const tag = calloutTag(text);
  if (!tag) return text;
  const rest = text.replace(tag[1], "");
  return rest.charAt(0).toUpperCase() + rest.slice(1);
};
const calloutKind = (text) => (calloutTag(text) || CALLOUT_RULES.find(([, rule]) => rule.test(text)) || ["tip"])[0];
const CONTINUES = /^(It|Its|This|That|These|Those|They|Then|If so|Otherwise|Both|Either|The same|He|She)\b/;

function splitSentences(text) {
  const parts = String(text).replace(/\s+/g, " ").trim()
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý"“(\d])/);
  const out = [];
  for (const part of parts) {
    // Rejoin pieces cut after an abbreviation or a bare number ("approx.", "No.", "3.").
    if (out.length && /(\b(approx|e\.g|i\.e|etc|vs|No|St|Av|Sta|Sto)\.|\b\d+\.)$/.test(out.at(-1))) out[out.length - 1] += ` ${part}`;
    else out.push(part);
  }
  // A semicolon usually joins two separate facts, so each half gets its own line.
  return out.flatMap((part) => part.split(/;\s+/).map((piece, index, all) => {
    const text = index ? piece.charAt(0).toUpperCase() + piece.slice(1) : piece;
    return index < all.length - 1 && !/[.!?]$/.test(text) ? `${text}.` : text;
  })).filter(Boolean);
}

const clip = (text, max = 130) => (text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`);

function noteCallouts(text) {
  const groups = [];
  for (const sentence of splitSentences(text)) {
    const last = groups.at(-1);
    const kind = last && CONTINUES.test(sentence) && calloutKind(sentence) === "tip" ? last.kind : calloutKind(sentence);
    if (last && last.kind === kind) last.lines.push(stripTag(sentence));
    else groups.push({ kind, lines: [stripTag(sentence)] });
  }
  return groups;
}

function renderCallouts(text) {
  const box = el("div", "callouts");
  for (const group of noteCallouts(text)) {
    const meta = CALLOUT_KINDS[group.kind];
    const node = el("div", `callout callout-${group.kind}`);
    const icon = el("span", "callout-icon", meta.icon);
    icon.setAttribute("aria-hidden", "true");
    const body = el("div", "callout-body");
    body.append(el("span", "callout-label", meta.label));
    if (group.lines.length === 1) body.append(el("p", "", group.lines[0]));
    else {
      const list = el("ul", "");
      for (const line of group.lines) list.append(el("li", "", line));
      body.append(list);
    }
    node.append(icon, body);
    box.append(node);
  }
  return box;
}

function jumpToStep(id) {
  const row = document.getElementById(`step-${id}`);
  if (!row) return;
  row.scrollIntoView({ behavior: "smooth", block: "center" });
  row.classList.remove("is-flash");
  requestAnimationFrame(() => row.classList.add("is-flash"));
}

// Which step is happening now, when the selected day is today in the trip's timezone.
function currentStepId(trip, day) {
  const zone = trip.trip_window?.timezone;
  if (day.date !== today(trip)) return null;
  let clock;
  try {
    clock = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  } catch { return null; }
  const timed = (day.items || []).filter((item) => item.start_time);
  const running = timed.find((item) => item.start_time <= clock && clock < (item.end_time || "24:00"));
  return (running || timed.find((item) => item.start_time > clock))?.id || null;
}

function renderDontMiss(trip, day) {
  const items = day.items || [];
  const rows = [];
  const add = (kind, icon, text, id) => rows.push({ kind, icon, text, id });
  for (const item of items) {
    if (item.booking_required && !["booked", "completed"].includes(item.status)) add("book", "⚑", `Book ahead: ${item.title}`, item.id);
  }
  for (const task of trip.tasks || []) {
    if (task.due_date === day.date && !taskDone(trip, task)) add("book", "📋", `Due today: ${taskParts(task).text}`, null);
  }
  let recheck = 0;
  const warnings = [];
  for (const item of items) {
    if (!known(item.details)) continue;
    for (const group of noteCallouts(item.details)) {
      if (group.kind === "check") recheck += group.lines.length;
      if (group.kind === "warn") for (const line of group.lines) warnings.push({ line, item });
    }
  }
  const LIMIT = 5;
  for (const { line, item } of warnings.slice(0, LIMIT)) add("warn", "⚠️", clip(line), item.id);
  if (!rows.length && !recheck) return null;
  const box = el("aside", "dontmiss");
  box.setAttribute("aria-label", "Do not miss today");
  const head = el("div", "dontmiss-head");
  head.append(el("strong", "", "Don’t miss today"));
  const counts = [];
  if (warnings.length) counts.push(plural(warnings.length, "warning"));
  if (recheck) counts.push(`${recheck} to recheck`);
  if (counts.length) head.append(el("span", "", counts.join(" · ")));
  box.append(head);
  const list = el("ul", "dontmiss-list");
  for (const row of rows) {
    const line = el("li", `dontmiss-row dontmiss-${row.kind}`);
    const icon = el("span", "dontmiss-icon", row.icon);
    icon.setAttribute("aria-hidden", "true");
    if (row.id) {
      const button = el("button", "dontmiss-link", row.text);
      button.type = "button";
      button.title = "Go to this step";
      button.addEventListener("click", () => jumpToStep(row.id));
      line.append(icon, button);
    } else line.append(icon, el("span", "", row.text));
    list.append(line);
  }
  if (warnings.length > LIMIT) list.append(el("li", "dontmiss-row dontmiss-more", `+ ${warnings.length - LIMIT} more warnings in the steps below`));
  if (list.childNodes.length) box.append(list);
  return box;
}

function renderStepRow(trip, day, item) {
  const row = el("li", `step${stepDone(trip, item) ? " is-done" : ""}`);
  row.id = `step-${item.id}`;
  const time = formatStepTime(item, day, trip.trip_window?.timezone);
  const when = el("div", "step-time", time || "Any time");
  if (item.id === currentStepId(trip, day)) {
    row.classList.add("is-now");
    when.append(el("span", "now-badge", "Now"));
  }
  row.append(when);
  const body = el("div", "step-body");
  const head = el("div", "step-head");
  head.append(el("h4", "step-title", item.title));
  const chips = el("div", "chips");
  const cost = money(item.estimated_cost);
  if (cost && cost !== "Free") chips.append(el("span", "chip", cost));
  const needsBooking = item.booking_required && !["booked", "completed"].includes(item.status);
  if (needsBooking) chips.append(el("span", "chip chip-warn", "⚑ Book ahead"));
  const status = item.status === "proposed" || needsBooking ? null : statusChip(item.status);
  if (status) chips.append(status);
  head.append(chips);
  body.append(head);
  if (known(item.place) || known(item.address)) body.append(el("p", "step-place", `📍 ${known(item.place) ? item.place : item.address}`));
  if (known(item.directions)) body.append(el("p", "step-text", item.directions));
  if (known(item.details)) body.append(renderCallouts(item.details));
  const extras = [["Address", item.address], ["Duration", item.duration], ["Buffer", item.buffer], ["If plans change", item.fallback], ["Accessibility", item.accessibility]]
    .filter(([, value]) => known(value));
  const maps = mapLink(item);
  if (extras.length || maps || item.sources?.length) {
    const more = el("details", "step-more");
    more.append(el("summary", "", "Map and sources"));
    const inner = el("div", "step-more-body");
    if (extras.length) {
      const list = el("dl", "facts");
      for (const [label, value] of extras) list.append(el("dt", "", label), el("dd", "", String(value)));
      inner.append(list);
    }
    const links = el("div", "link-row");
    if (maps) links.append(maps);
    for (const source of item.sources || []) appendSource(links, source);
    if (links.childNodes.length) inner.append(links);
    more.append(inner);
    body.append(more);
  }
  row.append(body);
  const check = el("input", "check");
  check.type = "checkbox";
  check.checked = stepDone(trip, item);
  check.title = "Tick when done";
  check.setAttribute("aria-label", `Mark “${item.title}” done`);
  check.addEventListener("change", () => {
    storageSet(`travel-planner:step:${trip.id}:${item.id}`, String(check.checked));
    row.classList.toggle("is-done", check.checked);
  });
  row.append(check);
  return row;
}


function renderDayPanel(trip, model) {
  const days = trip.day_plans || [];
  if (!days.length) return null;
  const day = days.find((item) => item.date === state.day) || chooseDay(trip, null);
  state.day = day.date;
  const index = days.indexOf(day);
  const section = el("section", "block block-day");
  section.id = "sec-day";
  const base = model.baseFor(day.date);
  section.style.setProperty("--city", base ? model.color.get(base.id) : NEUTRAL_COLOR);

  const head = el("header", "block-head day-nav");
  head.append(el("h2", "block-title", "Day by day"));
  const pager = el("div", "pager");
  const step = (label, text, target) => {
    const button = el("button", "btn btn-icon", text);
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.disabled = !target;
    if (target) button.addEventListener("click", () => selectDay(trip, target));
    return button;
  };
  pager.append(step("Previous day", "‹", days[index - 1]), el("span", "pager-text", `Day ${index + 1} of ${days.length}`), step("Next day", "›", days[index + 1]));
  head.append(pager);
  section.append(head, renderCalendar(trip, model, day));

  const body = el("div", "day-scroll");
  const top = el("div", "day-head");
  const date = new Date(`${day.date}T12:00:00`);
  const badge = el("div", "day-badge");
  badge.append(el("span", "", new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date)));
  badge.append(el("strong", "", String(date.getDate())));
  badge.append(el("span", "", new Intl.DateTimeFormat(undefined, { month: "short" }).format(date)));
  const copy = el("div", "day-copy");
  copy.append(el("div", "day-kicker", day.city), el("h3", "day-title", day.title));
  if (day.summary) copy.append(el("p", "day-summary", day.summary));
  const chips = el("div", "chips");
  if (base) {
    const stay = model.stayFor(base);
    if (stay) chips.append(el("span", "chip", `🛏 ${cleanName(stay.name)}`));
  }
  for (const cost of dayCosts(day)) chips.append(el("span", "chip", cost));
  const toBook = (day.items || []).filter((item) => item.booking_required && !["booked", "completed"].includes(item.status)).length;
  if (toBook) chips.append(el("span", "chip chip-warn", `⚑ ${toBook} to book`));
  copy.append(chips);
  top.append(badge, copy);
  body.append(top);
  const dontMiss = renderDontMiss(trip, day);
  if (dontMiss) body.append(dontMiss);
  if ((day.items || []).length) {
    const list = el("ol", "steps");
    for (const item of day.items) list.append(renderStepRow(trip, day, item));
    body.append(list);
  } else body.append(el("p", "empty", "No steps planned for this day yet."));
  if (day.sources?.length) {
    const links = el("div", "link-row day-sources");
    for (const source of day.sources) appendSource(links, source);
    body.append(links);
  }
  const timeControl = renderTimeDisplayControl(trip);
  if (timeControl) body.append(timeControl);
  section.append(body);
  return section;
}

/* ---------- Stays, transport, tickets ---------- */

function renderStays(trip, model) {
  if (!model.stays.length) return null;
  const list = el("ol", "legs");
  for (const stay of model.stays) {
    const nights = Math.max(0, dayDiff(stay.check_in, stay.check_out));
    const base = model.bases.find((stop) => norm(stop.name) === norm(stay.city));
    const cost = money(stay.estimated_cost);
    const perNight = stay.estimated_cost?.amount > 0 && nights
      ? money({ amount: Math.round(stay.estimated_cost.amount / nights), currency: stay.estimated_cost.currency }) : "";
    const row = el("li", "leg");
    row.style.setProperty("--city", base ? model.color.get(base.id) : NEUTRAL_COLOR);
    row.append(el("span", "leg-icon leg-city", "🛏"));
    const copy = el("div", "leg-copy");
    copy.append(el("h3", "leg-title", cleanName(stay.name)));
    copy.append(el("p", "info-line muted", `${stay.city} · ${rangeLabel(stay.check_in, stay.check_out)} · ${plural(nights, "night")}`));
    const links = el("div", "link-row");
    const maps = bookingMapLink({ location: [stay.address, cleanName(stay.name), stay.city].filter(Boolean).join(", ") });
    if (maps) links.append(maps);
    for (const source of stay.sources || []) appendSource(links, source);
    copy.append(links);
    const side = el("div", "leg-side");
    side.append(el("strong", "", cost || "—"));
    const chip = statusChip(stay.status);
    if (chip) side.append(chip);
    row.append(copy, side);
    list.append(attachTip(row, {
      kicker: `${stay.city} · ${plural(nights, "night")}`, title: cleanName(stay.name),
      rows: [["Check in", weekDate(stay.check_in)], ["Check out", weekDate(stay.check_out)], ["Cost", cost],
        ["Per night", perNight], ["Status", STATUS_TEXT[stay.status] || stay.status], ["Address", stay.address]],
    }));
  }
  return list;
}

function renderTransport(trip, model) {
  if (!model.legs.length) return null;
  const list = el("ol", "legs");
  const ordered = model.legs.map((leg, index) => ({ leg, key: model.legSort(leg, index) })).sort((left, right) => left.key.localeCompare(right.key));
  for (const { leg } of ordered) {
    const row = el("li", "leg");
    row.append(el("span", "leg-icon", modeIcon(leg.mode)));
    const copy = el("div", "leg-copy");
    copy.append(el("h3", "leg-title", `${leg.origin} → ${leg.destination}`));
    copy.append(el("p", "info-line muted", [leg.mode, leg.provider].filter(Boolean).join(" · ")));
    const when = model.legWhen(leg);
    if (when) copy.append(el("p", "info-line", when));
    const links = el("div", "link-row");
    const maps = bookingMapLink({ origin: leg.origin, destination: leg.destination });
    if (maps) links.append(maps);
    for (const source of leg.sources || []) appendSource(links, source);
    if (links.childNodes.length) copy.append(links);
    const side = el("div", "leg-side");
    const cost = model.legCost(leg);
    if (cost) side.append(el("strong", "", cost));
    const chip = statusChip(leg.status);
    if (chip) side.append(chip);
    row.append(copy, side);
    list.append(attachTip(row, legInfo(model, leg)));
  }
  return list;
}

function renderTickets(trip, model) {
  const legIds = new Set(model.legs.map((leg) => leg.id));
  const stayIds = new Set(model.stays.map((stay) => stay.id));
  const records = collectBookings(trip).filter((record) => !legIds.has(record.id) && !stayIds.has(record.id)
    && (record.kind === "Activity" || record.kind === "Itinerary item"));
  if (!records.length) return null;
  const table = el("div", "ticket-list");
  for (const record of records) {
    const row = el("div", "ticket");
    const when = formatBookingWhen(record, trip);
    row.append(el("div", "ticket-when", when || "Date open"));
    const copy = el("div", "ticket-copy");
    copy.append(el("strong", "", record.title));
    if (record.location) copy.append(el("span", "muted", record.location));
    const links = el("div", "link-row");
    for (const source of record.sources || []) appendSource(links, source);
    if (links.childNodes.length) copy.append(links);
    const side = el("div", "leg-side");
    if (record.cost) side.append(el("strong", "", record.cost));
    const chip = statusChip(record.status);
    if (chip) side.append(chip);
    row.append(copy, side);
    table.append(row);
  }
  return table;
}

/* ---------- Budget ---------- */

function renderBudget(trip) {
  const budget = budgetSummary(trip);
  if (!budget) return null;
  const section = el("div", "budget");
  const fmt = (amount) => money({ amount, currency: budget.currency });
  const head = el("div", "budget-head");
  const total = el("div", "budget-total");
  total.append(el("span", "tile-label", "Estimated total"), el("strong", "", fmt(budget.total)));
  head.append(total);
  if (budget.target) {
    const gap = budget.total - budget.target;
    const note = el("div", `budget-target${gap > 0 ? " is-over" : ""}`);
    note.append(el("span", "tile-label", "Your target"), el("strong", "", fmt(budget.target)));
    note.append(el("span", "", gap > 0 ? `▲ ${fmt(gap)} over target` : gap < 0 ? `▼ ${fmt(-gap)} under target` : "Exactly on target"));
    head.append(note);
  }
  section.append(head);
  const list = el("div", "bars");
  list.setAttribute("role", "table");
  list.setAttribute("aria-label", "Budget by category");
  const largest = Math.max(...budget.entries.map((entry) => Number(entry.amount)));
  for (const entry of [...budget.entries].sort((left, right) => right.amount - left.amount)) {
    const share = Math.round(entry.amount / budget.total * 100);
    const row = el("div", "bar-row");
    row.setAttribute("role", "row");
    row.tabIndex = 0;
    const label = el("div", "bar-label", entry.category);
    label.setAttribute("role", "cell");
    const track = el("div", "bar-track");
    const fill = el("div", "bar-fill");
    fill.style.width = `${Math.max(2, entry.amount / largest * 100)}%`;
    track.append(fill);
    const value = el("div", "bar-value");
    value.setAttribute("role", "cell");
    value.append(el("strong", "", fmt(entry.amount)), el("span", "", `${share}%`));
    row.append(label, track, value);
    list.append(attachTip(row, {
      kicker: "Budget line", title: entry.category,
      rows: [["Amount", fmt(entry.amount)], ["Share of total", `${share}%`], ["Type", entry.state === "estimate" ? "Estimate, not yet paid" : entry.state]],
    }));
  }
  section.append(list);
  return section;
}

/* ---------- Checklist ---------- */

function renderChecklist(trip) {
  const tasks = trip.tasks || [];
  if (!tasks.length) return null;
  const section = sectionFrame("checklist", "Checklist");
  const done = tasks.filter((task) => taskDone(trip, task)).length;
  const progress = el("div", "progress-row");
  const track = el("div", "progress-track");
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-label", "Checklist progress");
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", String(tasks.length));
  track.setAttribute("aria-valuenow", String(done));
  const fill = el("div", "progress-fill");
  fill.style.width = `${Math.round(done / tasks.length * 100)}%`;
  track.append(fill);
  progress.append(el("strong", "", `${done} of ${tasks.length} done`), track);
  section.append(progress);

  const groups = new Map();
  for (const task of tasks) {
    const name = taskParts(task).group;
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(task);
  }
  const firstDue = (list) => list.map((task) => task.due_date || "9999").sort()[0];
  const phases = el("div", "phases");
  for (const [name, list] of [...groups].sort((left, right) => firstDue(left[1]).localeCompare(firstDue(right[1])))) {
    const finished = list.filter((task) => taskDone(trip, task)).length;
    const next = list.filter((task) => !taskDone(trip, task)).sort((left, right) => (left.due_date || "9999").localeCompare(right.due_date || "9999"))[0];
    const dates = list.map((task) => task.due_date).filter(Boolean).sort();
    const phase = el("div", `phase${finished === list.length ? " is-done" : ""}`);
    phase.tabIndex = 0;
    phase.append(el("strong", "", name), el("span", "phase-count", `${finished}/${list.length}`));
    phase.append(el("span", "phase-when", rangeLabel(dates[0], dates.at(-1))));
    const mini = el("div", "phase-track");
    const miniFill = el("div", "progress-fill");
    miniFill.style.width = `${Math.round(finished / list.length * 100)}%`;
    mini.append(miniFill);
    phase.append(mini);
    phases.append(attachTip(phase, {
      kicker: "Checklist stage", title: name,
      rows: [["Done", `${finished} of ${list.length}`], ["Dates", rangeLabel(dates[0], dates.at(-1))],
        ["Next", next ? `${taskParts(next).text} (${shortDate(next.due_date)})` : "All done"],
        ["Tasks", list.map((task) => `${taskDone(trip, task) ? "✓" : "○"} ${taskParts(task).text}`).join("\n")]],
    }));
  }
  section.append(phases);

  const byDate = new Map();
  for (const task of [...tasks].sort((left, right) => (left.due_date || "9999").localeCompare(right.due_date || "9999"))) {
    const key = task.due_date || "";
    if (!byDate.has(key)) byDate.set(key, []);
    byDate.get(key).push(task);
  }
  const timeline = el("ol", "due-list");
  const now = today(trip);
  for (const [date, list] of byDate) {
    const allDone = list.every((task) => taskDone(trip, task));
    const group = el("li", `due${allDone ? " is-done" : ""}${date && date < now && !allDone ? " is-late" : ""}`);
    const head = el("div", "due-head");
    head.append(el("strong", "", date ? weekDate(date) : "No date"));
    if (date && !allDone) head.append(el("span", "", dueLabel(trip, date)));
    group.append(head);
    for (const task of list) {
      const parts = taskParts(task);
      const row = el("label", `task${taskDone(trip, task) ? " is-done" : ""}`);
      row.append(taskCheckbox(trip, task), el("span", "task-text", parts.text), el("span", "chip chip-group", parts.group));
      group.append(row);
    }
    timeline.append(group);
  }
  section.append(timeline);
  return section;
}

/* ---------- Page assembly ---------- */

function renderBookings(trip, model) {
  const tabs = [["stays", "Stays", renderStays], ["transport", "Transport", renderTransport], ["tickets", "Tickets", renderTickets], ["budget", "Budget", renderBudget]]
    .map(([id, label, build]) => ({ id, label, node: build(trip, model) })).filter((tab) => tab.node);
  if (!tabs.length) return null;
  const section = sectionFrame("bookings", "Bookings and budget");
  const active = tabs.find((tab) => tab.id === state.bookTab) || tabs[0];
  const bar = el("div", "tabs");
  bar.setAttribute("role", "tablist");
  for (const tab of tabs) {
    const button = el("button", `tab${tab === active ? " is-active" : ""}`, tab.id === "budget" ? tab.label : `${tab.label} ${tab.node.children.length}`);
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(tab === active));
    button.addEventListener("click", () => { state.bookTab = tab.id; refresh(["bookings"]); });
    bar.append(button);
  }
  section.querySelector(".block-head").append(bar);
  section.append(active.node);
  return section;
}

const SECTION_BUILDERS = {
  top: (trip, model) => renderHero(trip, model),
  // The route strip repeats the map, so it shows only when the map cannot (no connection, or no coordinates).
  flow: (trip, model) => (window.L && travelPath(model).length >= 2 ? null : renderFlow(model)),
  map: (trip, model) => renderMap(model),
  day: (trip, model) => renderDayPanel(trip, model),
  bookings: (trip, model) => renderBookings(trip, model),
  checklist: (trip) => renderChecklist(trip),
};

function selectDay(trip, day) {
  if (!day) return;
  state.day = day.date;
  storageSet(`travel-planner:day:${trip.id}`, day.date);
  setUrl(trip, day);
  refresh(["day"]);
  const panel = document.getElementById("sec-day");
  if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
  mapHandle?.playDay?.(day.date);
}

function pickDate(trip, date) {
  selectDay(trip, (trip.day_plans || []).find((day) => day.date === date));
}

function refresh(ids) {
  const trip = state.trip;
  const shell = app.querySelector(".planner-shell");
  if (!trip || !shell) return;
  const model = buildModel(trip);
  hideTip();
  for (const id of ids) {
    const current = shell.querySelector(`#sec-${id}`);
    const next = SECTION_BUILDERS[id](trip, model);
    if (current && next) current.replaceWith(next);
    else if (current) current.remove();
  }
}

function render() {
  if (!state.trip) return;
  const trip = state.trip;
  const scrollPosition = window.scrollY;
  stopMapTeardown();
  hideTip();
  const model = buildModel(trip);
  const shell = el("div", "planner-shell");
  const board = el("div", "board");
  for (const [id, build] of Object.entries(SECTION_BUILDERS)) {
    const node = build(trip, model);
    if (!node) continue;
    (id === "top" ? shell : board).append(node);
  }
  board.classList.toggle("no-map", !board.querySelector("#sec-map"));
  board.classList.toggle("no-side", !board.querySelector("#sec-checklist"));
  shell.append(board);
  app.replaceChildren(shell);
  requestAnimationFrame(() => window.scrollTo(0, scrollPosition));
}

function switchTrip(trip) {
  if (!trip) return;
  state.trip = trip;
  state.day = null;
  setUrl(trip, null);
  window.scrollTo(0, 0);
  render();
}

async function start() {
  try {
    const response = await fetch("./data/trips.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load trip data (${response.status}).`);
    const payload = await response.json();
    state.trips = payload.trips || [];
    updatedAt.textContent = `Data refreshed ${dateLabel(payload.generated_at?.slice(0, 10))}`;
    if (!state.trips.length) {
      const empty = el("section", "empty-state");
      empty.append(el("h1", "", "No public trips yet"));
      empty.append(el("p", "", "Add a reviewed trip.md under trips/<trip-id>/ and set site_visibility to public to show it here."));
      app.replaceChildren(empty);
      return;
    }
    const requestedId = decodeURIComponent(window.location.hash.slice(1));
    state.trip = state.trips.find((trip) => trip.id === requestedId) || state.trips[0];
    state.day = new URLSearchParams(window.location.search).get("day");
    render();
  } catch (error) {
    const section = el("div", "empty-state error-state");
    section.append(el("h1", "", "Trip data isn’t available"));
    section.append(el("p", "", error.message));
    app.replaceChildren(section);
  }
}

start();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => {}); });
}
