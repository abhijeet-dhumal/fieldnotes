const app = document.querySelector("#app");
const updatedAt = document.querySelector("#updated-at");
const state = { trips: [], trip: null, view: "follow", day: null };
const views = ["follow", "overview", "bookings"];
let scrollSavePending = false;
const photoMemory = new Map();
const photoTargets = new WeakMap();
const photoObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      photoObserver.unobserve(entry.target);
      photoTargets.get(entry.target)?.();
    }
  }, { rootMargin: "180px 0px" })
  : null;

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

const viewKey = (trip) => `travel-planner:view:${trip.id}`;
const scrollKey = (trip, view) => `travel-planner:scroll:${trip.id}:${view}`;
const savedView = (trip) => {
  const view = storageGet(viewKey(trip));
  return views.includes(view) ? view : "follow";
};

function saveScrollPosition() {
  if (state.trip) storageSet(scrollKey(state.trip, state.view), String(window.scrollY));
}

window.addEventListener("scroll", () => {
  if (scrollSavePending) return;
  scrollSavePending = true;
  requestAnimationFrame(() => {
    scrollSavePending = false;
    saveScrollPosition();
  });
}, { passive: true });
window.addEventListener("pagehide", saveScrollPosition);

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

const PHOTO_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const photoFallbackColors = ["#e8eff0", "#f0e9e3", "#e8eee5", "#eee9f1", "#f1eee0", "#e7edf3"];
const TIME_DISPLAY_KEY = "travel-planner:time-display";
const INDIA_TIME_ZONE = "Asia/Kolkata";
const EASTERN_TIME_ZONE = "America/New_York";
const timeDisplayModes = ["trip", "india", "eastern", "both", "all"];
const photoStopWords = new Set([
  "a", "an", "and", "at", "back", "central", "check", "day", "explore", "flexible", "for", "from",
  "in", "of", "on", "out", "prepare", "return", "sightseeing", "the", "through", "to", "visit",
  "viewpoint", "walk", "with", "coach",
]);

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

