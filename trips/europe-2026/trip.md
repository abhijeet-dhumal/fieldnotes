---
schema_version: 1
trip_id: europe-2026
title: Europe-2026
purpose: Attend KubeCon Europe and visit Amsterdam, Brussels, Bruges, and Paris.
status: completed
site_visibility: public
historical_outcome: completed
created: 2026-02-24
updated: 2026-12-12
travellers:
- id: primary
  home_city: Pune
  home_country: IN
trip_window:
  start_date: 2026-03-20
  end_date: 2026-04-05
  timezone: Europe/Amsterdam
stops:
- id: amsterdam
  name: Amsterdam
  country: NL
  purpose: KubeCon EU and tourism
  arrival_date: 2026-03-21
  departure_date: 2026-03-27
  status: researched
- id: brussels
  name: Brussels
  country: BE
  purpose: City visit and base for Bruges day trip
  arrival_date: 2026-03-27
  departure_date: 2026-03-29
  status: researched
- id: bruges
  name: Bruges
  country: BE
  purpose: Day trip
  arrival_date: 2026-03-28
  departure_date: 2026-03-28
  status: researched
- id: paris
  name: Paris
  country: FR
  purpose: Tourism and return flight
  arrival_date: 2026-03-29
  departure_date: 2026-04-04
  status: researched
conference:
  name: KubeCon + CloudNativeCon Europe 2026
  start_date: 2026-03-22
  end_date: 2026-03-26
  city: Amsterdam
  country: NL
  status: researched
  sources:
  - url: file:../../2_reference/02_KUBECON_SESSIONS.md
    checked_at: 2026-12-12
    note: Preserved local trip notes; archived details were not independently rechecked.
transport_legs:
- id: flixbus-amsterdam-brussels
  mode: Coach
  origin: Amsterdam Sloterdijk
  destination: Brussels-North station
  provider: FlixBus
  departure: '2026-03-27T17:30:00+01:00'
  arrival: '2026-03-27T20:15:00+01:00'
  status: booked
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Confirmed-booking entry; private locator omitted.
- id: flixbus-brussels-paris
  mode: Coach
  origin: Brussels South (Gare du Midi)
  destination: Paris Bercy Seine
  provider: FlixBus
  departure: '2026-03-29T11:40:00+02:00'
  arrival: '2026-03-29T16:00:00+02:00'
  status: booked
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Confirmed-booking entry; private locator omitted.
stays:
- id: stay-amsterdam-hampton
  name: Hampton by Hilton Amsterdam / Arena Boulevard
  city: Amsterdam
  address: Hoekenrode 1, 1102 BR Amsterdam
  check_in: 2026-03-21
  check_out: 2026-03-27
  status: booked
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Dated confirmed-booking entry; payment and confirmation details omitted.
- id: stay-brussels-meininger
  name: MEININGER Bruxelles Gare du Midi
  city: Brussels
  address: 101 Rue Bara, Brussels
  check_in: 2026-03-27
  check_out: 2026-03-29
  status: booked
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Dated confirmed-booking entry; private locator omitted.
- id: stay-paris-st-christophers
  name: St Christopher's Inn Paris - Gare du Nord
  city: Paris
  address: 5 Rue de Dunkerque, 75010 Paris
  check_in: 2026-03-29
  check_out: 2026-04-04
  status: booked
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Dated confirmed-booking entry; private locator omitted.
activities:
- id: keukenhof
  name: Keukenhof + Bus 852 ticket
  date: 2026-03-27
  start_time: '09:00'
  timezone: Europe/Amsterdam
  place: Europaplein → Keukenhof Gardens
  city: Lisse
  address: Stationsweg 166A, 2161 AM Lisse, Netherlands
  status: booked
  booking_required: true
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Confirmed attraction entry; private order reference omitted.
- id: montparnasse
  name: Montparnasse Tower sunset ticket
  date: 2026-03-30
  start_time: '18:00'
  timezone: Europe/Paris
  place: Tour Montparnasse
  city: Paris
  address: 33 Avenue du Maine, 75015 Paris, France
  status: booked
  booking_required: true
  sources:
  - url: file:../../1_prep/03_BOOKINGS.md
    checked_at: 2026-12-12
    note: Confirmed attraction entry; private ticket references omitted.
tasks: []
budget:
  base_currency: INR
  target_total: null
  entries: []
