---
schema_version: 1
trip_id: spain-kubecon-eu-2027
title: Europe-2027
purpose: Attend KubeCon + CloudNativeCon Europe in Barcelona, then explore Madrid, Toledo, Seville, and Lisbon with
  ticket-free sightseeing.
status: planning
site_visibility: public
created: 2026-12-12
updated: '2026-12-14'
travellers:
- id: primary
  home_city: Pune
  home_country: IN
  preferences_ref: ../../traveller/preferences.md
conference:
  name: KubeCon + CloudNativeCon Europe 2027
  start_date: 2027-03-15
  end_date: 2027-03-18
  city: Barcelona
  country: ES
  venue: Fira Gran Via
  timezone: Europe/Madrid
  status: verified
  program_note: Maintainer Summit is 14 March; KubeCon co-located programming is 15 March and the main conference
    runs 16–18 March. The traveler plans to attend the summit; eligibility and registration approval are not yet
    confirmed.
  sources:
  - url: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/
    checked_at: 2026-12-12
    note: Official event dates and Barcelona location.
  - url: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/faq/
    checked_at: 2026-12-12
    note: Official FAQ confirms pre-event day, main conference dates, and Fira Gran Via.
  - url: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/
    checked_at: 2026-12-12
    note: Official live schedule; registration is listed on 14 March and sessions use CET.
trip_window:
  start_date: 2027-03-13
  end_date: 2027-03-28
  timezone: Europe/Madrid
stops:
- id: barcelona
  name: Barcelona
  country: ES
  purpose: KubeCon + CloudNativeCon Europe
  arrival_date: '2027-03-13'
  departure_date: '2027-03-19'
  status: selected
  address: Fira Gran Via, L'Hospitalet de Llobregat
- id: madrid
  name: Madrid
  country: ES
  purpose: Historic centre, parks, and neighbourhoods
  arrival_date: '2027-03-19'
  departure_date: '2027-03-22'
  status: selected
- id: toledo
  name: Toledo
  country: ES
  purpose: Day trip for the old town, Tagus views, and bridges
  arrival_date: '2027-03-20'
  departure_date: '2027-03-20'
  status: selected
- id: sevilla
  name: Seville
  country: ES
  purpose: Public architecture, riverfront, and optional Semana Santa procession
  arrival_date: '2027-03-22'
  departure_date: '2027-03-24'
  status: selected
- id: lisbon
  name: Lisbon
  country: PT
  purpose: Historic neighbourhoods, viewpoints, riverfront, and Sintra public trails
  arrival_date: '2027-03-24'
  departure_date: '2027-03-28'
  status: selected
transport_legs:
- id: bom-bcn-company-flight
  mode: Flight (company sponsored)
  origin: Mumbai (BOM)
  destination: Barcelona (BCN)
  provider: Company travel provider
  status: selected
  image_query: Mumbai Barcelona international flight
- id: barcelona-madrid
  mode: Direct intercity train
  origin: Barcelona Sants
  destination: Madrid Puerta de Atocha
  provider: Renfe or another direct operator
  status: researched
  image_query: Barcelona Madrid intercity train
  sources:
  - url: https://www.renfe.com/es/es/inspirate/rutas/barcelona-madrid
    checked_at: '2026-12-14'
    note: Official city-centre route; verify date-specific service, fare, operator, and baggage.
- id: madrid-sevilla
  mode: Direct train if corridor operates reliably; coach fallback
  origin: Madrid
  destination: Seville
  provider: Renfe / Socibus or ALSA
  status: researched
  image_query: Madrid Seville train coach
  sources:
  - url: https://www.adif.es/viajeros/estado-de-la-red/-/categories/53897338?p_r_p_categoryId=53897338&resetCur=true
    checked_at: '2026-12-14'
    note: Adif reported the high-speed line interrupted on 12 December; recheck before travel.
  - url: https://www.socibusventas.es/en/
    checked_at: '2026-12-14'
    note: Socibus lists the Madrid-Seville coach route; verify the 22 March service and fare.
- id: madrid-toledo-daytrip
  mode: Reserved Renfe Avant return train
  origin: Madrid Puerta de Atocha
  destination: Toledo station
  provider: Renfe
  status: researched
  image_query: Madrid Toledo Avant train
  sources:
  - url: https://www.renfe.com/es/es/inspirate/rutas/madrid-toledo
    checked_at: '2026-12-14'
    note: Official route; reserve both date-specific train directions.
  - url: https://turismo.toledo.es/prepara-tu-viaje/como-llegar.html
    checked_at: '2026-12-14'
    note: Official station-to-centre bus routes and current payment limitations.
- id: sevilla-lisbon
  mode: Direct daytime coach
  origin: Seville bus station (confirm on ticket)
  destination: Lisbon bus station (confirm on ticket)
  provider: ALSA or another direct operator
  status: researched
  image_query: Seville Lisbon coach
  sources:
  - url: https://www.alsa.com/en/coach/seville-lisbon
    checked_at: '2026-12-14'
    note: Official route page lists daily services; verify stops, date-specific time, fare, and baggage.
- id: lisbon-bom-company-flight
  mode: Flight (company sponsored)
  origin: Lisbon (LIS)
  destination: Mumbai (BOM)
  provider: Company travel provider
  status: selected
  image_query: Lisbon airport international departure
stays:
- id: stay-barcelona-company
  name: Company-sponsored KubeCon hotel; assumed check-in 13 March and check-out 19 March (nights 13–18)
  city: Barcelona
  check_in: '2027-03-13'
  check_out: '2027-03-19'
  status: selected
  image_query: Fira Gran Via Barcelona hotel