function photoTokens(value) {
  return new Set((value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.filter((word) => !photoStopWords.has(word)) || []);
}

function photoMatchesStep(photo, item, city, locationFallback) {
  const specific = photoTokens(item.image_query || item.title);
  const desired = locationFallback || !specific.size
    ? photoTokens(`${item.place || item.location || ""} ${city || ""}`)
    : specific;
  const tags = (photo.tags || []).map((tag) => tag.name || "").join(" ");
  const available = photoTokens(`${photo.title || ""} ${tags}`);
  return [...desired].some((word) => available.has(word));
}

function photoResult(photo, query) {
  return photo ? {
    url: photo.thumbnail || photo.url,
    alt: photo.title || query,
    creator: photo.creator || "",
    creator_url: photo.creator_url || "",
    photo_page_url: photo.foreign_landing_url || photo.detail_url || "",
    license: photo.license || "",
    license_url: photo.license_url || "",
    provider: photo.provider || "Openverse",
  } : null;
}

async function searchStepPhoto(query, item, city, locationFallback = false) {
  if (!query) return null;
  const lookupKey = `${locationFallback ? "location" : "step"}:${query}`;
  if (photoMemory.has(lookupKey)) return photoMemory.get(lookupKey);

  const cacheKey = `travel-planner:photo:${lookupKey}`;
  try {
    const cached = storageGet(cacheKey);
    if (cached) {
      const entry = JSON.parse(cached);
      if (entry.expires_at > Date.now()) {
        photoMemory.set(lookupKey, Promise.resolve(entry.image));
        return entry.image;
      }
    }
  } catch { /* Ignore malformed or unavailable browser cache entries. */ }

  const lookup = (async () => {
    try {
      const params = new URLSearchParams({ q: query, page_size: "5", license_type: "commercial" });
      const response = await fetch(`https://api.openverse.org/v1/images/?${params}`);
      if (!response.ok) throw new Error(`Openverse returned ${response.status}`);
      const results = (await response.json()).results || [];
      const photo = results.find((result) => photoMatchesStep(result, item, city, locationFallback));
      const image = photoResult(photo, query);
      storageSet(cacheKey, JSON.stringify({ expires_at: Date.now() + PHOTO_CACHE_TTL, image }));
      return image;
    } catch (error) {
      console.warn(`Could not load an itinerary photo for “${query}”.`, error);
      return null;
    }
  })();
  photoMemory.set(lookupKey, lookup);
  return lookup;
}

async function findStepPhoto(item, city) {
  const query = (item.image_query || [item.title, item.place, item.location, city].filter(Boolean).join(" ")).trim().slice(0, 100);
  const direct = await searchStepPhoto(query, item, city);
  if (direct) return direct;
  const placeQuery = (item.place || city || "").trim().slice(0, 100);
  if (!placeQuery || placeQuery === query) return null;
  return searchStepPhoto(placeQuery, item, city, true);
}

function appendPhotoCredit(parent, image) {
  if (!parent || parent.querySelector(".step-photo-credit")) return;
  const credit = el("div", "small text-secondary mt-3 step-photo-credit");
  const creator = image.creator_url
    ? safeLink({ url: image.creator_url, label: image.creator || "Creator" })
    : null;
  if (creator) credit.append("Photo by ", creator, " · ");
  else if (image.creator) credit.append(`Photo by ${image.creator} · `);
  const source = safeLink({ url: image.photo_page_url, label: image.provider || "Photo source" });
  if (source) credit.append(source);
  if (image.license_url) {
    if (credit.childNodes.length) credit.append(" · ");
    const license = safeLink({ url: image.license_url, label: image.license || "License" });
    if (license) credit.append(license);
  }
  if (credit.childNodes.length) parent.append(credit);
}

function showPhotoFallback(frame) {
  frame.classList.add("is-photo-fallback");
  frame.replaceChildren();
  frame.style.background = photoFallbackColors[Math.floor(Math.random() * photoFallbackColors.length)];
}

function observeStepPhoto(frame, item, city, onLoaded) {
  const loadPhoto = async () => {
    const image = await findStepPhoto(item, city);
    if (!image?.url) {
      showPhotoFallback(frame);
      return;
    }
    let imageUrl = "";
    try {
      const parsed = new URL(image.url);
      if (parsed.protocol === "https:") imageUrl = parsed.href;
    } catch { /* Ignore invalid image URLs from remote results. */ }
    if (!imageUrl) {
      showPhotoFallback(frame);
      return;
    }
    const link = safeLink({ url: image.photo_page_url || imageUrl, label: `Open photo source: ${image.alt}` });
    if (!link) {
      showPhotoFallback(frame);
      return;
    }
    link.classList.add("step-photo-link");
    link.setAttribute("aria-label", `Open photo: ${image.alt || item.title}`);
    const photo = el("img", "step-photo");
    photo.alt = image.alt || item.title;
    photo.loading = "lazy";
    photo.decoding = "async";
    photo.addEventListener("load", () => {
      item.image = image;
      onLoaded?.(image);
    }, { once: true });
    photo.addEventListener("error", () => showPhotoFallback(frame), { once: true });
    link.replaceChildren(photo);
    frame.replaceChildren(link);
    photo.src = imageUrl;
  };
  if (photoObserver) {
    photoTargets.set(frame, loadPhoto);
    photoObserver.observe(frame);
  } else loadPhoto();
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

function mapLink(item) {
  const place = item.address || item.place;
  if (!place) return null;
  const route = item.place?.split(/\s*[→➜]\s*/).filter(Boolean);
  const url = route?.length === 2
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(route[0])}&destination=${encodeURIComponent(item.address || route[1])}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
  const link = el("a", "btn btn-sm btn-outline-primary", "Open in Maps");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function renderTripHeader(trip) {
  const header = el("section", "trip-header mb-3");
  const copy = el("div", "planner-min-width-0");
  copy.append(el("h1", "h4 mb-1 trip-title", trip.title));
  const tripContext = [tripWindowLabel(trip), trip.purpose].filter(Boolean).join(" · ");
  if (tripContext) copy.append(el("p", "small text-secondary mb-0 trip-purpose", tripContext));

  const controls = el("div", "trip-switcher");
  const label = el("label", "form-label small fw-semibold mb-1 trip-switcher-label", "Switch trip");
  label.htmlFor = "trip-select";
  controls.append(label);
  const select = el("select", "form-select");
  select.id = "trip-select";
  select.setAttribute("aria-label", "Switch trip");
  for (const optionTrip of state.trips) {
    const shortTitle = optionTrip.short_title || optionTrip.title.split(/\s+[—–-]\s+/)[0] || optionTrip.title;
    const option = el("option", "", shortTitle);
    option.value = optionTrip.id;
    select.append(option);
  }
  select.value = trip.id;
  select.addEventListener("change", () => switchTrip(state.trips.find((item) => item.id === select.value)));
  controls.append(select);
  header.append(copy, controls);
  return header;
}

function renderModeTabs() {
  const nav = el("nav", "nav nav-pills planner-tabs mb-4");
  nav.setAttribute("aria-label", "Trip sections");
  for (const [view, label] of [["follow", "Follow itinerary"], ["overview", "Trip overview"], ["bookings", "Bookings"]]) {
    const button = el("button", `nav-link${state.view === view ? " active" : ""}`, label);
    button.type = "button";
    button.setAttribute("aria-current", state.view === view ? "page" : "false");
    button.addEventListener("click", () => {
      saveScrollPosition();
      state.view = view;
      render({ restoreSavedScroll: true });
    });
    nav.append(button);
  }
  return nav;
}

function renderDayControls(trip, activeDay) {
  const days = trip.day_plans || [];
  const section = el("section", "day-controls mb-3");
  if (!days.length) {
    section.append(el("div", "alert alert-light border mb-0", "No daily itinerary has been added yet."));
    return section;
  }
  const index = days.findIndex((day) => day.date === activeDay?.date);
  const label = el("label", "small text-secondary fw-semibold", "Day");
  label.htmlFor = "day-select";
  const select = el("select", "form-select day-select");
  select.id = "day-select";
  select.setAttribute("aria-label", "Choose itinerary day");
  for (const day of days) {
    const option = el("option", "", `${dateLabel(day.date, { weekday: "short", day: "numeric", month: "short" })} · ${day.title}`);
    option.value = day.date;
    option.selected = day.date === activeDay?.date;
    select.append(option);
  }
  select.addEventListener("change", () => selectDay(trip, days.find((day) => day.date === select.value)));
  const previous = el("button", "btn btn-outline-secondary", "‹");
  previous.type = "button";
  previous.setAttribute("aria-label", "Previous day");
  previous.disabled = index <= 0;
  previous.addEventListener("click", () => selectDay(trip, days[index - 1]));
  const next = el("button", "btn btn-outline-secondary", "›");
  next.type = "button";
  next.setAttribute("aria-label", "Next day");
  next.disabled = index < 0 || index >= days.length - 1;
  next.addEventListener("click", () => selectDay(trip, days[index + 1]));
  const pager = el("div", "day-controls-pager");
  pager.append(previous, select, next);
  section.append(label, pager);
  return section;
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

function renderItemDetails(item) {
  const details = el("details", "step-details");
  details.open = false;
  const maps = mapLink(item);
  const cost = item.estimated_cost
    ? [item.estimated_cost.amount, item.estimated_cost.currency].filter((value) => value !== undefined && value !== null && value !== "").join(" ")
    : "";
  const rows = [
    ["Location", item.address || item.place],
    ["Directions", item.directions],
    ["Notes / instructions", item.details],
    ["Duration", item.duration],
    ["Buffer", item.buffer],
    ["Booking status", item.status],
    ["Booking required", item.booking_required === undefined || item.booking_required === null ? "" : item.booking_required ? "Yes" : "No"],
    ["Cost", cost],
    ["Fallback", item.fallback],
    ["Accessibility", item.accessibility],
  ].filter(([, value]) => value !== undefined && value !== null && value !== "");
  if (!rows.length && !item.sources?.length && !maps && !item.image) return null;
  const summary = el("summary", "step-details-toggle", "More details");
  details.append(summary);

  const body = el("div", "step-details-body");
  const list = el("dl", "step-facts");
  for (const [label, value] of rows) {
    list.append(el("dt", "", label));
    list.append(el("dd", "", String(value)));
  }
  if (rows.length) body.append(list);
  if (maps) {
    const actions = el("div", "step-actions");
    actions.append(maps);
    body.append(actions);
  }
  if (item.sources?.length) {
    body.append(el("h3", "small fw-semibold mt-3", "Sources"));
    for (const source of item.sources) appendSource(body, source);
  }
  if (item.image) appendPhotoCredit(body, item.image);
  details.append(body);
  return details;
}

function renderStep(trip, day, item, index, isNext) {
  const done = stepDone(trip, item);
  const card = el("article", `step-card${done ? " is-done" : ""}${isNext ? " is-next" : ""}`);
  const frame = el("div", "step-photo-frame");
  const content = el("div", "step-content");
  const summary = el("div", "step-card-summary");
  const copy = el("div", "step-card-copy");
  const displayTime = formatStepTime(item, day, trip.trip_window?.timezone);
  if (displayTime) copy.append(el("div", "step-card-time", displayTime));
  copy.append(el("h3", "h6 mb-0 step-card-title", item.title));
  const marker = el("label", "step-marker");
  const checkbox = el("input", "form-check-input");
  checkbox.type = "checkbox";
  checkbox.checked = done;
  checkbox.setAttribute("aria-label", `Mark ${item.title} ${done ? "not done" : "done"}`);
  checkbox.addEventListener("change", () => {
    storageSet(`travel-planner:step:${trip.id}:${item.id}`, String(checkbox.checked));
    render();
  });
  marker.append(checkbox);
  summary.append(copy, marker);
  content.append(summary);
  const details = renderItemDetails(item);
  if (details) content.append(details);
  card.append(frame, content);
  observeStepPhoto(frame, item, day.city, (image) => {
    if (details) appendPhotoCredit(details.querySelector(".step-details-body"), image);
    else {
      const newDetails = renderItemDetails(item);
      if (newDetails) content.append(newDetails);
    }
  });
  card.setAttribute("data-step", String(index + 1));
  return card;
}

function renderFollow(trip) {
  const section = el("section", "follow-view");
  const days = trip.day_plans || [];
  const day = chooseDay(trip, state.day?.date);
  state.day = day;
  section.append(renderDayControls(trip, day));
  if (!day) return section;

  const items = day.items || [];
  const done = items.filter((item) => stepDone(trip, item)).length;
  const heading = el("section", "card day-heading mb-3");
  const headingBody = el("div", "card-body");
  const titleRow = el("div", "day-title-row");
  const titleBlock = el("div", "planner-min-width-0");
  const dayDate = [dateLabel(day.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }), day.timezone || trip.trip_window?.timezone].filter(Boolean).join(" · ");
  if (dayDate) titleBlock.append(el("div", "small text-uppercase fw-semibold text-secondary mb-1", dayDate));
  titleBlock.append(el("h2", "h3 mb-2", day.title));
  const dayContext = [day.city, day.summary].filter(Boolean).join(" · ");
  if (dayContext) titleBlock.append(el("p", "text-secondary mb-0 day-summary", dayContext));
  titleRow.append(titleBlock);
  headingBody.append(titleRow);

  const progress = el("div", "day-progress mt-4");
  const progressText = el("div", "d-flex justify-content-between small mb-2");
  progressText.append(el("span", "fw-semibold", "Day progress"));
  progressText.append(el("span", "text-secondary", `${done} of ${items.length} steps complete`));
  const track = el("div", "progress");
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-label", "Day progress");
  track.setAttribute("aria-valuenow", String(items.length ? Math.round(done / items.length * 100) : 0));
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");
  const bar = el("div", "progress-bar");
  bar.style.width = `${items.length ? Math.round(done / items.length * 100) : 0}%`;
  track.append(bar);
  progress.append(progressText, track);
  headingBody.append(progress);
  heading.append(headingBody);
  section.append(heading);

  if (!items.length) {
    section.append(el("div", "alert alert-light border", "This day has no steps yet."));
    return section;
  }
  const timeline = el("div", "day-timeline");
  const nextIndex = items.findIndex((item) => !stepDone(trip, item));
  for (const [index, item] of items.entries()) timeline.append(renderStep(trip, day, item, index, index === nextIndex));
  section.append(timeline);
  return section;
}

function renderOverview(trip) {
  const section = el("section", "overview-view");
  const days = trip.day_plans || [];
  const tasks = trip.tasks || [];
  const openTasks = tasks.filter((task) => !taskDone(trip, task)).length;
  const itemCount = days.reduce((sum, day) => sum + (day.items || []).length, 0);
  const stats = el("div", "row g-3 mb-4");
  for (const [label, value, note] of [
    ["Days planned", days.length, tripWindowLabel(trip)],
    ["Itinerary steps", itemCount, "Across all planned days"],
    ["Open tasks", openTasks, "Preparation checklist"],
  ]) {
    const col = el("div", "col-12 col-md-4");
    const card = el("div", "card stat-card h-100");
    const body = el("div", "card-body");
    body.append(el("div", "small text-secondary fw-semibold", label));
    body.append(el("div", "display-6 fw-semibold", String(value)));
    if (note) body.append(el("div", "small text-secondary", note));
    card.append(body);
    col.append(card);
    stats.append(col);
  }
  section.append(stats);

  const columns = el("div", "row g-3");
  const stops = trip.stops || [];
  if (stops.length) {
    const routeCol = el("div", "col-12 col-lg-5");
    const routeCard = el("section", "card h-100");
    routeCard.append(cardHeading("Route", `${stops.length} stops`));
    const routeBody = el("div", "card-body");
    for (const stop of stops) {
      const row = el("div", "route-entry");
      row.append(el("span", "route-marker"));
      const copy = el("div", "flex-grow-1");
      copy.append(el("strong", "", stop.name));
      const stopMeta = [stop.country, stop.arrival_date && dateLabel(stop.arrival_date), stop.departure_date && dateLabel(stop.departure_date)].filter(Boolean).join(" · ");
      if (stopMeta) copy.append(el("div", "small text-secondary", stopMeta));
      if (stop.purpose) copy.append(el("div", "small mt-1", stop.purpose));
      row.append(copy);
      routeBody.append(row);
    }
    routeCard.append(routeBody);
    routeCol.append(routeCard);
    columns.append(routeCol);
  }

  const infoCol = el("div", stops.length ? "col-12 col-lg-7" : "col-12");
  const stack = el("div", "d-grid gap-3");
  if (trip.conference) stack.append(renderConference(trip.conference));
  const logistics = renderLogistics(trip);
  const taskCard = renderTasks(trip);
  if (logistics) stack.append(logistics);
  if (taskCard) stack.append(taskCard);
  if (stack.childNodes.length) {
    infoCol.append(stack);
    columns.append(infoCol);
  }
  if (columns.childNodes.length) section.append(columns);

  const dayHeading = el("div", "d-flex justify-content-between align-items-center mt-4 mb-2");
  dayHeading.append(el("h2", "h5 mb-0", "Your days"));
  const go = el("button", "btn btn-primary btn-sm", "Open itinerary");
  go.type = "button";
  go.addEventListener("click", () => {
    saveScrollPosition();
    state.view = "follow";
    render({ restoreSavedScroll: true });
  });
  dayHeading.append(go);
  section.append(dayHeading);
  const dayGrid = el("div", "row g-3");
  for (const day of days) {
    const col = el("div", "col-12 col-md-6 col-xl-4");
    const button = el("button", "card day-overview-card text-start w-100 h-100");
    button.type = "button";
    const body = el("div", "card-body");
    body.append(el("div", "small text-secondary fw-semibold", dateLabel(day.date, { weekday: "short", day: "numeric", month: "short" })));
    body.append(el("h3", "h6 mt-2", day.title));
    if (day.summary) body.append(el("p", "small text-secondary mb-2", day.summary));
    const dayMeta = [`${(day.items || []).length} steps`, day.city].filter(Boolean).join(" · ");
    body.append(el("span", "badge text-bg-light", dayMeta));
    button.append(body);
    button.addEventListener("click", () => {
      saveScrollPosition();
      state.day = day;
      storageSet(`travel-planner:day:${trip.id}`, day.date);
      setUrl(trip, day);
      state.view = "follow";
      render({ restoreSavedScroll: true });
    });
    col.append(button);
    dayGrid.append(col);
  }
  section.append(dayGrid);
  return section;
}

function costLabel(cost) {
  if (!cost) return "";
  return [cost.amount, cost.currency]
    .filter((value) => value !== undefined && value !== null && value !== "")
    .join(" ");
}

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
    const route = activity.place?.split(/\s*[→➜]\s*/).filter(Boolean);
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
      origin: route?.length === 2 ? route[0] : undefined,
      destination: route?.length === 2 ? activity.address || route[1] : undefined,
      location: route?.length === 2
        ? activity.address || route[1]
        : [activity.address, activity.place, activity.city].filter(Boolean).join(", "),
      cost: costLabel(activity.estimated_cost),
      sources: activity.sources || [],
    });
  }

  for (const day of trip.day_plans || []) {
    for (const item of day.items || []) {
      if (item.booking_required === undefined && !item.status) continue;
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
    link.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(record.origin)}&destination=${encodeURIComponent(record.destination)}`;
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

function renderBookingRecord(record, trip) {
  const card = el("article", "card booking-card");
  const frame = el("div", "step-photo-frame booking-photo-frame");
  const body = el("div", "card-body");
  const badges = el("div", "d-flex flex-wrap gap-2 mb-2");
  badges.append(el("span", "badge text-bg-light", record.kind));
  if (record.bookingRequired !== undefined) badges.append(el("span", "badge text-bg-warning", record.bookingRequired ? "Booking required" : "No booking required"));
  if (record.status) badges.append(el("span", `badge ${record.status === "booked" ? "text-bg-success" : "text-bg-secondary"}`, record.status));
  body.append(badges);
  body.append(el("h3", "h6 mb-1", record.title));
  const when = formatBookingWhen(record, trip);
  if (when) body.append(el("p", "small text-secondary mb-2", when));
  if (record.location) body.append(el("p", "small mb-2", record.location));
  if (record.provider) body.append(el("p", "small mb-2", record.provider));
  if (record.cost) body.append(el("p", "small fw-semibold mb-2", record.cost));
  const actions = el("div", "d-flex flex-wrap align-items-center gap-2");
  const maps = bookingMapLink(record);
  if (maps) actions.append(maps);
  for (const source of record.sources || []) appendSource(actions, source);
  if (actions.childNodes.length) body.append(actions);
  card.append(frame, body);
  const photoRecord = {
    id: `booking-${record.id}`,
    image_query: record.image_query,
    title: record.title,
    place: record.place || [record.origin, record.destination].filter(Boolean).join(" "),
    city: record.city,
  };
  observeStepPhoto(frame, photoRecord, record.city, (image) => appendPhotoCredit(body, image));
  return card;
}

function renderBookings(trip) {
  const section = el("section", "bookings-view");
  section.append(el("h2", "h5 mb-3", "Bookings and reservations"));
  const records = collectBookings(trip);
  if (!records.length) {
    section.append(el("div", "booking-empty-state", "No booking records on this trip."));
    return section;
  }
  const list = el("div", "booking-list");
  for (const record of records) list.append(renderBookingRecord(record, trip));
  section.append(list);
  return section;
}

function cardHeading(title, meta) {
  const heading = el("div", "card-header d-flex justify-content-between align-items-center");
  heading.append(el("h2", "h6 mb-0", title));
  if (meta) heading.append(el("span", "small text-secondary", meta));
  return heading;
}

function renderConference(conference) {
  const card = el("section", "card conference-card");
  card.append(cardHeading("Trip anchor", conference.status));
  const body = el("div", "card-body");
  const dateRange = conference.start_date && conference.end_date
    ? `${dateLabel(conference.start_date)} – ${dateLabel(conference.end_date)}`
    : conference.start_date
      ? dateLabel(conference.start_date)
      : conference.end_date
        ? dateLabel(conference.end_date)
        : "";
  const eventMeta = [dateRange, conference.city, conference.country].filter(Boolean).join(" · ");
  if (eventMeta) body.append(el("div", "small text-secondary", eventMeta));
  body.append(el("h3", "h5 mt-2", conference.name));
  if (conference.venue) body.append(el("p", "mb-2", conference.venue));
  if (conference.program_note) body.append(el("p", "small text-secondary", conference.program_note));
  for (const source of conference.sources || []) appendSource(body, source);
  card.append(body);
  return card;
}

function renderLogistics(trip) {
  const legs = trip.transport_legs || [];
  const stays = trip.stays || [];
  const activities = trip.activities || [];
  if (!legs.length && !stays.length && !activities.length) return null;
  const card = el("section", "card");
  card.append(cardHeading("Travel logistics"));
  const body = el("div", "card-body logistics-body");
  for (const leg of legs) {
    const row = el("div", "logistics-row");
    row.append(el("strong", "", `${leg.mode}: ${leg.origin} → ${leg.destination}`));
    const times = [leg.departure, leg.arrival].filter(Boolean).map((value) => `${dateLabel(value.slice(0, 10))} · ${value.slice(11, 16)}`);
    if (times.length) row.append(el("div", "small text-secondary", times.join(" → ")));
    if (leg.status) row.append(el("span", "badge text-bg-light mt-1", leg.status));
    for (const source of leg.sources || []) appendSource(row, source);
    body.append(row);
  }
  for (const stay of stays) {
    const row = el("div", "logistics-row");
    row.append(el("strong", "", stay.name));
    const stayMeta = [stay.city, stay.check_in && dateLabel(stay.check_in), stay.check_out && dateLabel(stay.check_out)].filter(Boolean).join(" · ");
    if (stayMeta) row.append(el("div", "small text-secondary", stayMeta));
    if (stay.address) row.append(el("div", "small", stay.address));
    if (stay.status) row.append(el("span", "badge text-bg-light mt-1", stay.status));
    for (const source of stay.sources || []) appendSource(row, source);
    body.append(row);
  }
  for (const activity of activities) {
    const row = el("div", "logistics-row");
    row.append(el("strong", "", activity.name));
    const activityMeta = [activity.date && dateLabel(activity.date), activity.start_time, activity.place, activity.city].filter(Boolean).join(" · ");
    if (activityMeta) row.append(el("div", "small text-secondary", activityMeta));
    if (activity.status) row.append(el("span", "badge text-bg-light mt-1", activity.status));
    for (const source of activity.sources || []) appendSource(row, source);
    body.append(row);
  }
  card.append(body);
  return card;
}

function renderTasks(trip) {
  const tasks = trip.tasks || [];
  if (!tasks.length) return null;
  const card = el("section", "card");
  card.append(cardHeading("Preparation checklist", "Progress stays on this device"));
  const body = el("div", "card-body");
  const list = el("div", "list-group list-group-flush");
  for (const task of tasks) {
    const label = el("label", "list-group-item d-flex align-items-start gap-3 px-0");
    const input = el("input", "form-check-input mt-1");
    input.type = "checkbox";
    input.checked = taskDone(trip, task);
    input.addEventListener("change", () => {
      storageSet(`travel-planner:task:${trip.id}:${task.id}`, String(input.checked));
      render();
    });
    const copy = el("span", "flex-grow-1");
    copy.append(el("span", "d-block fw-semibold", task.title));
    if (task.due_date) copy.append(el("small", "text-secondary", `Due ${dateLabel(task.due_date)}`));
    label.append(input, copy);
    if (input.checked || task.status) label.append(el("span", `badge ${input.checked ? "text-bg-success" : "text-bg-light"}`, input.checked ? "Done" : task.status));
    list.append(label);
  }
  body.append(list);
  card.append(body);
  return card;
}

function render({ restoreSavedScroll = false } = {}) {
  if (!state.trip) return;
  storageSet(viewKey(state.trip), state.view);
  const savedPosition = Number(storageGet(scrollKey(state.trip, state.view)) || 0);
  const scrollPosition = restoreSavedScroll && Number.isFinite(savedPosition) ? savedPosition : window.scrollY;
  app.replaceChildren();
  const shell = el("div", "planner-shell");
  shell.append(renderTripHeader(state.trip));
  shell.append(renderModeTabs());
  const timeDisplay = renderTimeDisplayControl(state.trip);
  if (timeDisplay) shell.append(timeDisplay);
  const view = state.view === "follow"
    ? renderFollow(state.trip)
    : state.view === "bookings"
      ? renderBookings(state.trip)
      : renderOverview(state.trip);
  shell.append(view);
  app.append(shell);
  requestAnimationFrame(() => window.scrollTo(0, scrollPosition));
}

function selectDay(trip, day) {
  state.day = day;
  storageSet(`travel-planner:day:${trip.id}`, day.date);
  setUrl(trip, day);
  render();
}

function switchTrip(trip) {
  if (!trip) return;
  saveScrollPosition();
  state.trip = trip;
  state.day = chooseDay(trip, storageGet(`travel-planner:day:${trip.id}`));
  state.view = savedView(trip);
  setUrl(trip, state.day);
  render({ restoreSavedScroll: true });
}

async function start() {
  try {
    const response = await fetch("./data/trips.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load trip data (${response.status}).`);
    const payload = await response.json();
    state.trips = payload.trips || [];
    updatedAt.textContent = `Data refreshed ${dateLabel(payload.generated_at?.slice(0, 10))}`;
    if (!state.trips.length) {
      const empty = el("section", "booking-empty-state empty-trip-state");
      empty.append(el("h1", "h4", "No public trips yet"));
      empty.append(el("p", "mb-0", "Add a reviewed trip.md under trips/<trip-id>/ and set site_visibility to public to show it here."));
      app.replaceChildren(empty);
      return;
    }
    const requestedId = decodeURIComponent(window.location.hash.slice(1));
    state.trip = state.trips.find((trip) => trip.id === requestedId) || state.trips[0];
    state.day = chooseDay(state.trip, new URLSearchParams(window.location.search).get("day"));
    state.view = savedView(state.trip);
    render({ restoreSavedScroll: true });
  } catch (error) {
    const section = el("div", "alert alert-danger error-state");
    section.append(el("h1", "h4", "Trip data isn’t available"));
    section.append(el("p", "mb-0", error.message));
    app.replaceChildren(section);
  }
}

start();