open_questions:
- The source files disagree about the trip duration and contain stale/incomplete checklist
  statuses.
notes:
- Original documents remain in the project root folders and exports folder.
- This record summarizes the route and dates; it intentionally omits booking locators
  and personal document details.
- Stay dates use the specific confirmed-booking entries; the broader accommodation summary contains conflicting older night counts.
---

# Europe-2026

## Trip overview

See the structured trip facts in the frontmatter and the daily execution plan below.

## Daily itinerary

## 2026-03-20 — Depart for Mumbai
- **ID:** day-00
- **City:** Pune → Mumbai
- **Timezone:** Asia/Kolkata
- **Summary:** Finish preparations, travel to the airport, and prepare for the overnight international flight.

### 18:30 — Taxi from Pune to Mumbai airport
- **ID:** taxi-to-mumbai
- **Place:** Pune → Mumbai
- **Address:** TBD
- **Directions:** Book an outstation taxi from home in Pune to Mumbai airport Terminal 2. Confirm pickup and live traffic before departure.
- **Duration:** 3–3.5 h; approx. 150 km
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 3500 INR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar estimate: about ₹3,500. Keep the trip receipt if reimbursement applies.

### 22:00 — Arrive at Mumbai airport
- **ID:** airport-arrival
- **Place:** Mumbai airport
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Check in for the overnight flight to Amsterdam via Zürich.


## 2026-03-21 — Arrive and visit Zaanse Schans
- **ID:** day-01
- **City:** Amsterdam
- **Timezone:** Europe/Amsterdam
- **Summary:** Arrive in Amsterdam, transfer into the city, visit the windmills, then check in and rest.

### 09:00 — Arrive at Schiphol
- **ID:** land-amsterdam
- **Place:** Amsterdam Airport Schiphol
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Complete immigration and collect checked baggage. Follow airport signs to Schiphol Plaza for breakfast, SIM setup, and onward travel.

### 10:45–12:15 — Train and metro to the hotel; leave luggage
- **ID:** hotel-transfer
- **Place:** Schiphol → Amsterdam hotel
- **Address:** Hoekenrode 1, 1102 BR Amsterdam
- **Directions:**
  1. From Arrivals, follow Trains / NS signs through Schiphol Plaza and go down to the platforms.
  2. Take an NS train to Amsterdam Zuid (about 7 min); tap in and out with a contactless card.
  3. Follow the red Metro signs and take Metro 52 to Bijlmer Arena.
  4. Walk about 3 min from Bijlmer Arena to the Hampton hotel.
- **Duration:** About 45–60 min including transfers
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 5.6 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar estimate for the train: about €5.60. Leave luggage at the hotel before sightseeing.

### 13:00–15:00 — Visit Zaanse Schans
- **ID:** zaanse-schans
- **Place:** Zaanse Schans
- **Address:** TBD
- **Directions:** From Bijlmer Arena, take Metro 54 to Amsterdam Centraal. Transfer to an NS train toward Zaandijk Zaanse Schans; check the live board for the platform. From Zaandijk station, follow signs toward the village.
- **Duration:** About 2 h on site, plus transit
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The open-air village visit is free. Optional paid windmill or museum entries are not included.

### 15:45 — Hotel check-in and rest
- **ID:** rest-after-travel
- **Place:** Amsterdam
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Check in at Hampton by Hilton Amsterdam / Arena Boulevard, shower, and rest after the overnight flight. The calendar suggests a short nap and an early night.


## 2026-03-22 — Badge pickup and talk preparation
- **ID:** day-02
- **City:** Amsterdam
- **Timezone:** Europe/Amsterdam
- **Summary:** Pick up the conference badge, rest, and prepare the speaker presentation.

### 08:30–12:00 — GVB pass and KubeCon badge pickup
- **ID:** badge-pickup
- **Place:** RAI Amsterdam
- **Address:** RAI Amsterdam, Europaplein 24, 1078 GZ Amsterdam
- **Directions:** Take Metro 50 from Bijlmer Arena toward Isolatorweg and exit at RAI (about 8 min, 4 stops). Follow RAI / Europaplein signs to the Registration Hall.
- **Duration:** Badge pickup 09:20–10:00; venue recon 10:00–11:30
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 42 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The GVB 5-day pass is listed at €42 and is valid March 22–26 for GVB metro, tram, and bus; it does not cover NS trains. At registration, show the confirmation email and ID, then collect the badge, program, and venue map. Scout Hall 7 Room C, the nearest restroom, water point, and Speaker Ready Room.