- id: stay-madrid
  name: Budget dorm near Atocha, Retiro, or a practical Metro connection
  city: Madrid
  check_in: '2027-03-19'
  check_out: '2027-03-22'
  status: proposed
  image_query: Madrid hostel near Atocha Retiro
- id: stay-sevilla
  name: Budget dorm with practical transit access; Holy Week rates need checking
  city: Seville
  check_in: '2027-03-22'
  check_out: '2027-03-24'
  status: proposed
  image_query: Seville hostel transit access
- id: stay-lisbon
  name: Budget dorm near Baixa, Chiado, or a practical Metro connection
  city: Lisbon
  check_in: '2027-03-24'
  check_out: '2027-03-28'
  status: proposed
  image_query: Lisbon hostel Baixa Chiado
activities:
- id: maintainer-summit-2027
  name: CNCF Maintainer Summit Europe 2027
  date: 2027-03-14
  timezone: Europe/Madrid
  place: Fira Gran Via | North Access
  city: Barcelona
  address: Carrer del Foc, 37, 08038 Barcelona
  status: selected
  booking_required: true
  image_query: CNCF Maintainer Summit Barcelona conference
  sources:
  - url: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/features-add-ons/maintainer-summit/
    checked_at: 2026-12-12
    note: Official date, venue, eligibility, and registration requirements; attendance requires KubeCon registration
      and approved Summit registration.
- id: kubecon-europe-2027
  name: KubeCon + CloudNativeCon Europe 2027
  date: 2027-03-15
  timezone: Europe/Madrid
  place: Fira Gran Via, Barcelona
  city: Barcelona
  status: selected
  booking_required: true
  image_query: KubeCon CloudNativeCon Barcelona conference
  sources:
  - url: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/
    checked_at: 2026-12-12
    note: Official event dates and location; 15–18 March.
tasks:
- id: confirm-company-covered-items
  title: Confirm employer-covered KubeCon hotel nights, international flights, visa, and conference registration
  due_date: '2026-12-20'
  status: open
  requires_approval: false
  notes: Assume company hotel check-in 13 March and checkout 19 March, covering nights 13–18; confirm all sponsored
    items.
- id: verify-maintainer-summit-registration
  title: Verify Maintainer Summit eligibility and complete separate registration
  due_date: '2026-12-20'
  status: open
  requires_approval: false
  notes: KubeCon registration and approved Summit registration are required.
- id: reserve-spain-portugal-stays
  title: Compare refundable Madrid, Seville, and Lisbon dorm beds
  due_date: '2026-12-20'
  status: open
  requires_approval: false
  notes: Nine personal nights. Seville overlaps Holy Week; compare total rate, cancellation terms, and transit access.
- id: verify-postconference-transfers
  title: Verify Barcelona–Madrid, Toledo, Madrid–Seville, and Seville–Lisbon transfers
  due_date: '2027-01-15'
  status: open
  requires_approval: false
  notes: Recheck the Madrid-Andalusia rail line and keep a daytime coach fallback; confirm reserved Toledo trains
    and Seville-Lisbon stations/baggage.
- id: confirm-company-return-flight
  title: Confirm company return flight from Lisbon for 28 March
  due_date: '2027-01-15'
  status: open
  requires_approval: false
  notes: Date change is assumed but no reissued ticket is recorded.
- id: track-personal-spending
  title: Keep traveler-funded spending within the INR 100,000 cap
  due_date: '2027-03-13'
  status: open
  requires_approval: false
  notes: Target INR 95,000 including contingency; no paid attraction entries planned and bookings remain unconfirmed.
budget:
  base_currency: INR
  target_total: 95000
  entries:
  - id: budget-lodging
    category: Traveler-funded lodging (9 dorm/hostel nights)
    amount: 36000
    currency: INR
    state: estimate
    sources:
    - url: https://www.hostelworld.com/hostels/europe/spain/madrid/
      checked_at: '2026-12-14'
      note: Listing reference; date-specific availability and rates unconfirmed.
    - url: https://www.hostelworld.com/hostels/europe/spain/seville/
      checked_at: '2026-12-14'
      note: Listing reference; Holy Week rates unconfirmed and main budget risk.
    - url: https://www.hostelworld.com/hostels/europe/portugal/lisbon/
      checked_at: '2026-12-14'
      note: Listing reference; Easter-week rates unconfirmed.
  - id: budget-intercity
    category: Intercity transport including Toledo day return and baggage
    amount: 18000
    currency: INR
    state: estimate
  - id: budget-local-transit
    category: Local transit, Toledo bus, and airport transfers
    amount: 7000
    currency: INR
    state: estimate
  - id: budget-food
    category: Food, water, budget meals, bakeries, and groceries
    amount: 18000
    currency: INR
    state: estimate
  - id: budget-attractions
    category: Paid attraction entries; none planned
    amount: 0
    currency: INR
    state: estimate
  - id: budget-insurance-data
    category: Travel insurance, mobile data, and essentials
    amount: 6000
    currency: INR
    state: estimate
  - id: budget-contingency
    category: Contingency for price movement and small overruns
    amount: 10000
    currency: INR
    state: estimate
open_questions:
- Confirm the company hotel checkout is 19 March and covers the night of 18 March.
- Confirm Maintainer Summit eligibility and separate registration approval.
- Confirm company-paid KubeCon registration and whether conference meals are provided.
- Confirm the company-sponsored return flight from Lisbon can move to 28 March.
- Confirm dorm beds are acceptable; Seville falls during Semana Santa.
- Recheck Madrid-Andalusia rail service before choosing the 22 March transfer; keep a coach fallback.
- Recheck Seville Holy Week routes, street closures, and crowd guidance before choosing a viewing point.
- Recheck Good Friday transport and opening hours in Lisbon on 26 March.
- All costs remain estimates; the ₹95,000 target includes a ₹10,000 contingency and no bookings are confirmed.
---
# Europe-2027