### 13:30–18:00 — Prepare the presentation
- **ID:** talk-prep
- **Place:** Amsterdam
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Do a full practice run standing and speaking aloud; the calendar target is 22–23 minutes. Review slides, charge the laptop, prepare water, and finish with a final rehearsal.


## 2026-03-23 — Speaker talk and co-located events
- **ID:** day-03
- **City:** Amsterdam
- **Timezone:** Europe/Amsterdam
- **Summary:** Attend the co-located event program and deliver the scheduled talk.

### 09:00–12:45 — Morning event and final talk preparation
- **ID:** talk-prep-onsite
- **Place:** RAI Amsterdam
- **Address:** RAI Amsterdam, Hall 7
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Locate Hall 7 Room C before the talk. Also find the nearest restroom, water station, Speaker Ready Room, keynote hall, and lunch area. Take a photo of room signage and the venue map.

### 13:30–13:55 — Deliver the KubeCon talk
- **ID:** kubernetes-talk
- **Place:** Hall 7, Room C
- **Address:** RAI Amsterdam, Hall 7, Room C
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Talk: “Kubeflow Trainer Observability.” Calendar slot is 13:30–13:55. A separate conference event schedules an AV check beforehand; confirm the room setup and microphone before the audience arrives.

### 14:00–17:00 — Meet attendees and visit the event
- **ID:** post-talk
- **Place:** RAI Amsterdam
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Meet attendees and visit the event after the talk. A celebration dinner is listed nearby; keep the evening flexible if conversations run late.


## 2026-03-24 — KubeCon main conference — day one
- **ID:** day-04
- **City:** Amsterdam
- **Timezone:** Europe/Amsterdam
- **Summary:** Opening keynote, conference sessions, and the attendee reception.

### 09:00–10:30 — Opening keynote
- **ID:** day-one-keynote
- **Place:** RAI Amsterdam
- **Address:** RAI Amsterdam, Main Stage
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar schedule: arrive around 08:45 for a seat; opening keynote begins at 09:00. Sessions follow from 10:30, with lunch and the Solutions Showcase around noon.

### 10:45–17:00 — Conference sessions and showcase
- **ID:** day-one-sessions
- **Place:** RAI Amsterdam
- **Address:** RAI Amsterdam, Europaplein 24, 1078 GZ Amsterdam
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:**
  Calendar schedule: 10:30 sessions; 12:00 lunch and Solutions Showcase; 13:30 afternoon sessions; 17:00 sessions end; sponsor booths until about 18:00. Prioritized sessions include SIG Network: Networking for AI (E103–105), Slinky (Auditorium), Volcano (E106–108), and Kubeflow in Cloud Native AI.
  Calendar food estimate: €7–15 for the day; breakfast is included, and lunch can be packed or sponsor snacks.


## 2026-03-25 — KubeCon main conference — day two
- **ID:** day-05
- **City:** Amsterdam
- **Timezone:** Europe/Amsterdam
- **Summary:** Attend the conference, then join KubeCrawl in the evening.

### 09:00–17:00 — Keynote, sessions, and showcase
- **ID:** day-two-conference
- **Place:** RAI Amsterdam
- **Address:** RAI Amsterdam, Europaplein 24, 1078 GZ Amsterdam
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Prioritized sessions include the morning keynote, DRA tutorial, GPU scheduling and routing sessions, and WG Device Management. Check the conference calendar for each session time and room before leaving the hotel.

### 18:30–23:00 — KubeCrawl
- **ID:** kubecrawl
- **Place:** Amsterdam
- **Address:** RAI Amsterdam area, Amsterdam
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The calendar marks KubeCrawl as the evening event and describes food and drinks as free. Confirm the venue and entry details in the conference app before travelling.


## 2026-03-26 — KubeCon main conference — final day
- **ID:** day-06
- **City:** Amsterdam
- **Timezone:** Europe/Amsterdam
- **Summary:** Attend the final conference day and closing keynote, then rest and pack.