## Planning recommendation

**Route: Barcelona → Madrid (with Toledo) → Seville → Lisbon (with Sintra), 13–28 March 2027.** After the conference, travel to Madrid on 19 March for three nights, take a day trip to Toledo, then stay two nights in Seville and four nights in Lisbon. There are three post-conference hotel bases and two long transfer days.

Sightseeing is ticket-free: public streets, parks, viewpoints, riverfronts, and an optional public Semana Santa procession. No attraction interiors or paid tours are planned. Transit, meals, and lodging still cost money. Seville overlaps Holy Week, so expect crowds, street closures, and higher room demand.

Adif reported the Madrid–Andalusia high-speed line interrupted on 12 December 2026. Check service before the 22 March transfer and use a direct coach if trains are unavailable or unreliable. No departure time or fare is assumed.

The company-sponsored return flight is assumed to leave Lisbon on 28 March, pending confirmation. Personal lodging is nine nights from 19–27 March. Budget target: **₹95,000 including ₹10,000 contingency**, with ₹0 for paid attraction entries. Costs remain estimates.

## City plan and rhythm

- **Madrid, 19–22 March (3 nights):** Arrival walk through Puerta del Sol, Plaza Mayor, and Plaza de Oriente. On 20 March, take a reserved return train to Toledo for historic lanes, the Jewish Quarter, Tagus views, and San Martín bridge. On 21 March, combine Retiro Park, Paseo del Prado exteriors, central boulevards, and Temple of Debod gardens.
- **Seville, 22–24 March (2 nights):** Keep 22 March for transfer and check-in. On 23 March, visit María Luisa Park and Plaza de España, rest in the afternoon, and optionally watch one Holy Week procession from a public point with a clear exit. Check routes and barriers that day.
- **Lisbon, 24–28 March (4 nights):** Keep arrival light. Walk Baixa, Chiado, and the riverfront on 25 March; explore Alfama and Graça viewpoints on Good Friday, 26 March; take the train to Sintra on 27 March for the old town and marked Santa Maria public trail. Stay outside ticketed monument grounds. Fly home on 28 March, subject to confirmation.

## Personal budget

| Expense | Estimate |
|---|---:|
| Lodging (9 dorm/hostel nights) | ₹36,000 |
| Intercity transport including Toledo and baggage | ₹18,000 |
| Local transit and airport transfers | ₹7,000 |
| Food and water | ₹18,000 |
| Paid attraction entries | ₹0 |
| Insurance, data, essentials | ₹6,000 |
| Contingency | ₹10,000 |
| **Planning total** | **₹95,000** |

This is a target, not a live quote basket. Seville Holy Week lodging and the eventual Madrid–Seville transfer are the main uncertainties. If the total approaches ₹1,00,000, revise the route or budget before booking.

## Coverage and registration checks

- Confirm the assumed company hotel covers the night of 18 March and checks out on 19 March.
- Maintainer Summit attendance requires KubeCon registration, eligibility, and approved separate registration.
- Confirm the company-sponsored Lisbon return flight is reissued for 28 March.
- Personal lodging assumes Madrid 19–22 March, Seville 22–24 March, and Lisbon 24–28 March.
- No paid sightseeing entries are planned; transit, meals, lodging, insurance, and data remain paid costs.

## Daily itinerary
## 2027-03-13 — Arrive in Barcelona
- **ID:** day-01
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Arrive from India, get to the accommodation, recover from the overnight flight, and keep the day deliberately light.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/ | checked: 2026-12-12 | note: Conference arrival anchor; flight itself is not selected.

### Flexible — Land, collect bags, and reach the accommodation
- **ID:** arrive-barcelona
- **Place:** Barcelona–El Prat Airport (BCN) → chosen accommodation
- **Directions:** After immigration and baggage claim, use the airport's official transport signs. Choose the train/metro/bus/taxi route only after the hotel area is confirmed; do not buy a city pass before checking the airport leg.
- **Duration:** Allow 2–3 h from landing through airport exit and hotel arrival; flight time not selected.
- **Buffer:** Keep the rest of the day unscheduled.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://www.aena.es/en/josep-tarradellas-barcelona-el-prat.html | checked: 2026-12-12 | note: Official airport information; choose the route after hotel booking.
- **Fallback:** If delayed or exhausted, take an official taxi from the signed rank and message the accommodation through its official channel.
- **Accessibility:** Confirm luggage storage, lift access, and late check-in with the selected property before booking.
- **Image query:** Barcelona El Prat airport arrival and city
- **Notes:** Do not plan a timed attraction on arrival day.

### Flexible — Check in, eat nearby, and rest
- **ID:** barcelona-reset
- **Place:** Accommodation near Fira Gran Via or a direct Metro connection
- **Directions:** Check in, confirm the route to Fira Gran Via for the next morning, and buy water/snacks from a nearby supermarket.
- **Duration:** Easy evening only.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Stay in if the inbound journey runs late.
- **Image query:** Barcelona neighborhood evening tapas
- **Notes:** Accommodation address is still undecided.

## 2027-03-14 — CNCF Maintainer Summit
- **ID:** day-02
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Attend the CNCF Maintainer Summit at Fira Gran Via. Check the published agenda and registration approval before travel; fit KubeCon badge pickup around the Summit only if the schedule permits.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/features-add-ons/maintainer-summit/ | checked: 2026-12-12 | recheck: 2027-01-07 | note: Official event date, venue, eligibility and separate registration requirements.