### 09:00–17:30 — Conference sessions and closing keynote
- **ID:** final-conference-day
- **Place:** RAI Amsterdam
- **Address:** RAI Amsterdam, Europaplein 24, 1078 GZ Amsterdam
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Prioritized sessions include the closing keynote, AI Gateway Working Group, Distributed Training Error Recovery, Evolving KServe, WG-Batch Updates, and the KV-Cache LLM Routing tutorial. Check the conference calendar for session times and rooms. A post-conference dinner is listed in the Jordaan.

### 17:30 — Rest and pack for Brussels
- **ID:** pack-amsterdam
- **Place:** Amsterdam
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Return to the hotel after the conference, rest, and pack for Brussels. Check out and luggage timing against the hotel booking before leaving.


## 2026-03-27 — Keukenhof and travel to Brussels
- **ID:** day-07
- **City:** Amsterdam → Brussels
- **Timezone:** Europe/Amsterdam
- **Summary:** Check out, visit Keukenhof, return for luggage, and take the evening coach to Brussels.

### 09:30–14:00 — Visit Keukenhof Gardens
- **ID:** keukenhof
- **Place:** Europaplein → Keukenhof Gardens
- **Address:** Stationsweg 166A, 2161 AM Lisse, Netherlands
- **Directions:** The booking note says Bus 852 departs Europaplein at 09:00. A separate calendar route instead describes Metro 54 to Centraal and Bus 397 from the north side of the station. These conflict: verify the departure point and bus number against the booked ticket before setting out.
- **Duration:** Garden visit planned 09:30–14:00 (about 4.5 h)
- **Buffer:** TBD
- **Booking status:** booked
- **Booking required:** yes
- **Cost:** 21 EUR
- **Source:** file:../../1_prep/03_BOOKINGS.md | checked:2026-12-12 | note: Confirmed attraction entry; private order reference omitted.
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Booked entry; calendar estimate €21. Suggested route: entry/map → main tulip fields → windmill → pavilions → packed lunch → lakes and sculptures → gift shop and exit by 14:00. The calendar recommends bringing snacks because garden cafés were estimated at €15–20.

### 17:30–20:15 — Coach from Amsterdam to Brussels
- **ID:** coach-brussels
- **Place:** Amsterdam → Brussels
- **Address:** Amsterdam Sloterdijk, Piarcoplein → Brussels-North station
- **Directions:** Arrive at Amsterdam Sloterdijk before the 17:30 FlixBus departure. Follow station signs to the stop at Piarcoplein and check the live board for the bay. On arrival at Brussels-North, continue to the accommodation near Gare du Midi.
- **Duration:** 2 h 45 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Booked FlixBus, scheduled 17:30–20:15. Arrival is Brussels-North; the hotel is near Brussels South (Gare du Midi), so allow time for the cross-city transfer.


## 2026-03-28 — Brussels sights and Bruges day trip
- **ID:** day-08
- **City:** Brussels → Bruges → Brussels
- **Timezone:** Europe/Brussels
- **Summary:** See central Brussels in the morning, take the train to Bruges after lunch, and return to Brussels for the evening.

### 08:45–11:30 — Grand Place, Manneken Pis, and comic murals
- **ID:** brussels-centre
- **Place:** Central Brussels
- **Address:** Grand Place, 1000 Brussels, Belgium
- **Directions:** From MEININGER, walk to Brussels Midi, cross the station hall, and exit on the city side toward Rue de France. Continue along Avenue de Stalingrad and Rue du Midi to Grand Place (about 15–20 min from the hostel). Visit Manneken Pis, then continue toward the Bourse area for the comic-strip murals.
- **Duration:** About 2 h 45 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Grand Place and the mural walk are free. Morning light is good for the guild-house facades. The calendar recommends reaching Brussels Midi by 11:45 for the Bruges train.

### 12:15–13:15 — Train to Bruges
- **ID:** train-to-bruges
- **Place:** Brussels Midi → Bruges
- **Address:** Bruxelles-Midi → Brugge
- **Directions:**
  1. Walk from Grand Place to Bruxelles-Midi via Rue du Midi / Avenue de Stalingrad (about 15–20 min).
  2. Use an SNCB/NMBS machine and select an English return ticket to Brugge; the calendar recommends the weekend ticket.
  3. Check the live board and platform, then board an IC train to Brugge. Keep the ticket for the return.
- **Duration:** About 1 h
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The calendar plan is to be at Midi by 11:45 and take a train around 12:15. Historical weekend return fare estimate: €11–14; verify the current fare and departure board.

### 13:30–16:30 — Markt Square, Rozenhoedkaai, and old town walk
- **ID:** bruges-old-town
- **Place:** Bruges
- **Address:** TBD
- **Directions:** Walk from Bruges station to Markt (about 1.5 km / 15 min): leave by the main exit, continue via ’t Zand and Zuidzandstraat, then Steenstraat. From Markt, continue to Burg Square and Rozenhoedkaai, then follow canal-side streets through the old town.
- **Duration:** About 3 h
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Markt is free; the calendar suggests skipping the paid Belfry climb to protect the schedule. Optional stops: waffle break, canal walk, Burg Square, and chocolate shops. Budget separately for food and souvenirs.

### 17:00–18:00 — Return to Brussels
- **ID:** train-back-brussels
- **Place:** Bruges → Brussels
- **Address:** TBD
- **Directions:** Return to Brugge station from the old town and check the live SNCB board for a Brussels train. Board an IC service toward Bruxelles-Midi and keep the return ticket available.
- **Duration:** About 1 h
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The calendar says trains run about every 30 minutes; confirm the actual departure on the day instead of relying on the planned 17:00 time.


## 2026-03-29 — Travel to Paris
- **ID:** day-09
- **City:** Brussels → Paris
- **Timezone:** Europe/Paris
- **Summary:** Check out, take the coach from Brussels to Paris, and settle into the Paris accommodation.

### 09:00–10:30 — Visit the Sunday market near Gare du Midi
- **ID:** brussels-market
- **Place:** Brussels
- **Address:** Gare du Midi Sunday Market, Brussels
- **Directions:** The market is outside Gare du Midi beside MEININGER. Browse, eat, then return to the hostel to collect luggage before departure.
- **Duration:** 09:00–10:30
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar hours: 06:00–14:00 on Sundays. Food estimates: pancakes €2–3, street food €3–5, fruit around €1. Keep the 10:45 checkout and 11:40 FlixBus departure in mind.

### 11:40–16:00 — Coach from Brussels to Paris
- **ID:** coach-paris
- **Place:** Brussels Midi → Paris Bercy
- **Address:** Brussels South (Gare du Midi) → Paris Bercy Seine
- **Directions:** Board the booked FlixBus at Brussels South / Gare du Midi. On arrival at Paris Bercy Seine, follow Metro signs to Bercy station.
- **Duration:** 4 h 20 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Booked FlixBus, scheduled 11:40–16:00. Allow time to reach the stop after hostel checkout.

### 16:15–21:00 — Transfer, check in, and take a light neighborhood walk
- **ID:** paris-arrival
- **Place:** Paris
- **Address:** St Christopher’s Inn, 5 Rue de Dunkerque, 75010 Paris
- **Directions:** From Bercy, take Metro 14 toward Saint-Lazare, change at Châtelet to Metro 4 toward Porte de Clignancourt, and exit at Gare du Nord. Walk about 5 min to the hostel.
- **Duration:** About 1 h 30 min including check-in
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The calendar suggests a carnet of 10 Metro tickets (historical estimate €16.90) and check-in between 16:00 and 17:30. Keep the first evening light: Rue du Faubourg Saint-Denis or Canal Saint-Martin, then an easy dinner nearby.


## 2026-03-30 — Le Marais and Montparnasse Tower
- **ID:** day-10
- **City:** Paris
- **Timezone:** Europe/Paris
- **Summary:** Explore Le Marais and central Paris, then visit Montparnasse Tower in the evening.

### 10:00–13:00 — Explore Le Marais
- **ID:** le-marais
- **Place:** Paris
- **Address:** Le Marais; Metro Saint-Paul, Paris
- **Directions:** Walk about 5 min to Gare du Nord Metro. Take Line 4 toward Porte d’Orléans and exit at Saint-Paul. Visit Rue des Rosiers, Place des Vosges, then wander Rue des Francs-Bourgeois and Rue Vieille du Temple.
- **Duration:** 3 h
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar route: Rue des Rosiers 10:00–10:30; Place des Vosges 10:30–11:15; nearby streets 11:15–12:00, then lunch. The walking area is free. A separate calendar event suggests L’As du Fallafel on Rue des Rosiers.