### Flexible — Attend the CNCF Maintainer Summit
- **ID:** maintainer-summit-session
- **Place:** Fira Gran Via | North Access
- **Address:** Carrer del Foc, 37, 08038 Barcelona
- **Directions:** Travel from the company hotel using the official event map and live transit directions. Follow North Access signage and keep Summit registration approval and KubeCon confirmation available.
- **Duration:** Follow the official schedule; exact session times are pending publication.
- **Buffer:** Keep this day free of sightseeing and other timed activities.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/features-add-ons/maintainer-summit/ | checked: 2026-12-12 | recheck: 2027-01-07 | note: Summit is not general admission; KubeCon registration and approved Summit registration are required.
- **Fallback:** If Summit registration is denied, attend KubeCon badge pickup and use the official KubeCon schedule for Sunday programming.
- **Image query:** CNCF Maintainer Summit Barcelona Fira Gran Via
- **Notes:** Current official page lists the event for 14 March; schedule announcement is 6 January 2027. Summit costs are treated as company/KubeCon expenses, not personal-budget items.

### Flexible — Pick up the KubeCon badge if timing allows
- **ID:** kubecon-badge-pickup
- **Place:** KubeCon registration, Fira Gran Via North Access 0
- **Directions:** Check the official event schedule on the day. If the Summit conflicts, pick up the badge on Monday 15 March from the listed registration desk.
- **Duration:** Allow 1–2 h including queue and transit.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-12 | recheck: 2027-03-01 | note: Badge pickup is listed Sunday 08:30–18:00 and Monday from 07:30.
- **Fallback:** Collect the badge on Monday morning before co-located sessions.
- **Image query:** Fira Gran Via Barcelona conference registration
- **Notes:** Do not miss the Summit session to collect a badge early.

## 2027-03-15 — KubeCon co-located event day
- **ID:** day-03
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Keep the day for KubeCon co-located events and professional networking; do not schedule a cross-city excursion.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/faq/ | checked: 2026-12-12 | note: 15 March is pre-event/co-located programming.

### Flexible — Attend selected co-located event or conference programming
- **ID:** kubecon-colocated-day
- **Place:** Fira Gran Via
- **Address:** Avinguda Joan Carles I, 64, 08908 L'Hospitalet de Llobregat, Barcelona
- **Directions:** Follow the event-app route from the hotel. Check that the conference pass covers the selected co-located event; some events may require separate access.
- **Duration:** Most of the day; follow the published session schedule.
- **Buffer:** Keep 30 min for venue entry and room changes.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-12 | recheck: 2027-03-01 | note: Session details are published; personal selection/registration is not captured.
- **Fallback:** If a co-located event is full or not included in the pass, use the KubeCon schedule for an available session or community event.
- **Image query:** KubeCon technology conference Barcelona
- **Notes:** 15 March includes multiple co-located events; confirm whether the desired event needs an add-on.

## 2027-03-16 — KubeCon main conference, day 1
- **ID:** day-04
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Attend the main conference and keep the evening local to the venue or hotel.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/faq/ | checked: 2026-12-12 | note: Main conference is 16–18 March.

### Flexible — Attend the conference and follow the personal session agenda
- **ID:** kubecon-main-day-1
- **Place:** Fira Gran Via
- **Directions:** Follow the official schedule in the event app; pin only sessions with confirmed room and time. Eat on-site or nearby to avoid losing time to cross-city travel.
- **Duration:** Full conference day; exact personal agenda TBD.
- **Buffer:** Leave time between sessions and for venue exit.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-12 | recheck: 2027-03-01 | note: Official live schedule; session choices remain open.
- **Fallback:** If a room is full, choose a streamed/recorded session or another nearby track.
- **Image query:** Barcelona conference hall technology event
- **Notes:** No sightseeing appointment is scheduled.

## 2027-03-17 — KubeCon main conference, day 2
- **ID:** day-05
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Continue the conference; keep dinner and networking flexible.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-12 | note: Official schedule.

### Flexible — Attend the conference and follow the personal session agenda
- **ID:** kubecon-main-day-2
- **Place:** Fira Gran Via
- **Directions:** Use the event app for live room changes. Plan a seated break and charge the phone before leaving the hotel.
- **Duration:** Full conference day; exact personal agenda TBD.
- **Buffer:** Allow time to move between halls.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Fallback:** If the venue is crowded, prioritize preselected talks and use the official session recordings where available.
- **Image query:** KubeCon Barcelona conference expo hall
- **Notes:** Keep the evening nearby; do not add a timed attraction.

## 2027-03-18 — KubeCon main conference, final day
- **ID:** day-06
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Finish the conference, pack for the next day's train to Madrid, and keep the evening restful.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/faq/ | checked: 2026-12-12 | note: Main conference ends 18 March.

### Flexible — Attend final conference sessions
- **ID:** kubecon-main-day-3
- **Place:** Fira Gran Via
- **Directions:** Follow the live agenda and keep the hotel check-out/next-day train details available offline.
- **Duration:** Conference programme; finish time TBD.
- **Buffer:** Return to the hotel before late evening to pack.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Fallback:** If conference sessions run late, skip the optional walk and focus on packing and rest.
- **Image query:** KubeCon Barcelona final day conference
- **Notes:** Barcelona–Madrid is the next day's transfer; confirm the train time and station route before departure.