### 13:30–14:15 — Visit Île de la Cité and Notre-Dame exterior
- **ID:** ile-de-la-cite
- **Place:** Paris
- **Address:** Notre-Dame Cathedral, 6 Parvis Notre-Dame, 75004 Paris
- **Directions:** From Rue des Rosiers, head south toward the Seine, cross Pont Louis-Philippe to Île Saint-Louis, then cross to Île de la Cité and the Notre-Dame forecourt.
- **Duration:** About 1 h 15 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Exterior visit only. The calendar estimates the walk from the Marais at about 1 km / 15–20 min and suggests views from Pont Louis-Philippe and Pont Saint-Louis.

### 14:45–16:00 — Walk through Luxembourg Gardens
- **ID:** luxembourg-gardens
- **Place:** Paris
- **Address:** Luxembourg Gardens, 75006 Paris
- **Directions:** From Notre-Dame, cross Petit Pont to the Left Bank, walk up Boulevard Saint-Michel, pass the Sorbonne, and use the garden entrance on the left (about 1 km / 15–20 min).
- **Duration:** About 1 h 15 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** See the Medici Fountain, Luxembourg Palace, pond, and statues. The calendar recommends a short rest in a green chair by the pond. Listed hours were 07:30 until sunset.

### 18:00 — Montparnasse Tower sunset visit
- **ID:** montparnasse
- **Place:** Tour Montparnasse
- **Address:** 33 Avenue du Maine, 75015 Paris, France
- **Directions:** TBD
- **Duration:** 18:00–21:00
- **Buffer:** TBD
- **Booking status:** booked
- **Booking required:** yes
- **Cost:** 15.5 EUR
- **Source:** file:../../1_prep/03_BOOKINGS.md | checked:2026-12-12 | note: Confirmed attraction entry; private ticket references omitted.
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Booked ticket; calendar fare €15.50. Enter on the Rue de l’Arrivée side and present the mobile ticket at 56th-floor reception. Visit the observatory and rooftop terrace; the calendar suggests staying for sunset and the Eiffel Tower sparkle.


## 2026-03-31 — Covered passages and Belleville
- **ID:** day-11
- **City:** Paris
- **Timezone:** Europe/Paris
- **Summary:** Visit the covered passages, Galeries Lafayette rooftop, Père Lachaise, and the Belleville viewpoint.

### 10:00–12:30 — Explore the covered passages
- **ID:** covered-passages
- **Place:** Paris
- **Address:** Passage des Panoramas, 11 Boulevard Montmartre; Galerie Vivienne, 4 Rue des Petits-Champs
- **Directions:** From Gare du Nord, take Metro Line 4 toward Porte d’Orléans and exit at Strasbourg–Saint-Denis. Continue to Passage des Panoramas, then walk between the nearby covered passages.
- **Duration:** 2 h 30 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar route: Passage des Panoramas (10:00–10:30), Galerie Vivienne (10:30–11:15), then Passage Choiseul, Galerie Colbert, and Passage du Grand-Cerf. Entry is free; check opening times.

### 12:30–13:30 — Visit the rooftop terrace
- **ID:** galeries-lafayette
- **Place:** Galeries Lafayette
- **Address:** 40 Boulevard Haussmann, 75009 Paris
- **Directions:** Take Metro Line 7 or 9 to Chaussée d’Antin–La Fayette. Visit the store dome, then take the elevator to the top floor and follow signs to the rooftop terrace.
- **Duration:** About 1 h 30 min
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The dome and rooftop terrace are free. Nearby lunch was estimated at €5–12 depending on bakery, supermarket, or food hall.

### 15:00–17:00 — Walk through Père Lachaise Cemetery
- **ID:** pere-lachaise
- **Place:** Paris
- **Address:** Père Lachaise Cemetery, 16 Rue du Repos, 75020 Paris
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The cemetery is free. Allow time for walking the large grounds; use the entrance map to locate planned graves and leave time for the Belleville viewpoint.

### 17:30–18:30 — Belleville viewpoint
- **ID:** belleville-view
- **Place:** Paris
- **Address:** Parc de Belleville, 75020 Paris
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** The calendar recommends this free viewpoint for a wide Paris panorama, especially near sunset. Check the park closing time and allow for the uphill walk or Metro.


## 2026-04-01 — Paris classics and Eiffel Tower
- **ID:** day-12
- **City:** Paris
- **Timezone:** Europe/Paris
- **Summary:** Spend the day around central Paris and visit the Eiffel Tower area.