### Flexible — Optional open-air walk around Plaça d'Espanya and Montjuïc
- **ID:** barcelona-montjuic-walk
- **Place:** Plaça d'Espanya → Montjuïc public gardens/viewpoints
- **Directions:** Do this only if conference sessions finish early and energy allows. Take local transit to Plaça d'Espanya, then follow the signed pedestrian route into the public gardens/viewpoints. Check current opening/access notices and return transit before leaving; skip cable cars, museums, and ticketed venues.
- **Duration:** 1–2 h; optional.
- **Buffer:** Leave enough time to return, pack, and rest before the Madrid transfer.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.barcelona.cat/en/what-to-do-in-bcn/montjuic-park | checked: 2026-12-12 | note: Barcelona City Council describes Montjuïc as a public park area; current access and transit should be checked on the day.
- **Fallback:** Skip the walk if the conference runs late, it is raining, or you are tired; pack and rest instead.
- **Image query:** Barcelona Montjuïc gardens Plaça d'Espanya
- **Notes:** Any local-transit fare is covered by the local-transit budget; the walk itself is free.

### Flexible — Pack and prepare for the Madrid transfer
- **ID:** prepare-valencia
- **Place:** Barcelona accommodation
- **Directions:** Check the Barcelona Sants departure time, station arrival buffer, luggage policy, and Madrid accommodation check-in. Save the train ticket and hotel address offline.
- **Duration:** 30–45 min.
- **Buffer:** Target at least 30 min at Barcelona Sants on 19 March.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Ask the hotel about luggage storage if the train departs before check-out.
- **Image query:** Barcelona Sants railway station departures

## 2027-03-19 — Barcelona to Madrid
- **ID:** day-07
- **City:** Madrid
- **Timezone:** Europe/Madrid
- **Summary:** Check out, take a direct train to Madrid, and do a short centre walk if energy allows.
- **Source:** https://www.renfe.com/es/es/inspirate/rutas/barcelona-madrid | checked: 2026-12-14 | recheck: 2027-02-15 | note: Verify exact service.

### Flexible — Barcelona Sants to Madrid Atocha
- **ID:** train-barcelona-madrid
- **Place:** Barcelona accommodation → Barcelona Sants → Madrid Puerta de Atocha
- **Image query:** Barcelona Madrid intercity train
- **Directions:** Confirm hotel checkout; travel to Sants with station buffer; take a direct train; save the ticket offline; from Atocha use current Metro/bus or official taxi directions to the confirmed dorm.
- **Duration:** About 3 h on current services, plus station transfers.
- **Buffer:** Choose a departure reaching Madrid by mid-afternoon.
- **Booking status:** researched
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://www.renfe.com/es/es/inspirate/rutas/barcelona-madrid | checked: 2026-12-14 | recheck: 2027-02-15 | note: Confirm operator, fare, and baggage.
- **Fallback:** Follow operator rebooking instructions; contact the stay if delayed.
- **Accessibility:** Request boarding assistance if needed.

### Flexible — Sol, Plaza Mayor, and Plaza de Oriente
- **ID:** madrid-arrival-evening
- **Place:** Puerta del Sol → Plaza Mayor → Plaza de Oriente
- **Image query:** Madrid Plaza Mayor Plaza de Oriente
- **Directions:** Check in; walk to Sol, Plaza Mayor, then Plaza de Oriente. View the Royal Palace and Almudena Cathedral from the public square only.
- **Duration:** 1.5–2.5 h, optional.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.esmadrid.com/en/madrid-waiting-discovered | checked: 2026-12-14 | note: Official historic-centre guide.
- **Fallback:** Rest and eat nearby if tired.
- **Accessibility:** Uneven paving in places; use transit to shorten the loop.

## 2027-03-20 — Toledo historic centre and river views
- **ID:** day-08
- **City:** Toledo
- **Timezone:** Europe/Madrid
- **Summary:** Reserved return train from Madrid; public old-town lanes, river views, and bridges only.
- **Source:** https://www.renfe.com/es/es/inspirate/rutas/madrid-toledo | checked: 2026-12-14 | recheck: 2027-02-15 | note: Reserve both directions.

### Flexible — Madrid Atocha to Toledo
- **ID:** train-madrid-toledo
- **Place:** Madrid Puerta de Atocha → Toledo station
- **Image query:** Madrid Toledo Avant train
- **Directions:** Reserve both Avant train directions; reach Atocha 30 minutes early. At Toledo station use bus 5, 511, 61, or 62 to Zocodover; carry small cash because card/mobile payment is currently unavailable on the buses.
- **Duration:** About 30–35 min each way currently, plus station transfers.
- **Buffer:** Arrive at Atocha at least 30 minutes early.
- **Booking status:** researched
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://turismo.toledo.es/prepara-tu-viaje/como-llegar.html | checked: 2026-12-14 | note: Verify fare, route, and payment rule before travel.
- **Fallback:** Taxi rank at station if bus is delayed.
- **Accessibility:** Bus/taxi avoids the steep station climb; old town remains hilly.

### Flexible — Toledo old-town loop
- **ID:** toledo-old-town-walk
- **Place:** Zocodover → Cathedral square exterior → Jewish Quarter → San Martín bridge → Zocodover
- **Image query:** Toledo old town Tagus San Martin bridge
- **Directions:** Walk through the old lanes to the Cathedral square exterior; continue through the Jewish Quarter toward San Martín bridge and Tagus views; return to Zocodover using an offline map. Do not enter ticketed sites.
- **Duration:** 4–5 h with meal/rest breaks.
- **Buffer:** Turn back toward Zocodover 60 minutes before the return train.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://whc.unesco.org/en/list/379 | checked: 2026-12-14 | note: Historic-city reference; route uses public streets.
- **Fallback:** Shorten to the centre and return by bus/taxi.
- **Accessibility:** Steep slopes, stairs, and cobblestones.