### TBD — Central Paris sightseeing
- **ID:** paris-classics
- **Place:** Paris
- **Address:** TBD
- **Directions:** Calendar sequence: Louvre Pyramid exterior → Tuileries Garden → Place de la Concorde → Champs-Élysées → Arc de Triomphe. Petit Palais is an optional free museum stop; a Seine walk is listed for golden hour.
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Louvre exterior is listed at 09:00; the pyramid courtyard is free. Calendar budget lunch estimate near Petit Palais / Champs-Élysées: about €8. Confirm opening hours and walking time before committing to the full route.

### TBD — Eiffel Tower visit
- **ID:** eiffel-tower
- **Place:** Eiffel Tower
- **Address:** Champ de Mars, 75007 Paris
- **Directions:** Use Metro Bir-Hakeim (Line 6) or Trocadéro (Line 9). For the calendar’s preferred photo angle, go to Trocadéro, then walk toward the tower and Champ de Mars.
- **Duration:** 20:00–22:15
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Ground-level visit only; no tower entry ticket. The calendar suggests photos from Trocadéro and watching the hourly sparkle after dark. Verify the evening sparkle time locally.


## 2026-04-02 — Hidden Paris day
- **ID:** day-13
- **City:** Paris
- **Timezone:** Europe/Paris
- **Summary:** Explore the selected Paris neighborhood and cultural stops from the original day plan.

### TBD — Neighborhood and museum day
- **ID:** hidden-paris
- **Place:** Paris
- **Address:** TBD
- **Directions:** Calendar sequence: Saint-Germain-des-Prés (Metro Line 4) → Luxembourg Gardens → Canal Saint-Martin (Metro Jacques Bonsergent / République) → Belleville viewpoint.
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Saint-Germain: church exterior, historic café terraces, and bookshops. Luxembourg Gardens is free; picnic items near Canal Saint-Martin were estimated around €12–15. The calendar also lists a Belleville sunset viewpoint. Check travel time between neighborhoods and park closing times.


## 2026-04-03 — Flex day and pack
- **ID:** day-14
- **City:** Paris
- **Timezone:** Europe/Paris
- **Summary:** Keep the last full day flexible, finish packing, and prepare for the return flight.

### TBD — Flexible Paris day
- **ID:** paris-flex
- **Place:** Paris
- **Address:** Sacré-Cœur, 35 Rue du Chevalier de la Barre, 75018 Paris
- **Directions:** Take Metro Line 2 to Anvers, then walk uphill to Sacré-Cœur and Montmartre. The calendar lists about 270 steps or the funicular as alternatives.
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** 0 EUR
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Calendar recommendation: Sacré-Cœur / Montmartre, Place du Tertre, Wall of Love, and panoramic views. The funicular was estimated at €2.10. Keep the afternoon for souvenirs and packing if needed.

### 18:00 — Pack and prepare for airport transfer
- **ID:** pack-return
- **Place:** Paris
- **Address:** TBD
- **Directions:** TBD
- **Duration:** TBD
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Finish souvenirs and dinner, pack for the airport transfer, and keep travel documents and return-flight details together. Check out early the next morning.


## 2026-04-04 — Return home
- **ID:** day-15
- **City:** Paris → Mumbai
- **Timezone:** Europe/Paris
- **Summary:** Transfer to the airport for the return flight, arriving in Mumbai after midnight on April 5.

### 10:30 — Depart Paris for Mumbai via Frankfurt
- **ID:** return-flight
- **Place:** Paris Charles de Gaulle Airport
- **Address:** Paris Charles de Gaulle Airport, Terminal 1
- **Directions:** Calendar plan: check out at 06:30, walk to Gare du Nord, take RER B toward CDG, then continue to Terminal 1 by airport shuttle or signs. Check live RER service and terminal before leaving.
- **Duration:** Airport transfer planned 06:30–07:45; flight departure 10:30
- **Buffer:** TBD
- **Booking status:** TBD
- **Booking required:** TBD
- **Cost:** TBD
- **Source:** TBD
- **Fallback:** TBD
- **Accessibility:** TBD
- **Notes:** Historical calendar estimates: RER B about 35 min and €11.80; arrive at CDG Terminal 2 station, then continue to Terminal 1. Check in, security, and immigration are scheduled before boarding. Verify terminal and airline instructions for the actual flight.