### Flexible — Return to Madrid
- **ID:** toledo-return-to-madrid
- **Place:** Zocodover → Toledo station → Madrid Atocha
- **Directions:** Take a city bus or taxi; reach the station 30 minutes before the reserved train; check the board and keep the ticket ready.
- **Duration:** Allow 20–30 minutes for station access plus train time.
- **Buffer:** Do not book the last train.
- **Booking status:** researched
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://www.renfe.com/es/es/inspirate/rutas/madrid-toledo | checked: 2026-12-14 | note: Confirm the return service.
- **Fallback:** Taxi if bus is delayed; follow Renfe disruption instructions.

## 2027-03-21 — Madrid parks, boulevards, and sunset
- **ID:** day-09
- **City:** Madrid
- **Timezone:** Europe/Madrid
- **Summary:** Retiro and Paseo del Prado, then central boulevards and a public sunset viewpoint.
- **Source:** https://www.esmadrid.com/sites/default/files/parks_and_gardens_madrid.pdf | checked: 2026-12-14 | note: Official park guide.

### 09:30–13:00 — Retiro and Paseo del Prado
- **ID:** madrid-prado-retiro-walk
- **Place:** Atocha → Paseo del Prado → El Retiro Park
- **Image query:** Madrid Retiro Park Paseo del Prado
- **Directions:** Travel to Atocha or Paseo del Prado; walk the public boulevard; enter Retiro through a public gate and explore the lake and central paths. See Crystal Palace from outside only and check access notices.
- **Duration:** 3–3.5 h with breaks.
- **Buffer:** Leave time for lunch and rest before the afternoon.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.esmadrid.com/sites/default/files/parks_and_gardens_madrid.pdf | checked: 2026-12-14 | note: Public park; verify access/weather.
- **Fallback:** Shorten to the lake/main paths in rain.
- **Accessibility:** Park is large; use transit to reduce walking.
- **Notes:** No museum admission.

### 15:00–18:00 — Cibeles, Gran Vía, and Plaza de España
- **ID:** madrid-neighborhood-evening
- **Place:** Cibeles → Gran Vía → Plaza de España
- **Image query:** Madrid Gran Via Plaza de España
- **Directions:** Walk north from Cibeles along the central boulevards; stop for a break on Gran Vía; finish at Plaza de España; use Metro for any tiring segment.
- **Duration:** 2–3 h.
- **Buffer:** Keep the sunset stop optional.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.esmadrid.com/en/mira-madrid | checked: 2026-12-14 | note: Official public-space guide.
- **Fallback:** Choose either Gran Vía or Plaza de España if tired.
- **Accessibility:** Expect crowds and crossings.

### Flexible — Temple of Debod gardens at sunset
- **ID:** madrid-debod-sunset
- **Place:** Temple of Debod gardens and public viewpoint
- **Image query:** Temple of Debod Madrid sunset
- **Directions:** Check access and sunset time; use the public gardens for skyline views, without relying on temple interior access.
- **Duration:** 45–75 min.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.esmadrid.com/en/have-your-phone-ready | checked: 2026-12-14 | note: Official viewpoint guide.
- **Fallback:** Choose a nearby public plaza if weather/access is poor.
- **Accessibility:** Sloped paths.

## 2027-03-22 — Madrid to Seville
- **ID:** day-10
- **City:** Seville
- **Timezone:** Europe/Madrid
- **Summary:** Transfer/check-in day. Take rail only if the corridor is operating reliably; otherwise use a direct coach.
- **Source:** https://www.adif.es/viajeros/estado-de-la-red/-/categories/53897338?p_r_p_categoryId=53897338&resetCur=true | checked: 2026-12-14 | recheck: 2027-03-01 | note: Rail interruption reported 12 December; March status unknown.

### Flexible — Madrid to Seville transfer
- **ID:** madrid-sevilla-transfer
- **Place:** Madrid stay → confirmed departure station → Seville stay
- **Image query:** Madrid Seville train or coach
- **Directions:** Recheck Adif and operator schedules before booking. Compare direct train with daytime coach; confirm ticketed stations and arrival point; save ticket and lodging address offline; check in and rest.
- **Duration:** TBD; reserve the full day.
- **Buffer:** Choose daytime travel with a comfortable check-in window.
- **Booking status:** researched
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://www.adif.es/viajeros/estado-de-la-red/-/categories/53897338?p_r_p_categoryId=53897338&resetCur=true | checked: 2026-12-14 | recheck: 2027-03-01 | note: Coach fallback if rail is unreliable.
- **Fallback:** Direct daytime coach; no timed sightseeing today.
- **Accessibility:** Confirm station access/boarding assistance.
- **Notes:** Main route uncertainty.

### Flexible — Short riverfront orientation walk
- **ID:** sevilla-arrival-walk
- **Place:** Seville stay → nearby Guadalquivir riverfront or Triana bridge
- **Image query:** Seville Triana bridge riverfront
- **Directions:** After check-in choose the nearest flat public route; avoid procession barriers and return before dark.
- **Duration:** 45–90 min, optional.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Rest if the transfer runs late.
- **Accessibility:** Choose level paths and avoid crowds.

## 2027-03-23 — Seville parks and Holy Week
- **ID:** day-11
- **City:** Seville
- **Timezone:** Europe/Madrid
- **Summary:** Visit the public park and plaza, rest, and optionally watch one public Semana Santa procession.
- **Source:** https://visitasevilla.es/en/holy-week-in-seville/ | checked: 2026-12-14 | recheck: 2027-03-07 | note: Holy Week dates 21–28 March; check daily routes.

### 09:30–12:30 — María Luisa Park and Plaza de España
- **ID:** sevilla-maria-luisa-plaza-espana
- **Place:** María Luisa Park → Plaza de España → Plaza de América
- **Image query:** Seville Maria Luisa Park Plaza de España
- **Directions:** Walk the park paths to Plaza de España; see the tiled bridges and arcades from public areas; continue to Plaza de América only if energy allows.
- **Duration:** 2.5–3 h.
- **Buffer:** Leave early afternoon for lunch and rest.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://visitasevilla.es/en/maria-luisa-park/ | checked: 2026-12-14 | note: Park is listed as free; check special closures.
- **Fallback:** Use another open public square if park is closed.
- **Accessibility:** Mostly level paths; uneven areas possible.
- **Notes:** No paid interiors, rides, or boat trips.

### Flexible — Optional public Holy Week procession
- **ID:** sevilla-procession-view
- **Place:** Public viewing point chosen from the official daily route
- **Image query:** Seville Semana Santa procession
- **Directions:** Check official route/crowd notices; choose one spot with an exit street; arrive early; watch one procession pass and leave rather than following it through the centre.
- **Duration:** 1–2 h maximum.
- **Buffer:** Keep the afternoon free and return before late-night congestion.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://visitasevilla.es/en/holy-week-in-seville/ | checked: 2026-12-14 | recheck: 2027-03-07 | note: Public event; route/time vary.
- **Fallback:** Skip viewing and dine away from the route.
- **Accessibility:** Dense standing crowds and blocked crossings; leave if uncomfortable.
- **Notes:** Free from public streets; expect crowding and disruptions.

## 2027-03-24 — Seville to Lisbon
- **ID:** day-12
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** Direct daytime coach to Lisbon; no timed activity after arrival.
- **Source:** https://www.alsa.com/en/coach/seville-lisbon | checked: 2026-12-14 | recheck: 2027-03-01 | note: Check date-specific timetable/stations.

### Flexible — Seville to Lisbon coach
- **ID:** coach-sevilla-lisbon
- **Place:** Seville stay → ticketed bus station → Lisbon arrival station → Lisbon stay
- **Image query:** Seville Lisbon coach journey
- **Directions:** Confirm which Seville station the ticket uses; confirm Lisbon arrival point and onward route; arrive 30 minutes early; keep ticket and travel ID ready; follow official transit/taxi signs on arrival.
- **Duration:** Several hours; confirm exact trip.
- **Buffer:** Choose a daylight arrival and avoid the late-night service.
- **Booking status:** researched
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://www.alsa.com/en/coach/seville-lisbon | checked: 2026-12-14 | recheck: 2027-03-01 | note: Verify stops, schedule, baggage, fare.
- **Fallback:** Compare another daytime direct service or adjust the Seville stay.
- **Accessibility:** Request adapted seating in advance if required.
- **Notes:** No planned activity after the coach.

### Flexible — Baixa and Praça do Comércio orientation
- **ID:** lisbon-arrival-walk
- **Place:** Lisbon stay → Baixa → Praça do Comércio
- **Image query:** Lisbon Baixa Praça do Comercio riverfront
- **Directions:** Check in; walk the mostly flat Baixa streets to the Tagus; leave Alfama hills for another day.
- **Duration:** 1–1.5 h, optional.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Rest and eat nearby if late.
- **Accessibility:** Flatter than Alfama; cobbles and crossings.

## 2027-03-25 — Baixa, Chiado, and the Tagus
- **ID:** day-13
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** Explore the central streets and riverfront; add one public viewpoint.
- **Source:** https://www.visitportugal.com/en/destinos/lisboa/73775 | checked: 2026-12-14 | note: Official Lisbon visitor guide.

### 09:30–12:30 — Rossio to Praça do Comércio
- **ID:** lisbon-baixa-riverfront
- **Place:** Rossio → Rua Augusta → Praça do Comércio → Tagus riverfront
- **Image query:** Lisbon Rossio Rua Augusta Praça do Comercio
- **Directions:** Walk down Rua Augusta from Rossio to Praça do Comércio; continue to the public riverfront; return through Baixa for lunch.
- **Duration:** 2.5–3 h with breaks.
- **Buffer:** Leave afternoon flexible.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.visitportugal.com/en/destinos/lisboa/73775 | checked: 2026-12-14 | note: Public streets and riverfront.
- **Fallback:** Shorten to Rossio and the square.
- **Accessibility:** Mostly level, with cobbles and busy crossings.

### 15:00–18:00 — Chiado and São Pedro de Alcântara
- **ID:** lisbon-chiado-viewpoint
- **Place:** Chiado → Largo do Carmo exterior → Miradouro de São Pedro de Alcântara
- **Image query:** Lisbon Chiado Sao Pedro de Alcantara viewpoint
- **Directions:** Walk uphill from Baixa through Chiado to the public viewpoint; return on foot or use transit for the steep stretch.
- **Duration:** 2–3 h.
- **Buffer:** Return before dinner.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.visitportugal.com/en/destinos/lisboa/73775 | checked: 2026-12-14 | note: Official central district/viewpoint guide.
- **Fallback:** Stay in Chiado if the climb is tiring.
- **Accessibility:** Hilly route.

## 2027-03-26 — Alfama and Graça on Good Friday
- **ID:** day-14
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** Flexible outdoor day through Alfama and Graça viewpoints; check holiday transport and food options.
- **Source:** https://ais.nav.pt/wp-content/uploads/AIS_Files/eVFR_Current/eVFR_Online/LP_Amdt_2025_015_en.pdf#page=30 | checked: 2026-12-14 | note: Good Friday is 26 March 2027.

### 09:30–12:30 — Alfama and Santa Luzia/Portas do Sol
- **ID:** lisbon-alfama-viewpoints
- **Place:** Lower Alfama → Miradouro de Santa Luzia → Miradouro das Portas do Sol
- **Image query:** Lisbon Alfama Santa Luzia Portas do Sol
- **Directions:** Check holiday transit; walk or ride to lower Alfama; follow public lanes uphill to both viewpoints; return downhill without entering ticketed monuments.
- **Duration:** 2.5–3 h.
- **Buffer:** Long lunch break; keep afternoon flexible.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.visitportugal.com/en/destinos/lisboa/73775 | checked: 2026-12-14 | note: Official guide to Alfama and viewpoints.
- **Fallback:** Return downhill to Baixa if crowded or tiring.
- **Accessibility:** Steep hills, steps, cobbles; use transit uphill.
- **Notes:** Check restaurant openings.

### 15:00–17:30 — Graça viewpoints
- **ID:** lisbon-graca-senhora-monte
- **Place:** Graça → Miradouro da Graça → Miradouro da Senhora do Monte
- **Image query:** Lisbon Graca Senhora do Monte panorama
- **Directions:** Use transit to reach upper Graça; walk between public viewpoints; choose one if crowded or wet; return before evening.
- **Duration:** 1.5–2.5 h.
- **Buffer:** Keep dinner near the stay.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://www.visitportugal.com/en/destinos/lisboa/73775 | checked: 2026-12-14 | note: Official guide lists both viewpoints.
- **Fallback:** Skip the second viewpoint and return by transit.
- **Accessibility:** Hilly streets; optional.

## 2027-03-27 — Sintra historic centre and public trail
- **ID:** day-15
- **City:** Sintra
- **Timezone:** Europe/Lisbon
- **Summary:** Train day trip for the historic centre and marked Santa Maria public trail; do not enter paid grounds.
- **Source:** https://visitsintra.travel/en/discover/active-sintra/land-sports/hiking/green-walk | checked: 2026-12-14 | note: Verify trail weather and closures.

### Flexible — Lisbon to Sintra by CP train
- **ID:** train-lisbon-sintra
- **Place:** Lisbon stay → Rossio, Oriente, or Entrecampos → Sintra station
- **Image query:** Lisbon Sintra commuter train
- **Directions:** Check CP Sintra Line timetable; use the nearest station; buy/validate the right local ticket; save the return trip; walk from Sintra station toward the historic centre.
- **Duration:** About 40 min from Rossio on current services; verify.
- **Buffer:** Leave in the morning and do not rely on the last return.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** TBD
- **Source:** https://www.cp.pt/info/w/sintra-line | checked: 2026-12-14 | note: Check Easter timetable/ticket validation.
- **Fallback:** If rail is disrupted or trails unsafe, stay in Lisbon.
- **Accessibility:** Train is straightforward; town paths are hilly.

### 10:00–13:00 — Sintra historic centre and Santa Maria trail
- **ID:** sintra-town-santa-maria-walk
- **Place:** Station → historic centre → Santa Maria trail → Fonte da Sabuga → Parque da Liberdade
- **Image query:** Sintra old town Santa Maria trail forest
- **Directions:** Walk to the historic centre; follow the marked public circular trail; remain on public streets/trails and outside ticket-controlled palace grounds.
- **Duration:** 2.5–3 h including station walk and stops.
- **Buffer:** Decide at lunch whether to continue or return.
- **Booking status:** researched
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://visitsintra.travel/en/discover/active-sintra/land-sports/hiking/green-walk | checked: 2026-12-14 | note: Official route is about 1.9 km; check access.
- **Fallback:** Stay in the town centre if trail is wet/closed.
- **Accessibility:** Short but sloped/uneven; grippy shoes recommended.
- **Notes:** Transit and meals still cost money; no monument admission planned.

### 14:00–16:30 — Lunch, town loop, and return
- **ID:** sintra-town-return
- **Place:** Sintra historic centre → station → Lisbon
- **Directions:** Have lunch in town; take a short public-street loop; check the live board and return to Lisbon with time to pack.
- **Duration:** 2–2.5 h including rail return.
- **Buffer:** Return early before flight day.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Skip the town loop and return earlier if tired or weather changes.
- **Accessibility:** Avoid steep mountain roads.

## 2027-03-28 — Lisbon to Mumbai
- **ID:** day-16
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** Check out and take the assumed company-sponsored return flight; verify date change, airport route, and clock change.
- **Source:** https://www.timeanddate.com/time/change/portugal/lisbon?year=2027 | checked: 2026-12-14 | note: Portugal changes clocks on this date.

### Flexible — Transfer to Lisbon Airport
- **ID:** depart-lisbon
- **Place:** Lisbon stay → Humberto Delgado Airport (LIS)
- **Image query:** Lisbon airport departure
- **Directions:** Confirm reissued ticket, terminal, baggage rules, and check-out; check airport transit the evening before; allow a generous international check-in buffer; follow the local time on the ticket.
- **Duration:** At least 3 h at airport plus transfer.
- **Buffer:** Extra time for Easter Sunday schedules and daylight-saving change.
- **Booking status:** proposed
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://www.timeanddate.com/time/change/portugal/lisbon?year=2027 | checked: 2026-12-14 | note: Recheck transit and ticket local time.
- **Fallback:** Official taxi if public transport is disrupted.
- **Accessibility:** Request airport assistance if needed.
- **Notes:** Company return ticket date change is unconfirmed.
