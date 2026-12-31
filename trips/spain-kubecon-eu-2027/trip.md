---
schema_version: 1
trip_id: spain-kubecon-eu-2027
title: Europe-2027
purpose: Explore Madrid and Toledo, attend KubeCon + CloudNativeCon Europe in Barcelona, then travel through
  Valencia to Seville for Holy Week and Lisbon, with trips to Cascais, Sintra, and Azenhas do Mar.
status: planning
site_visibility: public
created: 2026-12-12
updated: '2026-12-31'
travellers:
- id: primary
  home_city: Pune
  home_country: IN
conference:
  name: KubeCon + CloudNativeCon Europe 2027
  start_date: 2027-03-15
  end_date: 2027-03-18
  city: Barcelona
  country: ES
  venue: Fira Gran Via
  timezone: Europe/Madrid
  status: verified
  program_note: Maintainer Summit is 14 March; co-located programming is 15 March and the main conference 16-18
    March. Summit eligibility and registration approval are not yet confirmed.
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
  start_date: '2027-03-09'
  end_date: '2027-03-28'
  timezone: Europe/Madrid
stops:
- id: madrid
  name: Madrid
  latitude: 40.4168
  longitude: -3.7038
  country: ES
  purpose: Historic centre, parks, and base for a day trip
  arrival_date: '2027-03-10'
  departure_date: '2027-03-13'
  status: selected
- id: toledo
  name: Toledo
  latitude: 39.8628
  longitude: -4.0273
  country: ES
  purpose: Day trip from Madrid
  arrival_date: '2027-03-12'
  departure_date: '2027-03-12'
  status: selected
- id: barcelona
  name: Barcelona
  latitude: 41.3874
  longitude: 2.1686
  country: ES
  purpose: Maintainer Summit and KubeCon
  arrival_date: '2027-03-13'
  departure_date: '2027-03-20'
  status: selected
- id: montserrat
  name: Montserrat
  latitude: 41.5933
  longitude: 1.8376
  country: ES
  purpose: Day trip from Barcelona
  arrival_date: '2027-03-19'
  departure_date: '2027-03-19'
  status: selected
- id: valencia
  name: Valencia
  latitude: 39.4699
  longitude: -0.3763
  country: ES
  purpose: Old town, riverbed gardens, and coast
  arrival_date: '2027-03-20'
  departure_date: '2027-03-23'
  status: selected
- id: sevilla
  name: Seville
  latitude: 37.3891
  longitude: -5.9845
  country: ES
  purpose: Holy Week processions and old town
  arrival_date: '2027-03-23'
  departure_date: '2027-03-25'
  status: selected
- id: lisbon
  name: Lisbon
  latitude: 38.7223
  longitude: -9.1393
  country: PT
  purpose: City walks, Cascais, and the Sintra and Azenhas do Mar day trip
  arrival_date: '2027-03-25'
  departure_date: '2027-03-28'
  status: selected
- id: cascais
  name: Cascais
  country: PT
  purpose: Afternoon trip from Lisbon
  arrival_date: 2027-03-26
  departure_date: 2027-03-26
  status: selected
  latitude: 38.6979
  longitude: -9.4215
- id: sintra
  name: Sintra
  country: PT
  purpose: Day trip from Lisbon
  arrival_date: 2027-03-27
  departure_date: 2027-03-27
  status: selected
  latitude: 38.7876
  longitude: -9.3906
- id: azenhas-do-mar
  name: Azenhas do Mar
  country: PT
  purpose: Cliff village for sunset, after Sintra
  arrival_date: 2027-03-27
  departure_date: 2027-03-27
  status: selected
  latitude: 38.8404
  longitude: -9.461
transport_legs:
- id: bom-mad-company-flight
  mode: Flight (company sponsorship to confirm)
  origin: Mumbai (BOM)
  destination: Madrid (MAD)
  provider: Company travel provider
  status: selected
  image_query: Madrid airport arrivals
- id: madrid-toledo-daytrip
  mode: Return Avant train
  origin: Madrid Atocha
  destination: Toledo station
  provider: Renfe
  status: selected
  image_query: Toledo Avant train
  sources:
  - url: https://www.thetrainline.com/en/train-times/madrid-to-toledo
    checked_at: '2026-12-31'
    note: '12 March: out 09:15-09:49, back 18:45-19:19. INR 2,321 return per person; 85% refundable.'
  - url: https://www.renfe.com/es/es/inspirate/rutas/madrid-toledo
    checked_at: '2026-12-14'
    note: Official route; reserve both directions.
- id: madrid-barcelona
  mode: High-speed train
  origin: Madrid Atocha
  destination: Barcelona Sants
  provider: Ouigo
  status: selected
  image_query: Spain high speed train
  sources:
  - url: https://www.thetrainline.com/en/train-times/madrid-to-barcelona
    checked_at: '2026-12-31'
    note: '13 March: Ouigo 15:20-18:38, INR 2,610 per person. Non-refundable; changes cost 30% of the fare. One cabin bag and one small bag.'
- id: barcelona-montserrat-daytrip
  mode: Return FGC train and rack railway
  origin: Barcelona Placa d'Espanya
  destination: Montserrat
  provider: FGC
  status: selected
  image_query: Montserrat rack railway
  sources:
  - url: https://vacatis.com/montserrat-tickets
    checked_at: '2026-12-31'
    note: EUR 29.95 return for train plus rack railway (2027 fare, 4 zones), about 90 minutes each way, hourly trains.
  - url: https://www.cremallerademontserrat.cat/en/
    checked_at: '2026-12-31'
    note: Official rack railway site; trains leave from Placa d'Espanya.
- id: barcelona-valencia
  mode: Intercity train
  origin: Barcelona Sants
  destination: Valencia Estacio del Nord
  provider: Renfe
  status: selected
  image_query: Valencia train station
  sources:
  - url: https://www.thetrainline.com/en/train-times/barcelona-to-valencia
    checked_at: '2026-12-31'
    note: '20 March: 08:15-11:20, semi-flexible INR 5,254 per person (basic INR 4,776).'
- id: valencia-sevilla-flight
  mode: Direct flight
  origin: Valencia (VLC)
  destination: Seville (SVQ)
  provider: Ryanair
  status: selected
  image_query: Seville skyline
  sources:
  - url: https://www.google.com/travel/flights
    checked_at: '2026-12-31'
    note: '23 March: 10:25-11:40, INR 4,959 per person. Bag fees may apply.'
- id: sevilla-lisbon-bus
  mode: Direct bus
  origin: Seville
  destination: Lisbon
  provider: ALSA or FlixBus
  status: selected
  image_query: Lisbon 25 de Abril bridge
  sources:
  - url: https://www.omio.com/buses/seville/lisbon
    checked_at: '2026-12-31'
    note: About 6.5 hours; INR 2,867 upwards on 1 January. March times are not checked.
- id: lisbon-bom-company-flight
  mode: Flight (company sponsorship to confirm)
  origin: Lisbon (LIS)
  destination: Mumbai (BOM)
  provider: Company travel provider
  status: selected
  image_query: Lisbon airport departure
stays:
- id: stay-madrid
  name: Ok Hostel Madrid (selected, not booked)
  city: Madrid
  check_in: '2027-03-10'
  check_out: '2027-03-13'
  status: selected
  image_query: Madrid Plaza Mayor La Latina
  estimated_cost:
    amount: 10282
    currency: INR
  sources:
  - url: https://www.booking.com/hotel/es/ok-hostel-madrid.en-gb.html
    checked_at: '2026-12-31'
    note: 6-bed mixed ensuite dorm, per person for 3 nights. Free cancellation before 9 March 2027, nothing to pay until 7 March.
- id: stay-barcelona-company
  name: Hampton by Hilton Barcelona Fira Gran Via (company sponsored)
  city: Barcelona
  check_in: '2027-03-13'
  check_out: '2027-03-20'
  status: selected
  image_query: Fira Gran Via Barcelona hotel
  address: Plaza de Europa 33, 08908 L'Hospitalet de Llobregat
  sources:
  - url: https://hilton.com/en/hotels/bcngvhx-hampton-barcelona-fira-gran-via
    checked_at: '2026-12-31'
    note: Hotel page; reservation not yet confirmed.
- id: stay-valencia
  name: The Central House Valencia Mercado Central (selected, not booked)
  city: Valencia
  check_in: '2027-03-20'
  check_out: '2027-03-23'
  status: selected
  image_query: Valencia Central Market
  address: 12 Carrer del Peu de la Creu, Valencia
  estimated_cost:
    amount: 12302
    currency: INR
  sources:
  - url: https://www.booking.com/hotel/es/camila-hostel-valencia.en-gb.html
    checked_at: '2026-12-31'
    note: 4-bed mixed dorm, signed-in price per person for 3 nights. Free cancellation before 18 March 2027, nothing to pay until 16 March.
- id: stay-sevilla
  name: JOY Setas Coworking (to confirm, not booked)
  city: Seville
  check_in: '2027-03-23'
  check_out: '2027-03-25'
  status: researched
  image_query: Seville Setas
  estimated_cost:
    amount: 8500
    currency: INR
  sources:
  - url: https://www.hostelworld.com/hostels/p/43651/joy-setas-coworking/
    checked_at: '2027-01-01'
    note: 8-bed ensuite mixed dorm EUR 42.50 a night, EUR 85 for 2 nights (6-bed ensuite EUR 45 a night). Free cancellation up to 15 days before arrival; check whether the 15% deposit is refunded. Formerly Oasis Backpackers' Hostel.
- id: stay-lisbon
  name: Lost Inn Lisbon Hostel (selected, not booked)
  city: Lisbon
  check_in: '2027-03-25'
  check_out: '2027-03-28'
  status: selected
  image_query: Lisbon Chiado Cais do Sodre
  address: Beco dos Apóstolos 6, Lisboa
  estimated_cost:
    amount: 8532
    currency: INR
  sources:
  - url: https://www.hostelworld.com/hostels/p/73197/lost-inn-lisbon-hostel/
    checked_at: '2027-01-01'
    note: 4-bed mixed dorm EUR 73.32 for 3 nights, plus Lisbon city tax EUR 4 a night. Breakfast EUR 5 a day, not included. Free cancellation until 22 March 2027. Ages 16-50; card surcharge reported.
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
  status: booked
  booking_required: true
  image_query: KubeCon CloudNativeCon Barcelona conference
  sources:
  - url: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/
    checked_at: 2026-12-12
    note: Official event dates and location; 15–18 March.
tasks:
- id: visa-passport-check
  title: 'Visa: check passport validity and blank pages'
  due_date: '2027-01-02'
  status: open
  requires_approval: false
  notes: Valid until at least 28 June 2027, issued within the last 10 years, 2 blank pages. Copy the data pages,
    old visas and stamps.
- id: visa-kubecon-letter
  title: 'Visa: request the KubeCon invitation letter'
  due_date: '2027-01-02'
  status: open
  requires_approval: false
  notes: Request from the LF dashboard; most take 3 business days. It must show name, passport number, event dates,
    who pays, and your role.
- id: reserve-spain-portugal-stays
  title: 'Bookings: reserve Ok Hostel Madrid and The Central House Valencia'
  due_date: '2027-01-03'
  status: open
  requires_approval: false
  notes: 'Madrid 10-13 March, Valencia 20-23 March (4-bed). Choose free cancellation. Optional backup for 19 March:
    Onefam Les Corts, INR 4,358, free cancellation before 17 March.'
- id: visa-appointment
  title: 'Visa: book the BLS Spain appointment for 11-15 January'
  due_date: '2027-01-04'
  status: open
  requires_approval: false
  notes: Apply in person at the centre for the state you have lived in for the last 6 months.
- id: confirm-company-covered-items
  title: 'Bookings: confirm company-paid Hampton (13-20 March), flights, and visa cost'
  due_date: '2027-01-05'
  status: open
  requires_approval: false
  notes: Ask for the Hampton for 7 nights, including 19 March after KubeCon ends, and flights Mumbai-Madrid 9 March
    and Lisbon-Mumbai 28 March. Ask for a hotel confirmation for the visa file.
- id: verify-maintainer-summit-registration
  title: 'Bookings: get Maintainer Summit registration approved'
  due_date: '2027-01-05'
  status: open
  requires_approval: false
  notes: Needs KubeCon registration plus separate approval.
- id: visa-company-letter
  title: 'Visa: get the company cover letter'
  due_date: '2027-01-08'
  status: open
  requires_approval: false
  notes: It should name the employees travelling, the conference, dates, and who pays.
- id: reserve-later-stays
  title: 'Bookings: reserve refundable beds in Seville and Lisbon'
  due_date: '2027-01-08'
  status: open
  requires_approval: false
  notes: Seville 23-25 March, Lisbon 25-28 March. The visa file needs accommodation for the whole stay. Holy Week
    beds in Seville sell out early.
- id: confirm-company-return-flight
  title: 'Visa: get a round-trip flight reservation'
  due_date: '2027-01-08'
  status: open
  requires_approval: false
  notes: In Mumbai-Madrid 9 March, out Lisbon-Mumbai 28 March. The consulate advises not buying the ticket until
    the visa is granted.
- id: visa-insurance
  title: 'Visa: buy travel medical insurance'
  due_date: '2027-01-08'
  status: open
  requires_approval: false
  notes: At least EUR 30,000, all Schengen countries, 10-28 March, including repatriation. Submit the front page
    only.
- id: visa-finance-documents
  title: 'Visa: collect financial and address proof'
  due_date: '2027-01-08'
  status: open
  requires_approval: false
  notes: Bank-stamped statements for 3 months, tax returns for 2 years, salary slips for 3 months, signed PAN copy,
    and proof of address.
- id: visa-form-photo
  title: 'Visa: complete the typed form, photo, and cover letter'
  due_date: '2027-01-09'
  status: open
  requires_approval: false
  notes: Handwritten forms are refused. Recent colour photo on a light background. The itinerary must show Spain
    (15 nights) as the main destination and Portugal (3 nights).
- id: visa-submit
  title: 'Visa: submit the application at BLS'
  due_date: '2027-01-15'
  status: open
  requires_approval: false
  notes: 'Fee INR 8,920 (July 2025 notice; recheck) plus the BLS charge. A decision takes 15 days, or up to 45.
    Final cut-off: 15 days before travel, so no later than 19 February.'
- id: verify-postconference-transfers
  title: 'Bookings: buy Barcelona and Valencia trains once the visa is granted'
  due_date: '2027-02-01'
  status: open
  requires_approval: false
  notes: Ouigo 15:20 on 13 March (non-refundable) and Renfe 08:15 semi-flexible on 20 March.
- id: money-cards
  title: 'Money: arrange a credit card and a backup forex card'
  due_date: '2027-02-01'
  status: open
  requires_approval: false
  notes: Compare foreign-currency fees. Carry two cards on different networks. Never store card numbers in this
    project.
- id: book-later-transport
  title: 'Bookings: buy the Valencia-Seville flight and Seville-Lisbon bus'
  due_date: '2027-02-01'
  status: open
  requires_approval: false
  notes: Flight 23 March 10:25 (check the cabin bag fee). Morning bus 25 March; check times once March is on sale.
    Buy once the visa is granted.
- id: visa-followup
  title: 'Visa: chase the decision if the passport is not back'
  due_date: '2027-02-15'
  status: open
  requires_approval: false
  notes: Track it on the BLS site.
- id: check-montserrat-tickets
  title: 'Bookings: check Montserrat train times'
  due_date: '2027-02-19'
  status: open
  requires_approval: false
  notes: For 19 March. Train and rack railway EUR 29.95 (2027 fare). The ticket covers either the rack railway or the cable car, so choose before buying.
- id: visa-collect
  title: 'Visa: collect the passport and check the visa'
  due_date: '2027-03-01'
  status: open
  requires_approval: false
  notes: Check the name, passport number, dates (10-28 March), and number of days.
- id: book-toledo-train
  title: 'Bookings: buy the Toledo return train'
  due_date: '2027-03-01'
  status: open
  requires_approval: false
  notes: '12 March: out 09:15, back 18:45.'
- id: money-enable-cards
  title: 'Money: switch on international use and set card limits'
  due_date: '2027-03-01'
  status: open
  requires_approval: false
  notes: Turn on online, contactless and ATM use abroad. Save the bank helplines offline and carry some euros in
    cash.
- id: sim-buy
  title: 'SIM: buy an eSIM or roaming pack for Spain and Portugal'
  due_date: '2027-03-01'
  status: open
  requires_approval: false
  notes: Cover 10-28 March. Check the phone is unlocked and supports eSIM. Keep the Indian SIM active for bank codes.
- id: check-hostel-payments
  title: 'Bookings: check hostel cancellation and payment dates'
  due_date: '2027-03-05'
  status: open
  requires_approval: false
  notes: 'Madrid: pay from 7 March, cancel free before 9 March. Onefam, if held as a backup: pay from 15 March,
    cancel free before 17 March. Valencia: pay from 16 March, cancel free before 18 March. Seville: cancel free up to 15 days
    before arrival (about 8 March). Lisbon (Lost Inn): cancel free until 22 March.'
- id: sim-install
  title: 'SIM: install the eSIM and download offline maps'
  due_date: '2027-03-07'
  status: open
  requires_approval: false
  notes: Install on Wi-Fi at home and activate on arrival as the provider instructs.
- id: departure-documents
  title: 'Before departure: save documents offline and check in'
  due_date: '2027-03-08'
  status: open
  requires_approval: false
  notes: Passport, visa, insurance, invitation letter, hotel and train confirmations. Carry paper copies.
- id: book-picasso-free-ticket
  title: 'Bookings: reserve the free Picasso Museum ticket'
  due_date: '2027-03-14'
  status: open
  requires_approval: false
  notes: Free Thursday tickets open the Sunday before at 10:00. Book on Sunday 14 March at 10:00 for Thursday 18 March, a slot from about 17:15. Also book the free Reina Sofia evening ticket before 10 March.
- id: pack-and-street-reminders
  title: 'Before departure: packing and street-smart reminders'
  due_date: '2027-03-08'
  status: open
  requires_approval: false
  notes: Pack shoes with good grip (wet pavement tiles in Lisbon are slippery) and a jacket with warm layers for evenings by the sea. In crowds keep phone and wallet in front pockets and never hang a bag on a chair back. In the week of travel, look up the Lisbon cruise-ship schedule to see which day will be most crowded.
- id: kubecon-plan-sessions
  title: 'KubeCon: pick sessions and a co-located event'
  due_date: '2027-03-07'
  status: open
  requires_approval: false
  notes: The session schedule is live on the KubeCon schedule page. Choose one Monday co-located event (or a morning and an afternoon half-day), star sessions for 16–18 March, and check the Maintainer Summit agenda after it is announced on 6 January 2027.
- id: kubecon-side-events
  title: 'KubeCon: check side events and parties'
  due_date: '2027-03-01'
  status: open
  requires_approval: false
  notes: Sponsor and community side events are not listed yet. The Luma calendar at luma.com/kubecon says it is launching soon; follow it and recheck from mid-February. Most parties need a free RSVP and fill up. The free evenings are Monday 15 and Wednesday 17 March; Tuesday has the KubeCrawl and Thursday the free Picasso slot. Cloud Native Rejekts is listed for 13–14 March in Barcelona, which clashes with the Madrid train and the Maintainer Summit.
- id: track-personal-spending
  title: 'Money: keep traveler-funded spending within the INR 100,000 cap'
  due_date: '2027-03-13'
  status: open
  requires_approval: false
  notes: Cap INR 100,000, target INR 95,000. Current estimates total INR 103,900, excluding the visa fee
    and bag fees. All sightseeing is free. Add INR 4,358 if the company does not pay for 19 March.
budget:
  base_currency: INR
  exchange_rates:
    checked_at: '2026-12-31'
    display_currencies:
    - USD
    - INR
    per_unit:
      EUR: 100
      USD: 94
  target_total: 95000
  entries:
  - id: budget-lodging-madrid
    category: Madrid hostel, 3 nights (EUR 104, live price)
    amount: 10300
    currency: INR
    state: estimate
  - id: budget-lodging-valencia
    category: Valencia hostel, 3 nights (live price)
    amount: 12300
    currency: INR
    state: estimate
  - id: budget-lodging-later
    category: Seville and Lisbon hostels, 5 nights (live prices, Lisbon city tax included)
    amount: 17000
    currency: INR
    state: estimate
  - id: budget-intercity
    category: Toledo, Madrid-Barcelona, Montserrat, and Barcelona-Valencia trains
    amount: 13100
    currency: INR
    state: estimate
  - id: budget-intercity-later
    category: Valencia-Seville flight, Lisbon bus (allowance), and local trains (bag fees excluded)
    amount: 9000
    currency: INR
    state: estimate
  - id: budget-lisbon-daytrips
    category: Cascais train and Azenhas do Mar buses (estimate)
    amount: 1200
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
- Current estimates total INR 103,900, above the INR 100,000 cap; flight bag fees are not included. Paid visits are excluded.
- Confirm the company books the Hampton for 13-20 March (7 nights), including 19 March after KubeCon ends.
- 'Confirm company flights: Mumbai to Madrid on 9 March (arriving 10 March) and Lisbon to Mumbai on 28 March.'
- Confirm Maintainer Summit eligibility and separate registration approval.
- Confirm both KubeCon passes are All-Access; the 15 March co-located events require it.
- Confirm the Seville hostel choice (JOY Setas); it is priced but not yet confirmed by the traveler.
- Check the Seville-Lisbon bus times for 25 March (Holy Thursday) when they go on sale.
- Recheck Seville Holy Week 2027 procession times when they are published.
---

# Europe-2027

**Route: Madrid (Toledo) → Barcelona (Montserrat) → Valencia → Seville → Lisbon (Cascais, Sintra, Azenhas do Mar), 9–28 March 2027.** All sightseeing is free; paid visits are left out. KubeCon tickets are held; no transport or lodging is booked.

## Daily itinerary

## 2027-03-09 — Leave Mumbai
- **ID:** day-01
- **City:** Mumbai
- **Timezone:** Asia/Kolkata
- **Summary:** Fly out of Mumbai; arrive in Madrid on 10 March.

### TBD — Fly Mumbai to Madrid
- **ID:** bom-mad-company-flight
- **Place:** Mumbai Airport (BOM) → Madrid Airport (MAD)
- **Image query:** Fly Mumbai to Madrid
- **Directions:** Set the airport time from the issued ticket. Carry passport, visa, insurance, and stay confirmations.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** TBD

## 2027-03-10 — Arrive in Madrid and rest
- **ID:** day-02
- **City:** Madrid
- **Timezone:** Europe/Madrid
- **Summary:** Land, reach the hostel and rest. If you have energy: a short walk to Plaza Mayor, churros, and Picasso's Guernica on the Reina Sofía's free evening.

### Flexible — Airport to the hostel, then rest
- **ID:** arrive-madrid
- **Place:** Madrid Airport → Ok Hostel Madrid
- **Address:** Calle Juanelo 24, 28012 Madrid
- **Image query:** Airport to the hostel, then rest
- **Directions:** Follow official airport transport signs. The nearest metro stops are La Latina (line 5) and Tirso de Molina (line 1). Ask to leave bags if check-in has not opened. Shower, nap, and drink water.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Official taxi rank.
- **Notes:** The flight time is not known yet. The two evening steps below are optional. Move them or skip them to fit the landing time. Cheapest ways in from the airport: metro line 8 with a EUR 3 airport supplement on top of the ride, or the Exprés airport bus to Atocha for EUR 5, which runs all night; a fixed-fare taxi is EUR 33. Buy one Multi card (about EUR 2.50) and load a 10-trip ticket (EUR 7.30 in 2026; the 2027 price is not confirmed): the card can be shared, and the two of you need only about 5 metro rides each in Madrid, so skip the tourist pass. Pickpockets work Sol, Gran Vía, Callao and the airport metro line. Never hand your wallet to anyone claiming to be plain-clothes police, and ignore people with petitions to sign. Tap water is safe and tipping is optional. March in Madrid is about 14–18°C by day and 4–7°C at night, with some rain. Airport fares are from a travel blog, not the official site.
- **Source:** https://www.hostelworld.com/hostels/p/94332/ok-hostel-madrid/ | checked: 2026-12-31 | note: Hostel address and nearest metro stops.
- **Source:** https://lamaletainquieta.com/aeropuerto-madrid-centro/ | checked: 2027-01-01 | note: Airport metro supplement, Exprés bus and taxi fares; travel blog.

### 17:30–18:15 — Short walk to Plaza Mayor
- **ID:** madrid-plaza-mayor-evening
- **Place:** Ok Hostel Madrid → Calle de Toledo → Plaza Mayor
- **Image query:** Plaza Mayor Madrid evening
- **Directions:** Walk north from the hostel along Calle de los Estudios and Calle de Toledo. The street ends at an arch into Plaza Mayor. Walk around the square under the arcades, then sit for a while. It is about 10 minutes each way.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Skip it and sleep. The same square is on tomorrow's route.
- **Notes:** The square is open at all hours. Keep phones and wallets in front pockets in the crowd. The walking time is an estimate. For a cheap drink near the hostel, La Chata on Cava Baja is reported to serve a free tapa with each drink (from a June 2026 article; not checked).

### 18:15–18:50 — Churros and chocolate at San Ginés
- **ID:** madrid-san-gines-churros
- **Place:** Chocolatería San Ginés
- **Address:** Pasadizo de San Ginés 5, 28013 Madrid
- **Image query:** Chocolatería San Ginés churros Madrid
- **Directions:** Leave Plaza Mayor by the north side to Calle Mayor. Cross it and walk towards Calle del Arenal. The café is in a small passage beside San Ginés church. Order one portion of churros with chocolate to share first, then add more if hungry.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Eat any simple set menu near the hostel and sleep early.
- **Notes:** Listed as open 24 hours, so it works for a late landing too. Guides in 2026 give about EUR 4 to 6 for chocolate with six churros; check the board. It is vegetarian. Paid from the food budget.
- **Source:** https://lamaletainquieta.com/churros-chocolate-madrid/ | checked: 2026-12-31 | note: Address, 24-hour opening and 2026 price range. Not an official site.

### 19:00–20:30 — Optional: Guernica at the Reina Sofía, free evening
- **ID:** madrid-reina-sofia
- **Place:** Museo Reina Sofía
- **Address:** Calle de Santa Isabel 52, 28012 Madrid
- **Image query:** Reina Sofía museum Guernica Madrid
- **Directions:** Only if you have landed and rested. Book the free evening ticket online first. The museum is next to Atocha station, about 20 minutes on foot from the hostel. Go straight to Picasso's Guernica on the second floor, then see the rooms around it.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you are tired tonight, go on Thursday 11 March at 20:00, straight after the Prado; the two museums are 10 minutes apart.
- **Notes:** Free entry Monday and Wednesday to Saturday 19:00–21:00; closed Tuesdays. A free ticket is still required, and last entry is 30 minutes before closing. How early free tickets are released is not confirmed. Walking time and the floor are from general knowledge.
- **Source:** https://museoreinasofia.es/en/visit/opening-times/ | checked: 2027-01-01 | note: Official free-entry hours and ticket rule.

## 2027-03-11 — Madrid on foot: Retiro, the old centre, and the Prado for free
- **ID:** day-03
- **City:** Madrid
- **Timezone:** Europe/Madrid
- **Summary:** Paseo del Prado and a Retiro loop in the morning, the old centre, Royal Palace gardens and Temple of Debod in the afternoon, then the Prado on its free evening.

### 09:30–10:15 — Paseo del Prado to Puerta de Alcalá
- **ID:** madrid-prado-retiro-walk
- **Place:** Estación del Arte → Paseo del Prado → Plaza de Cibeles → Puerta de Alcalá
- **Image query:** Paseo del Prado Madrid trees
- **Directions:** Take metro line 1 from Tirso de Molina to Estación del Arte, two stops. Or walk there in about 20 minutes. Walk north up the tree-lined middle path of Paseo del Prado. Pass the Prado Museum and the Neptune fountain. At the Cibeles fountain turn right up Calle de Alcalá to the Puerta de Alcalá arch.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** All of this is seen from outside. The metro fare is not included.

### 10:15–12:30 — Retiro Park loop
- **ID:** madrid-retiro-park
- **Place:** Puerta de la Independencia → Estanque Grande → Palacio de Velázquez → Palacio de Cristal → Rosaleda → Ángel Caído
- **Address:** Plaza de la Independencia 7, Madrid
- **Image query:** Retiro Park Estanque Grande Madrid
- **Directions:** Enter by the gate facing Puerta de Alcalá. Walk straight to the big lake and the Alfonso XII monument. Go south past the Palacio de Velázquez to the glass Palacio de Cristal and its pond. Continue south to the rose garden and the Fallen Angel statue. Leave by the south-west gate and walk down Cuesta de Moyano, the street of book stalls, to Atocha. Take metro line 1 from Estación del Arte to Sol, three stops.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain, cut the loop short at the lake and go to lunch early.
- **Notes:** The park is free and open every day, 06:00–22:00 from October to March. Parts can be closed in strong wind. The Palacio de Cristal may still be closed for repair work; its status is not confirmed, so plan to see it from outside. Roses will not be in flower in March.
- **Source:** https://www.madridcitytourism.com/puntos-de-interes/parque-del-retiro | checked: 2026-12-31 | note: Official tourism page. Address, free entry, winter hours and the list of sights.

### 13:00–14:00 — Squid sandwich at La Campana
- **ID:** madrid-la-campana-lunch
- **Place:** Bar La Campana
- **Address:** Calle de Botoneras 6, Madrid
- **Image query:** bocadillo de calamares Madrid
- **Directions:** From Sol metro, look at the square first: the Bear and Strawberry Tree statue and the Kilometre Zero plaque. Then walk along Calle Mayor and turn left into Plaza Mayor. Leave the square by the south-east corner. The bar is a few steps down Calle de Botoneras. Order at the counter and eat standing or on the square.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Other bars on the same street sell the same sandwich.
- **Notes:** The house dish is a fried squid sandwich. Guides give about EUR 4 a sandwich; check the board. Listed hours differ between sources, but all cover lunch. A vegetarian choice here is not confirmed. Paid from the food budget.
- **Source:** https://www.timeout.es/madrid/es/bares-y-pubs/la-campana | checked: 2026-12-31 | note: Address and daily opening 10:00–23:00. Another listing gives 09:00–23:00.

### 14:30–15:30 — Sol, Plaza Mayor, and Plaza de la Villa
- **ID:** madrid-arrival-evening
- **Place:** Puerta del Sol → Plaza Mayor → Mercado de San Miguel → Plaza de la Villa
- **Image query:** Plaza Mayor Madrid
- **Directions:** Walk around Plaza Mayor and see the painted Casa de la Panadería. Leave by the north-west arch. Look inside the Mercado de San Miguel but do not eat there; it is expensive. Continue west along Calle Mayor to Plaza de la Villa, the small old town-hall square.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** Puerta del Sol was seen on the way to lunch. All squares are open streets with no entry fee.

### 15:30–16:00 — Almudena Cathedral and the Royal Palace from outside
- **ID:** madrid-almudena-cathedral
- **Place:** Catedral de la Almudena → Plaza de la Armería
- **Address:** Calle de Bailén 10, Madrid
- **Image query:** Almudena Cathedral Madrid
- **Directions:** Keep walking west on Calle Mayor to Calle de Bailén and turn right. Go into the cathedral by the Calle de Bailén door. Then stand at the railings of Plaza de la Armería, between the cathedral and the palace, for the best free view of the palace front.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If a service is on, see the cathedral from outside and move on.
- **Notes:** The cathedral is free and open daily 10:00–20:30 from September to June. A donation of EUR 1 is suggested. It closes to visitors during services. The museum and dome cost extra and are not in the plan. The Royal Palace inside is paid; free palace hours for Indian passport holders are not confirmed, so see it from outside only.
- **Source:** https://www.madridcitytourism.com/puntos-de-interes/catedral-de-la-almudena | checked: 2026-12-31 | note: Official tourism page. Address, hours, free entry and suggested donation.

### 16:00–16:30 — Plaza de Oriente and Sabatini Gardens
- **ID:** madrid-sabatini-gardens
- **Place:** Plaza de Oriente → Jardines de Sabatini
- **Address:** Calle de Bailén 2, Madrid
- **Image query:** Jardines de Sabatini Madrid Royal Palace
- **Directions:** Walk north along Calle de Bailén. Plaza de Oriente is on the right, with statues and the opera house behind. The Sabatini Gardens are just past the palace on the left, down a wide stair. Sit by the pond; the north face of the palace is behind it.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** The gardens are free and listed as open every day. One guide gives 09:00–21:00 from October to April; the official page gives no hours.
- **Source:** https://www.madridcitytourism.com/puntos-de-interes/jardines-de-sabatini | checked: 2026-12-31 | note: Official tourism page. Address and free entry.

### 16:30–17:00 — Temple of Debod in daylight
- **ID:** madrid-debod-sunset
- **Place:** Plaza de España → Temple of Debod gardens
- **Address:** Calle de Ferraz 1, Madrid
- **Image query:** Temple of Debod gardens
- **Directions:** From the Sabatini Gardens walk north to Plaza de España. Cross the square and go up Calle de Ferraz; the temple is in the park on the left. Walk past the temple to the terrace at the back for the view over Casa de Campo and the palace. Stay for sunset, then take the metro back from Plaza de España.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Skip if tired.
- **Notes:** The park and terrace are free and open. The inside of the temple is also free: Tuesday to Sunday 10:00–20:00 in winter, last entry 19:30. A free slot can be booked at madrid.es/debodreservas; without one, entry is not promised. Check the sunset time on the day. Bring a jacket; it gets cold and windy on the terrace. This is now a short daylight stop so that you reach the Prado for its free evening; the sunset here is dropped.
- **Source:** https://www.madridcitytourism.com/puntos-de-interes/templo-de-debod | checked: 2026-12-31 | note: Official tourism page. Address, free entry, winter hours and booking link.

### 17:30–20:00 — Prado Museum, free evening
- **ID:** madrid-prado-free
- **Place:** Museo del Prado, Goya entrance
- **Address:** Calle de Ruiz de Alarcón 23, 28014 Madrid
- **Image query:** Museo del Prado Madrid Goya entrance
- **Directions:** From the Temple of Debod take the metro or a bus across the centre to the Prado, about 25 minutes; check the route on your map app. Join the free-entry queue at the Goya entrance by 17:30. Doors for free entry open at 18:00. Head first for Velázquez's Las Meninas, Goya's Black Paintings and Bosch's Garden of Earthly Delights.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the queue is too long to get in by 18:45, walk 10 minutes to the Reina Sofía, which is free from 19:00.
- **Notes:** Free Monday to Saturday 18:00–20:00, permanent collection only. Guides say the free ticket is given at the Goya entrance ticket office and that the weekday queue starts about 45 minutes before; sources disagree on whether it can be booked online. The official page could not be opened today.
- **Source:** https://www.artvisitguide.com/prado-museum-madrid-free-admission/ | checked: 2027-01-01 | note: Free hours, Goya entrance and queue advice; third-party guide.

## 2027-03-12 — Toledo day trip: old town, bridges, and the river path
- **ID:** day-04
- **City:** Madrid
- **Timezone:** Europe/Madrid
- **Summary:** Train to Toledo. Walk in over the Alcántara bridge, see the old town from outside, and eat carcamusas at Bar Ludeña. Then the Jewish Quarter, the San Martín bridge, and the flat river path back to the station. No paid entries. Friday.

### 09:15–09:49 — Train to Toledo
- **ID:** madrid-toledo-daytrip
- **Place:** Madrid Atocha → Toledo station
- **Image query:** Train to Toledo
- **Directions:** Book both directions; reach Atocha 30 minutes early. Take the city bus or a taxi from Toledo station to Zocodover.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 2321 INR
- **Fallback:** Stay in Madrid if trains are full.
- **Notes:** Fare covers both directions; 85% refundable. Atocha has an X-ray bag check and Toledo trains board from the ground floor, so arrive 30 minutes early.
- **Source:** https://www.thetrainline.com/en/train-times/madrid-to-toledo | checked: 2026-12-31 | note: Live fare and times.

### 09:55–10:20 — Walk in over the Alcántara bridge
- **ID:** toledo-station-walk
- **Place:** Toledo station → Puente de Alcántara → Plaza de Zocodover
- **Image query:** Puente de Alcántara Toledo
- **Directions:** Look at the tiled station hall first. Then follow the signs for the old town on foot. Cross the river on the old stone Alcántara bridge, which is for walkers only. Go up the hill to Plaza de Zocodover. The climb is steep; use the escalators if they are running.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Take a city bus from the station to Zocodover. A guide lists lines 5, 61, 62 and 511 and a fare of about EUR 1.50; confirm at the stop.
- **Notes:** The walk takes 20 to 25 minutes. The bridge is free and open at all hours. Which escalators serve this route, and their hours, are not confirmed.
- **Source:** https://lamaletainquieta.com/como-ir-madrid-toledo/ | checked: 2026-12-31 | note: Walking time, bus lines and fare. Not an official site; the city tourism site did not load.

### 10:20–11:15 — Zocodover and the Alcázar library view
- **ID:** toledo-old-town-walk
- **Place:** Plaza de Zocodover → Alcázar → Biblioteca de Castilla-La Mancha
- **Image query:** Toledo Alcázar skyline
- **Directions:** Start in Plaza de Zocodover, the main square. Walk up Cuesta de Carlos V to the Alcázar, the big square fortress. Do not buy the museum ticket. Follow the signs marked "Biblioteca" to the library's own door and take the lift to the top floor. The reading rooms and café look out over the roofs and the river.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the library is closed, walk around the outside of the Alcázar and look out from its terraces.
- **Notes:** The library is a public library with free entry. Listings give Monday to Friday opening from 08:30 or 09:00 to 21:00; the official site did not load, so the Friday hours are not confirmed. Be quiet inside and carry ID in case it is asked for.
- **Source:** https://lamaletainquieta.com/alcazar-de-toledo/ | checked: 2026-12-31 | note: Free library entrance separate from the museum, top-floor café with views. Not an official site.
- **Source:** https://turismo.toledo.es/prepara-tu-viaje/como-llegar.html | checked: 2026-12-14 | note: Station-to-centre buses.

### 11:15–12:45 — Cathedral square and the old lanes
- **ID:** toledo-cathedral-square
- **Place:** Calle Comercio → Toledo Cathedral → Plaza del Ayuntamiento
- **Image query:** Toledo Cathedral Plaza del Ayuntamiento
- **Directions:** Walk back to Zocodover and take Calle Comercio, the main shopping lane, downhill. It leads to the cathedral. Walk all the way around the building to see the doors and the tower. Sit in Plaza del Ayuntamiento, facing the main front. Then wander the narrow lanes back up towards Zocodover for lunch.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** The cathedral inside is a paid visit and is not in the plan. The outside and the square are free. Use an offline map; the lanes are confusing.

### 13:00–14:15 — Carcamusas at Bar Ludeña
- **ID:** toledo-ludena-lunch
- **Place:** Bar Ludeña
- **Address:** Plaza de la Magdalena 10, 45001 Toledo
- **Image query:** carcamusas Toledo
- **Directions:** The bar is on a small square just south of Zocodover, two minutes on foot. Arrive before 13:30; it fills up after that. Share one portion of carcamusas with bread, then order more if hungry.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is full or closed, eat a set lunch menu at another bar around Plaza de la Magdalena.
- **Notes:** Carcamusas is a local pork and tomato stew, so it is not vegetarian. A 2026 guide gives EUR 8 to 12 for a portion to share and EUR 15 to 20 for the set menu. One listing gives lunch hours of 13:00–16:00; opening hours and the closing day are not confirmed. Paid from the food budget. A weekday menú del día (set lunch, roughly 13:00–16:00, about EUR 15 on the 2026 national average) is the best-value meal in Spain; ask if they have one.
- **Source:** https://lamaletainquieta.com/carcamusas-toledo/ | checked: 2026-12-31 | note: Address, 2026 prices and the tip to arrive before 13:30. Not an official site.

### 14:30–15:40 — Mirador del Valle, the classic view of Toledo
- **ID:** toledo-mirador-valle
- **Place:** Plaza de Zocodover → Mirador del Valle
- **Image query:** Mirador del Valle Toledo view
- **Directions:** Walk back to Plaza de Zocodover and take city bus line 71. Get off at the stop "Carretera Circunvalación (Mirador Ermita)". The viewpoint faces the whole old town across the river, with the cathedral and the Alcázar on the skyline. Check the time of the bus back before you leave the stop.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If the bus times do not fit, skip it; the Tránsito balcony later gives a river view for free.
- **Notes:** The viewpoint is open and free. The bus fare and timetable for line 71 are not confirmed; pay the driver.
- **Source:** https://findit.city/en/spain/toledo/transport/bus/71 | checked: 2027-01-01 | note: Line 71 route and the Mirador stop; third-party listing.

### 15:45–16:40 — Jewish Quarter and the Tránsito viewpoint
- **ID:** toledo-jewish-quarter
- **Place:** Calle Santo Tomé → Paseo del Tránsito → Monasterio de San Juan de los Reyes
- **Address:** Calle de los Reyes Católicos 17, 45002 Toledo
- **Image query:** San Juan de los Reyes Toledo
- **Directions:** From the cathedral walk west along Calle de la Trinidad and Calle Santo Tomé into the Jewish Quarter. Go downhill to Paseo del Tránsito. About 200 metres west of the Tránsito Synagogue there is a balcony over the river and the hills. Then follow Calle de los Reyes Católicos to the monastery of San Juan de los Reyes. Look at the iron chains hanging on its outside wall.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** The synagogues, the Santo Tomé church and the monastery cloister are paid visits and are not in the plan. The address is for the monastery. Marzipan is sold in shops on Calle Santo Tomé if you want a small sweet. Toledo is famous for marzipan. Buy a few pieces by weight at Obrador Santo Tomé, Calle Santo Tomé 3, listed as open 09:00–21:00 daily. Very cheap boxes (around EUR 15 a kilo) in the Zocodover window shops are factory-made.
- **Source:** https://lamaletainquieta.com/miradores-puentes-toledo/ | checked: 2026-12-31 | note: Paseo del Tránsito balcony and how to reach it. Not an official site.
- **Source:** https://lamaletainquieta.com/mazapan-toledo/ | checked: 2027-01-01 | note: Marzipan shop address, hours and buying advice; travel blog.

### 16:40–18:10 — San Martín bridge and the river path back
- **ID:** toledo-river-path
- **Place:** Puerta del Cambrón → Puente de San Martín → Senda Ecológica del Tajo → Puente de Alcántara → Toledo station
- **Image query:** Puente de San Martín Toledo
- **Directions:** From the monastery walk down through the Puerta del Cambrón gate to the San Martín bridge. Walk out to the middle of the bridge for the view, then come back to the town side. Go down to the paved path beside the river and follow it with the water all the way to the Alcántara bridge. Cross the bridge and walk to the station.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the path is closed, wet or you are tired, walk back through the old town to Zocodover instead, about 20 minutes, and take the bus or walk down to the station.
- **Notes:** The path is flat and paved, 3.5 km between the two bridges, and takes 45 minutes to 1 hour. Both bridges are free and open at all hours. Start the path by 16:45 at the latest. Path closures after heavy rain are not confirmed either way; ask at the tourist office in the morning. Keep a steady pace: this now ends 35 minutes before the 18:45 train.
- **Source:** https://lamaletainquieta.com/rio-tajo-toledo/ | checked: 2026-12-31 | note: Path length, surface, walking time and access by Puerta del Cambrón. Not an official site.

### 18:45–19:19 — Train back from Toledo
- **ID:** toledo-return
- **Place:** Toledo station → Madrid Atocha
- **Image query:** Train back from Toledo
- **Directions:** Leave Zocodover early enough to arrive 30 minutes before the booked train. Pack tonight.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 0 INR
- **Notes:** Included in the return fare.

## 2027-03-13 — La Latina morning, then the train to Barcelona
- **ID:** day-05
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Check out and leave the bags. Walk to a hidden garden and a viewpoint in La Latina, eat at the Cebada market, then take the train and check into the Hampton the day before the Summit. Saturday.

### 10:00–10:30 — Check out and leave the bags
- **ID:** madrid-checkout
- **Place:** Ok Hostel Madrid
- **Address:** Calle Juanelo 24, 28012 Madrid
- **Image query:** Check out and a slow morning
- **Directions:** Check out and ask reception to hold the bags until 13:00. Keep passports, train tickets and valuables with you.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Notes:** Whether bag storage is free is not confirmed; ask the day before.

### 10:30–11:00 — Anglona garden and Las Vistillas viewpoint
- **ID:** madrid-la-latina-walk
- **Place:** Plaza de la Paja → Jardín del Príncipe de Anglona → Jardín de las Vistillas
- **Address:** Plaza de la Paja 6, Madrid
- **Image query:** Jardín del Príncipe de Anglona Madrid
- **Directions:** Walk west from the hostel past La Latina metro and Plaza de la Cebada to Plaza de la Paja, about 10 minutes. The small walled garden is at the low end of the square; go in by the gate. Then walk on to Calle de la Morería and the Vistillas garden, Calle de la Morería 12. Its terraces look over the river valley and Casa de Campo. Walk back the same way.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain, go straight to the market and have a long coffee.
- **Notes:** The Anglona garden is free and open every day, 10:00–22:00 from March to September. The Vistillas garden is free with open access. The address is for the Anglona garden. Walking times are estimates.
- **Source:** https://www.madridcitytourism.com/puntos-de-interes/jardines-del-principe-de-anglona | checked: 2026-12-31 | note: Official tourism page. Address, free entry and hours.
- **Source:** https://www.madridcitytourism.com/puntos-de-interes/jardin-de-las-vistillas | checked: 2026-12-31 | note: Official tourism page. Address, free access and the view.

### 11:10–11:45 — Changing of the guard at the Royal Palace
- **ID:** madrid-guard-change
- **Place:** Royal Palace, Puerta del Príncipe (Calle de Bailén)
- **Image query:** Royal Palace Madrid changing of the guard
- **Directions:** From Las Vistillas walk north over the viaduct on Calle de Bailén, about 10 minutes. The Puerta del Príncipe is the palace gate on Calle de Bailén. Watch the sentries and horse guards change, then walk back to La Latina for lunch.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is cancelled, spend the time in the Anglona garden as first planned.
- **Notes:** Free, no ticket. Held Wednesdays and Saturdays 11:00–14:00 from September to June; cancelled in rain or for official events. The 2027 calendar is not confirmed.
- **Source:** https://lamaletainquieta.com/cambio-guardia-palacio-real/ | checked: 2027-01-01 | note: Days, hours and gate; travel blog, not official.

### 12:00–12:45 — Early lunch at Mercado de la Cebada
- **ID:** madrid-cebada-lunch
- **Place:** Mercado de la Cebada
- **Address:** Plaza de la Cebada, 28005 Madrid
- **Image query:** Mercado de la Cebada Madrid
- **Directions:** The market is the large building with coloured domes beside La Latina metro, five minutes from the hostel. Walk both floors first. Eat at one of the food stalls, and buy fruit and a sandwich for the train.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If the stalls are shut, buy a sandwich at a bakery on Calle de Toledo.
- **Notes:** This is a working neighbourhood market, not a tourist food hall. The official listing gives Saturday hours of 09:00–18:00; another guide says it closes at 14:00, so go before then. Stall prices are not confirmed. Paid from the food budget.
- **Source:** https://www.timeout.es/madrid/es/tiendas/mercado-de-la-cebada | checked: 2026-12-31 | note: Location and Saturday morning opening. The city listing gives longer Saturday hours.

### 13:00–14:15 — Collect the bags and go to Atocha
- **ID:** madrid-to-atocha
- **Place:** Ok Hostel Madrid → Tirso de Molina → Madrid Atocha
- **Image query:** Madrid Atocha station
- **Directions:** Collect the bags at 13:00. Walk to Tirso de Molina and take metro line 1 three stops to Atocha. Follow the signs for high-speed departures and find the Ouigo gate. Be at the gate by 14:50.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Take a taxi from the hostel if the bags are heavy or time is short.
- **Notes:** The metro fare is not confirmed. Fill water bottles before the train.

### 15:20–18:38 — Train to Barcelona
- **ID:** madrid-barcelona
- **Place:** Madrid Atocha → Barcelona Sants
- **Image query:** Train to Barcelona
- **Directions:** Ouigo asks you to be at the gate 30 minutes early; it closes 5 minutes before departure.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 2610 INR
- **Fallback:** Any later train the same day.
- **Notes:** Non-refundable; changes cost 30% of the fare. Bags: one 55x35x25 cm and one 36x27x15 cm. On arrival at Sants, buy a T-casual (10 rides, EUR 13.60, one person per card) at the machine before taking the metro to the hotel: a EUR 3 single ticket allows no transfer. The card is not valid at the airport metro stations. Sants is a pickpocket hotspot, so carry your bag in front. Ouigo boarding at Atocha: be there 30 minutes early; access closes 5 minutes before departure. Bag limits are 55x35x25 cm plus 36x27x15 cm.
- **Source:** https://www.thetrainline.com/en/train-times/madrid-to-barcelona | checked: 2026-12-31 | note: Live fare and times.
- **Source:** https://www.ouigo.com/es/condiciones-generales-de-transporte-ouigo | checked: 2027-01-01 | note: Official Ouigo boarding time and bag sizes.

### 19:00–20:00 — Check into the Hampton
- **ID:** barcelona-hotel-checkin
- **Place:** Barcelona Sants → Hampton by Hilton Barcelona Fira Gran Via
- **Image query:** Check into the Hampton
- **Directions:** Taxi to Plaza de Europa 33, or Metro to Plaça d'Espanya and FGC to Europa | Fira.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Notes:** Needs the company booking to start on 13 March.

### 20:15–21:30 — Dinner and groceries near the hotel
- **ID:** barcelona-arrival-dinner
- **Place:** Plaça d'Europa area
- **Image query:** Dinner and groceries near the hotel Barcelona
- **Directions:** Eat nearby and buy breakfast, water, and snacks; many shops close on Sunday.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 13.6 EUR
- **Source:** https://www.tmb.cat/en/barcelona-fares-metro-bus/transport-ticket-fares | checked: 2027-01-01 | note: T-casual EUR 13.60 in 2027; one person per card.
- **Notes:** The cost shown is one T-casual. The week uses about 20 rides each if you take the metro to the venue every morning, so either walk the commute or expect to buy a second card (another EUR 13.60).

## 2027-03-14 — CNCF Maintainer Summit
- **ID:** day-06
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Summit day at Fira Gran Via. Then Plaça Reial, the Cathedral square, Santa Maria del Mar, and tapas in El Born. Badge pickup opens at 08:30.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-31 | note: Sunday badge pickup hours.

### 08:00–08:30 — Hotel to the Fira North Access
- **ID:** barcelona-fira-walk-day-06
- **Place:** Hampton by Hilton Barcelona Fira Gran Via → Fira Gran Via North Access
- **Address:** Carrer del Foc 37, 08038 Barcelona
- **Image query:** Fira Gran Via Barcelona entrance
- **Directions:** Walk about 5 minutes to Europa | Fira station. Take metro L9 Sud one stop to Fira. Walk about 5 minutes along Carrer de la Botànica to the North Access.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Walk the whole way round the outside of the venue. The walking time is not confirmed, so leave early the first time.
- **Notes:** The metro uses one ride of the T-casual. The KubeCon page lists only the North Access. The South Access on Av. Joan Carles I is closer to the hotel, but it is not confirmed as open for this event. Barcelona pickpockets are most active on metro lines L1, L3 and L5, at Sants, Plaça Catalunya, Diagonal and Sagrada Família, at 08:00–09:30 and 17:00–20:00. Watch for a crush at the train doors and a bump from behind; keep your bag in front and never on a chair back. If robbed, block your cards, then get a signed police report (call 112). Do not eat on La Rambla or anywhere with photo menus on the pavement. March here is about 15–18°C by day and 7–10°C at night.
- **Source:** https://guestevents.firabarcelona.com/app/uploads/2026/07/gv-howtogethere-overall-2021_01.07.26-2.pdf | checked: 2026-12-31 | note: Fira map: North Access at C/ Foc 37, 5 minutes on foot from Fira metro.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/venue-travel/ | checked: 2026-12-31 | note: North Access entrance; L9 Sud stations Fira and Europa | Fira.

### 08:30–17:30 — CNCF Maintainer Summit
- **ID:** maintainer-summit-2027
- **Place:** Fira Gran Via North Access
- **Image query:** CNCF Maintainer Summit
- **Directions:** Enter at Carrer del Foc 37. Collect the badge first (pickup 08:30–17:30 on Sunday); carry registration approval and ID. The agenda and start time are not published yet; CNCF says the schedule will be announced on 6 January 2027.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/features-add-ons/maintainer-summit/ | checked: 2026-12-31 | note: Date, venue, and eligibility.
- **Notes:** A KubeCon ticket alone is not enough; the Summit needs separate approval. The format is mostly unconference: a main track, growing contributors, CI/CD and distribution, and 35-minute project meetings. Whether lunch or an evening reception is included is not stated. The times in this step are placeholders until the schedule is out.

### 18:30–19:15 — Roman Barcelona under Plaça del Rei, free on Sunday
- **ID:** barcelona-muhba
- **Place:** MUHBA Plaça del Rei
- **Address:** Plaça del Rei, 08002 Barcelona
- **Image query:** MUHBA Plaça del Rei Roman ruins Barcelona
- **Directions:** Take the metro to Jaume I. The museum entrance is on Plaça del Rei. A lift takes you below the square to walk through the streets, laundries and wine works of Roman Barcino.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is closed or needs a booking you do not have, do the full Gothic Quarter walk from Plaça Reial instead.
- **Notes:** Free every Sunday from 15:00. The city page lists Sunday hours 10:00–20:00, but one ticket site lists a 14:30 close, and whether a free booking is needed is not confirmed. Check the museum site that week.
- **Source:** https://www.barcelona.cat/museuhistoria/en/centres-opening-times-0 | checked: 2027-01-01 | note: Official hours and free Sunday afternoons.

### 19:15–19:40 — Plaça Reial to the Cathedral
- **ID:** barcelona-gothic-born
- **Place:** Las Ramblas → Plaça Reial → Pont del Bisbe → Plaça de Sant Felip Neri → Barcelona Cathedral
- **Image query:** Pont del Bisbe Gothic Quarter Barcelona
- **Directions:** FGC from Europa | Fira to Plaça Espanya, then metro L3 to Liceu. Step off Las Ramblas into Plaça Reial. Walk up to Carrer del Bisbe and pass under the Pont del Bisbe bridge. Turn onto Carrer de Sant Sever for the quiet Plaça de Sant Felip Neri. Finish in front of the Cathedral at Pla de la Seu.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Eat near the hotel if the Summit runs late.
- **Notes:** See the Cathedral from the square only; going inside is paid. Sunset is around 19:00. Watch your phone and bag on Las Ramblas and near the Cathedral. Shortened to make room for the Roman city: start at the Cathedral square and Pont del Bisbe, which are next to Plaça del Rei, and leave Plaça Reial for another evening.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/venue-travel/ | checked: 2026-12-31 | note: Venue entrance and transport.
- **Source:** https://barcelonaurbana.com/en/blog/gothic-quarter-barcelona-walking-route | checked: 2026-12-31 | note: Route from the Cathedral by Carrer del Bisbe and Carrer de Sant Sever to Sant Felip Neri; stops are within 10 minutes of each other.
- **Source:** https://catedralbcn.org/en/ | checked: 2026-12-31 | note: Cathedral address Pla de la Seu s/n.

### 19:40–20:05 — Santa Maria del Mar and Passeig del Born
- **ID:** barcelona-born-santa-maria
- **Place:** Santa Maria del Mar → Passeig del Born
- **Address:** Plaça de Santa Maria, 1, 08003 Barcelona
- **Image query:** Santa Maria del Mar Barcelona
- **Directions:** Walk from the Cathedral across Via Laietana into El Born. See the church front from the square, then walk along Passeig del Born behind it.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Skip this and go straight to dinner if you are tired.
- **Notes:** Several listings say the church is open until 20:30 and free after 18:00, but Sunday hours are not confirmed. The outside is enough. Entry to the church is reported as free outside its paid visiting hours, which end at 18:00, so go inside.
- **Source:** https://barcelonahacks.com/basilica-de-santa-maria-del-mar/ | checked: 2026-12-31 | note: Third-party listing of address and hours; sources differ on paid hours.

### 20:05–21:00 — Tapas at Bormuth
- **ID:** barcelona-born-dinner
- **Place:** Bormuth
- **Address:** Carrer del Rec 31, 08003 Barcelona
- **Image query:** patatas bravas tapas Barcelona
- **Directions:** Walk to the far end of Passeig del Born and turn onto Carrer del Rec. After dinner, take metro L4 from Jaume I to Urquinaona, L1 to Espanya, then FGC to Europa | Fira. You should be back by about 21:30.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Eat near the hotel if El Born is too crowded.
- **Notes:** Listed as open on Sundays from 12:00. A June 2026 menu record shows bravas at EUR 6 and a tortilla pincho at EUR 6.50; check the menu. Paid from the food budget.
- **Source:** https://mesprestiges.com/en/barcelona/places/bormuth | checked: 2026-12-31 | note: Address, hours Sun–Thu 12:00–01:30, and June 2026 menu prices.

## 2027-03-15 — KubeCon co-located events
- **ID:** day-07
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Co-located events. Then the Gaudí house fronts on Passeig de Gràcia, Casa Vicens, and tapas in Gràcia.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-31 | note: Official schedule.

### 08:30–09:00 — Hotel to the Fira North Access
- **ID:** barcelona-fira-walk-day-07
- **Place:** Hampton by Hilton Barcelona Fira Gran Via → Fira Gran Via North Access
- **Address:** Carrer del Foc 37, 08038 Barcelona
- **Image query:** Fira Gran Via Barcelona entrance
- **Directions:** Walk about 5 minutes to Europa | Fira station. Take metro L9 Sud one stop to Fira. Walk about 5 minutes along Carrer de la Botànica to the North Access.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Walk the whole way; the walking time is not confirmed.
- **Notes:** Leave earlier if you still need a badge; pickup opens at 07:30. The metro uses one ride of the T-casual.
- **Source:** https://guestevents.firabarcelona.com/app/uploads/2026/07/gv-howtogethere-overall-2021_01.07.26-2.pdf | checked: 2026-12-31 | note: Fira map: North Access at C/ Foc 37, 5 minutes on foot from Fira metro.

### 09:30–18:00 — KubeCon co-located events
- **ID:** kubecon-europe-2027
- **Place:** Fira Gran Via
- **Image query:** KubeCon co-located events
- **Directions:** Badge pickup 07:30–17:30. Co-located events start at 09:30 and the full-day ones end at 18:00. Pick one event, or one morning and one afternoon half-day. Lunch for the lightning-talk track is "on own" at 12:55–13:40; the co-located page marks its breaks and lunch as for All-Access pass holders.
- **Booking status:** booked
- **Booking required:** no
- **Cost:** TBD
- **Notes:** Co-located events need an All-Access pass. Project Lightning Talks also run today. If the conference gives no lunch today, look for a menú del día nearby (about EUR 16 on the 2026 Catalonia average). Full day 09:30–18:00: Agentics Day: MCP + Agents, ArgoCon, BackstageCon, Cloud Native AI + Inference Day, Observability Day, Open Source SecurityCon, Open Sovereign AI + Cloud Day, Platform Engineering Day. Morning 09:30–13:00: Buildpacks Summit, CiliumCon, FluxCon, KeycloakCon, OpenTofu Day. Afternoon 13:50–18:00: Kubernetes on Edge Day, NeoCloudCon, OpenShellCon. Project Lightning Talks run 10:00–17:41 in Hall 8.0 and are open to every pass. No official evening event is listed today.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/co-located-events/cncf-hosted-co-located-schedule/ | checked: 2027-01-01 | note: Official co-located events list and times for Monday 15 March.

### 18:45–19:30 — Passeig de Gràcia and Gaudí façades
- **ID:** barcelona-passeig-gracia
- **Place:** Casa Lleó Morera → Casa Amatller → Casa Batlló → Casa Milà
- **Image query:** Casa Batlló façade evening Barcelona
- **Directions:** FGC to Plaça Espanya, then metro L3 to Passeig de Gràcia. Three famous houses stand on one block: Casa Lleó Morera, Casa Amatller, and Casa Batlló at number 43. See them from the pavement across the street. Then walk a few blocks uphill to Casa Milà (La Pedrera) on the other side of the avenue.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Swap with Wednesday if tired.
- **Notes:** Street view only; going inside any of the houses is paid. Sunset is around 19:00.
- **Source:** https://www.casabatllo.es/en/antoni-gaudi/casa-batllo/history/ | checked: 2026-12-31 | note: Casa Batlló at Passeig de Gràcia 43 and the neighbouring houses of the block.

### 19:30–20:15 — Casa Vicens and the Gràcia squares
- **ID:** barcelona-gracia-squares
- **Place:** Casa Vicens → Plaça del Sol → Plaça de la Vila de Gràcia
- **Address:** Carrer de les Carolines, 20-26, 08012 Barcelona
- **Image query:** Casa Vicens Gaudí exterior
- **Directions:** Keep walking uphill from Casa Milà along Carrer Gran de Gràcia. Turn left onto Carrer de les Carolines to see Casa Vicens, Gaudí's first house, from the street. Walk back down through Plaça del Sol to Plaça de la Vila de Gràcia and its clock tower.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Skip Casa Vicens and go straight to the squares if you are short of time.
- **Notes:** Walking times between these stops are not confirmed; the uphill walk from Casa Milà is the longest part. Fontana (L3) is the nearest metro if you want to save your legs.
- **Source:** https://casavicens.org/plan-your-visit/ | checked: 2026-12-31 | note: Casa Vicens address.

### 20:15–21:00 — Tapas at La Xula Taperia
- **ID:** barcelona-gracia-dinner
- **Place:** La Xula Taperia
- **Address:** Carrer de la Mare de Déu dels Desemparats 18, Barcelona
- **Image query:** tapas bar Gràcia Barcelona
- **Directions:** Walk a few streets from Plaça de la Vila de Gràcia. After dinner, take metro L3 from Fontana to Espanya, then FGC to Europa | Fira. You should be back by about 21:45.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is closed, try Nou Candanchú at Plaça de la Vila de Gràcia 9; its Monday hours are not confirmed either.
- **Notes:** Monday opening is not confirmed: one listing says Monday from 17:00 to midnight, another says closed on Mondays. Listed in the cheapest price band. It is small and fills up. Paid from the food budget.
- **Source:** https://www.timeout.com/barcelona/bars-and-pubs/la-xula-taperia | checked: 2026-12-31 | note: Listing with Monday 17:00–midnight and lowest price band; other listings differ on address number and Monday hours.

## 2027-03-16 — KubeCon day 1
- **ID:** day-08
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Keynotes, sessions, and the evening KubeCrawl at the venue. A quiet night near the hotel.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-31 | note: Official schedule.

### 08:30–09:00 — Hotel to the Fira North Access
- **ID:** barcelona-fira-walk-day-08
- **Place:** Hampton by Hilton Barcelona Fira Gran Via → Fira Gran Via North Access
- **Address:** Carrer del Foc 37, 08038 Barcelona
- **Image query:** Fira Gran Via Barcelona entrance
- **Directions:** Walk about 5 minutes to Europa | Fira station. Take metro L9 Sud one stop to Fira. Walk about 5 minutes along Carrer de la Botànica to the North Access.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Walk the whole way; the walking time is not confirmed.
- **Notes:** Registration opens at 08:00 and keynotes start at 09:30. Expect queues at the doors on the first main day. The metro uses one ride of the T-casual.
- **Source:** https://guestevents.firabarcelona.com/app/uploads/2026/07/gv-howtogethere-overall-2021_01.07.26-2.pdf | checked: 2026-12-31 | note: Fira map: North Access at C/ Foc 37, 5 minutes on foot from Fira metro.

### 09:00–18:30 — KubeCon day 1
- **ID:** kubecon-main-day-1
- **Place:** Fira Gran Via
- **Image query:** KubeCon day 1
- **Directions:** Registration from 08:00. Keynotes 09:30–11:15 in Hall 6. Coffee 11:15–12:00. Solutions Showcase 11:15–17:45 in Halls 5 and 7. Sessions 12:00–13:20. Lunch 13:20–15:20. Sessions 15:20–16:40, coffee 16:40–17:10, then sessions 17:10–17:40 and 18:00–18:30.
- **Booking status:** booked
- **Booking required:** no
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2027-01-01 | note: Official schedule, Tuesday 16 March; some block times read from a page summary.

### 18:30–20:00 — KubeCrawl and CloudNativeFest
- **ID:** kubecon-kubecrawl
- **Place:** Fira Gran Via Solutions Showcase
- **Image query:** KubeCrawl and CloudNativeFest Barcelona
- **Directions:** Stay at the venue after the last session. It runs 18:30–20:00 in the Solutions Showcase, Halls 5 and 7, with food and drinks at the sponsor booths, so it can serve as dinner. No separate registration is listed.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-31 | note: Published session times.

### 20:30–21:15 — Walk back and a late bite at Gran Via 2
- **ID:** barcelona-granvia2-supper
- **Place:** Fira Gran Via → Plaça d'Europa → Gran Via 2 shopping centre
- **Address:** Avinguda de la Granvia, 75, 08908 L'Hospitalet de Llobregat
- **Image query:** Plaça d'Europa L'Hospitalet towers night
- **Directions:** Take L9 Sud from Fira back to Europa | Fira, or walk. Cross Plaça d'Europa to the Gran Via 2 shopping centre, a few minutes from the hotel. Eat something small there if the KubeCrawl food was not enough.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Skip this and go straight to the hotel if you ate at the KubeCrawl.
- **Notes:** Move this later if the KubeCrawl runs on. A directory lists the centre as open Monday to Saturday 10:00–22:00; restaurant hours are not confirmed. Paid from the food budget.
- **Source:** https://barcelona.com/barcelona_directory/shops/centro_comercial_gran_via_2 | checked: 2026-12-31 | note: Address and general opening hours; restaurant hours not listed.

## 2027-03-17 — KubeCon day 2
- **ID:** day-09
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Conference day. In the evening, the Sagrada Família and Sant Pau from outside, and dinner on Avinguda de Gaudí.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-31 | note: Official schedule.

### 08:30–09:00 — Hotel to the Fira North Access
- **ID:** barcelona-fira-walk-day-09
- **Place:** Hampton by Hilton Barcelona Fira Gran Via → Fira Gran Via North Access
- **Address:** Carrer del Foc 37, 08038 Barcelona
- **Image query:** Fira Gran Via Barcelona entrance
- **Directions:** Walk about 5 minutes to Europa | Fira station. Take metro L9 Sud one stop to Fira. Walk about 5 minutes along Carrer de la Botànica to the North Access.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Walk the whole way; the walking time is not confirmed.
- **Notes:** Keynotes start at 09:30. The metro uses one ride of the T-casual.
- **Source:** https://guestevents.firabarcelona.com/app/uploads/2026/07/gv-howtogethere-overall-2021_01.07.26-2.pdf | checked: 2026-12-31 | note: Fira map: North Access at C/ Foc 37, 5 minutes on foot from Fira metro.

### 09:00–18:00 — KubeCon day 2
- **ID:** kubecon-main-day-2
- **Place:** Fira Gran Via
- **Image query:** KubeCon day 2
- **Directions:** Registration from 08:30. Keynotes 09:30–11:00. Coffee 11:00–11:30. Solutions Showcase 11:00–17:30. Sessions and lightning talks from 11:30. Lunch 12:50–14:50, with poster sessions 13:50–14:50. Coffee 16:10–16:40. The last sessions run 17:30–18:00.
- **Booking status:** booked
- **Booking required:** no
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2027-01-01 | note: Official schedule, Wednesday 17 March.

### 18:45–19:30 — Sagrada Família
- **ID:** barcelona-sagrada-familia
- **Place:** Sagrada Família → Plaça de Gaudí
- **Image query:** Sagrada Família Barcelona
- **Directions:** Metro L9 Sud from Europa | Fira to Collblanc, then L5 to Sagrada Família. Walk round the outside to see both main façades. The best view is across the pond in Plaça de Gaudí.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** Going inside is optional and paid; tickets are sold online only. Park Güell is left out because visitor entry ends at 15:30, during the conference.
- **Source:** https://sagradafamilia.org/en/schedules-how-to-get | checked: 2026-12-31 | note: March weekdays 09:00–19:00; metro L2 and L5.

### 19:30–20:10 — Avinguda de Gaudí to Sant Pau
- **ID:** barcelona-sant-pau-exterior
- **Place:** Avinguda de Gaudí → Sant Pau Recinte Modernista
- **Address:** Carrer de Sant Antoni Maria Claret, 167, 08025 Barcelona
- **Image query:** Sant Pau Recinte Modernista Barcelona exterior
- **Directions:** From the Sagrada Família, walk up Avinguda de Gaudí, a wide walking street. It takes 10 to 15 minutes. The old hospital's brick and tile entrance pavilion faces you at the top. Look back down the street for the view of the Sagrada Família towers.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Skip this and go straight to dinner if the conference ran late.
- **Notes:** See it from the street and the gate only; the visit inside is paid. Do not walk into the working hospital next door.
- **Source:** https://www.barcelona-tickets.com/sant-pau-hospital-barcelona/location-getting-there-directions/ | checked: 2026-12-31 | note: Third-party guide: address and the 10-minute walk up Avinguda de Gaudí.

### 20:15–21:00 — Dinner near Avinguda de Gaudí
- **ID:** barcelona-gaudi-dinner
- **Place:** Avinguda de Gaudí
- **Image query:** Avinguda de Gaudí Barcelona terrace
- **Directions:** Avinguda de Gaudí is the pedestrian street between the Sagrada Família and Sant Pau, lined with cafés and bars. Check the menu prices at the door and choose a set menu or tapas.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Buy food at a supermarket near the hotel.
- **Notes:** No place is named because none was checked. Paid from the food budget.

## 2027-03-18 — KubeCon day 3
- **ID:** day-10
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** Last conference day, ending 16:30. Then the Picasso Museum on its free afternoon, Montjuïc, the Magic Fountain and pintxos.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2026-12-31 | note: Official schedule.

### 08:30–09:00 — Hotel to the Fira North Access
- **ID:** barcelona-fira-walk-day-10
- **Place:** Hampton by Hilton Barcelona Fira Gran Via → Fira Gran Via North Access
- **Address:** Carrer del Foc 37, 08038 Barcelona
- **Image query:** Fira Gran Via Barcelona entrance
- **Directions:** Walk about 5 minutes to Europa | Fira station. Take metro L9 Sud one stop to Fira. Walk about 5 minutes along Carrer de la Botànica to the North Access.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Walk the whole way; the walking time is not confirmed.
- **Notes:** Keynotes start at 09:30. The metro uses one ride of the T-casual; check how many rides are left for tonight and tomorrow.
- **Source:** https://guestevents.firabarcelona.com/app/uploads/2026/07/gv-howtogethere-overall-2021_01.07.26-2.pdf | checked: 2026-12-31 | note: Fira map: North Access at C/ Foc 37, 5 minutes on foot from Fira metro.

### 09:00–16:30 — KubeCon day 3
- **ID:** kubecon-main-day-3
- **Place:** Fira Gran Via
- **Image query:** KubeCon day 3
- **Directions:** Registration 08:30–16:30. Keynotes 09:30–11:00. Coffee 11:00–11:30. The Solutions Showcase closes early, at 14:30, so visit booths before then. Sessions at 11:30 and 12:20, lunch from 12:50, then sessions at 14:20, 15:10 and 16:00. No closing keynote or closing party is listed.
- **Booking status:** booked
- **Booking required:** no
- **Cost:** TBD
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/program/schedule/ | checked: 2027-01-01 | note: Official schedule, Thursday 18 March.

### 17:15–18:45 — Picasso Museum, free Thursday afternoon
- **ID:** barcelona-picasso
- **Place:** Museu Picasso
- **Address:** Carrer de Montcada 15-23, 08003 Barcelona
- **Image query:** Museu Picasso Barcelona Carrer Montcada
- **Directions:** Take the metro from the venue to Jaume I and walk 5 minutes to Carrer de Montcada. Show the free ticket you booked on Sunday. The museum closes at 19:00.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you could not get a free ticket, walk the Born lanes and Parc de la Ciutadella nearby, then go to Montjuïc as planned.
- **Notes:** Free on Thursdays 16:00–19:00 with a reservation. Free tickets open the Sunday before at 10:00, so book on Sunday 14 March at 10:00. Whether late slots stay available is not confirmed.
- **Source:** https://museupicassobcn.cat/en/plan-your-visit/buy-tickets-and-opening-hours | checked: 2027-01-01 | note: Official free Thursday hours and booking rule.

### 19:15–20:00 — Montjuïc and Plaça d'Espanya evening
- **ID:** barcelona-montjuic-walk
- **Place:** Plaça d'Espanya → Avinguda de la Reina Maria Cristina → Palau Nacional terrace
- **Image query:** Palau Nacional Montjuïc view Plaça d'Espanya dusk
- **Directions:** From the Picasso Museum take the metro from Jaume I to Espanya, changing lines once; check the route on your map app. Walk between the two tall towers and up Avinguda de la Reina Maria Cristina. Climb the steps to the open terrace in front of the Palau Nacional. The outdoor escalators help when they are running. Look back over the avenue and the city.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you do not want to climb, go up to the free rooftop of the Arenas shopping centre on Plaça d'Espanya by the escalators inside. The outside glass lift costs EUR 1.
- **Notes:** Stay on the terrace outside the museum, which is open ground. The museum's own rooftop viewpoints need a ticket.
- **Source:** https://www.museunacional.cat/en/rooftop-viewpoint-0 | checked: 2026-12-31 | note: The museum rooftop viewpoint is ticketed (museum ticket or EUR 2).
- **Source:** https://barcelonalowdown.com/las-arenas-bullring-shopping-centre-panoramic-viewpoint/ | checked: 2026-12-31 | note: Arenas rooftop free by the inside escalators; glass lift EUR 1; page is undated.

### 20:00–20:30 — Magic Fountain show
- **ID:** barcelona-magic-fountain
- **Place:** Font Màgica de Montjuïc
- **Address:** Plaça de Carles Buïgas, 1, Barcelona
- **Image query:** Magic Fountain Montjuïc night
- **Directions:** Walk back down the steps from the terrace. The fountain is at the bottom, at the top of the avenue. Watch from the steps or from the side of the basin.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the fountain is off, stay on the terrace for the night view and go to dinner early.
- **Notes:** The city lists shows from 1 November to 31 March on Thursday, Friday, and Saturday, 20:00–21:00. Today is a Thursday. The fountain has been switched off before during drought and works, so check the city page that week. It gets crowded; keep your phone and bag close. Reports disagree on the winter show time (20:00–21:00 or 21:00–22:00), so recheck the city page that week.
- **Source:** https://barcelona.cat/en/what-to-do-in-bcn/magic-fountain/magic-fountains-show-times | checked: 2026-12-31 | note: Official winter timetable: Thu–Sat, 20:00–21:00, 1 November to 31 March.

### 20:35–21:15 — Pintxos on Carrer de Blai
- **ID:** barcelona-blai-pintxos
- **Place:** Blai Tonight
- **Address:** Carrer de Blai, 23, Barcelona
- **Image query:** Carrer de Blai pintxos Barcelona
- **Directions:** Walk from the fountain down into Poble-sec to Carrer de Blai, a walking street lined with pintxo bars. Take what you like from the counter; you pay by the number of sticks on your plate. Then take metro L3 from Poble Sec one stop to Espanya and FGC to Europa | Fira. Pack tonight; Montserrat is tomorrow.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Any other pintxo bar on the same street works the same way.
- **Notes:** A food guide lists it as open daily 18:00–00:00, with pintxos on the street at about EUR 1.50 to 2.50 each. The walking time from the fountain is not confirmed. You should be back by about 21:45. Paid from the food budget.
- **Source:** https://doeatbetterexperience.com/es/blog/guia-comida-poble-sec-barcelona/ | checked: 2026-12-31 | note: Third-party guide: address, hours, and pintxo prices; undated.

## 2027-03-19 — Montserrat day trip
- **ID:** day-11
- **City:** Barcelona
- **Timezone:** Europe/Madrid
- **Summary:** A full day on the mountain: the monastery squares, the Sant Miquel cross viewpoint, a picnic, the Degotalls path, and the start of the Santa Cova path. Last night at the Hampton.

### 08:45–09:30 — Hotel to the R5 train
- **ID:** barcelona-montserrat-start
- **Place:** Hampton by Hilton Barcelona Fira Gran Via → Europa | Fira → Barcelona Plaça d'Espanya
- **Image query:** Plaça d'Espanya Barcelona FGC station
- **Directions:** Walk about 5 minutes to Europa | Fira station and take any FGC train to Plaça Espanya, the end of the line. Buy the Montserrat return ticket there if you do not have it. Find the R5 train towards Manresa.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you miss the train, take the next one about an hour later and shorten the Santa Cova walk.
- **Notes:** The R5 is listed as a line that serves Europa | Fira. Ask at the station whether your train stops there and whether you can buy the Montserrat ticket there; if so, you can board without going into the city. This is not confirmed. Pack lunch, water, and a warm layer; it is colder on the mountain. Wear shoes with grip. FGC says the combined Montserrat ticket is sold at all stations on this line, so you can buy it and board the R5 at Europa | Fira without going into Plaça Espanya; check the ticket machine there the day before.
- **Source:** https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/attend/venue-travel/ | checked: 2026-12-31 | note: FGC lines at Europa | Fira include the R5.

### 09:30–11:00 — Train and rack railway to Montserrat
- **ID:** barcelona-montserrat-daytrip
- **Place:** Barcelona Plaça d'Espanya → Montserrat
- **Image query:** Montserrat rack railway
- **Directions:** Go to Plaça d'Espanya, then take the FGC R5 towards Manresa and change at Monistrol de Montserrat. Trains run hourly; check the exact time that week.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 29.95 EUR
- **Notes:** Return ticket at the 2026 fare. The cable car is the other way up. Get off at Monistrol de Montserrat for the rack railway; Aeri de Montserrat, one stop earlier, is for the cable car. Sit on the left going up for the view (two of three sources agree). The rack railway runs twice an hour in low season, with the last one down at about 18:15.
- **Source:** https://vacatis.com/montserrat-tickets | checked: 2026-12-31 | note: Fares and route; 2026 details.
- **Source:** https://turistren.cat/en/trains/monts | checked: 2027-01-01 | note: Official 2027 combined fare EUR 29.95 (4 zones) and rack railway frequency.

### 11:00–11:40 — Monastery squares and the market stalls
- **ID:** montserrat-visit
- **Place:** Montserrat rack railway station → Plaça de Santa Maria → basilica front → market stalls
- **Image query:** Montserrat monastery
- **Directions:** Walk up from the station to Plaça de Santa Maria, the big square in front of the monastery. See the basilica front and the rock towers above it. Then walk along the row of market stalls, where people from nearby villages sell honey, mató (fresh curd cheese), cheese, and fig loaf.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain or thick cloud, stay round the squares and take an earlier train down.
- **Notes:** The squares, paths, and viewpoints are free. The inside of the basilica is a paid visit and is not in this plan.
- **Source:** https://vacatis.com/montserrat-tickets | checked: 2026-12-31 | note: Ticket prices and hours; 2026 details.
- **Source:** https://www.montserratvisita.com/en/where-to-buy | checked: 2026-12-31 | note: Daily market with honey, curds, cheese, and fig loaf.

### 11:40–12:50 — Sant Miquel cross viewpoint
- **ID:** montserrat-sant-miquel-cross
- **Place:** Abat Oliba hostel → Sant Miquel path → Sant Miquel cross viewpoint → Sant Miquel chapel
- **Image query:** Creu de Sant Miquel Montserrat viewpoint
- **Directions:** Stand in front of the Abat Oliba hostel and take the paved path uphill, past the lower station of the Sant Joan funicular. After about 20 minutes, follow the sign to the Sant Miquel cross viewpoint. This is the classic view back over the whole monastery. The small Sant Miquel chapel is a few steps higher. Return the same way.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Turn back early if the path is icy or the cloud is low.
- **Notes:** The path is wide and climbs steadily. The official route rates it as low difficulty. Do not go past the chapel today; the longer hermitage route takes 2 hours.
- **Source:** https://www.montserratvisita.com/en/nature/montserrat-itineraries/hermitages-path | checked: 2026-12-31 | note: Official route: start at the Abat Oliba hostel, signposted turn to the Sant Miquel cross viewpoint, chapel just above.
- **Source:** https://www.gencat.cat/patronatmontserrat/QR/Ermites/ermites_ang.html | checked: 2026-12-31 | note: Park board: viewpoint turn after twenty minutes; difficulty low.

### 13:00–14:00 — Picnic lunch and the boys' choir
- **ID:** montserrat-picnic-lunch
- **Place:** Mirador dels Apòstols terrace → market stalls
- **Image query:** Montserrat mató honey market stall
- **Directions:** Eat your packed lunch at the Mirador dels Apòstols, the viewpoint building at the edge of the monastery area. Add a pot of mató with honey from the stalls.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** The Bar de la Plaça and the cafeteria sell sandwiches if you did not bring lunch; their March hours are not confirmed.
- **Notes:** The choir sings the Salve and Virolai Monday to Friday at 13:00, and its site says a reservation is required. The March 2027 calendar is not published yet, so 19 March is not confirmed. Picnic tables at the Mirador dels Apòstols are reported by a third-party guide only. Paid from the food budget.
- **Source:** https://escolania.cat/en/cuando-cantamos | checked: 2026-12-31 | note: Salve and Virolai Monday to Friday 13:00–13:15; reservation required; only December 2026 dates shown.
- **Source:** https://www.montserratvisita.com/en/where-to-eat/bar-de-la-placa | checked: 2026-12-31 | note: Bar de la Plaça sells hot and cold sandwiches; no hours given.

### 14:00–15:00 — Degotalls path
- **ID:** montserrat-degotalls
- **Place:** Mirador dels Apòstols → Camí dels Degotalls
- **Image query:** Camí dels Degotalls Montserrat
- **Directions:** Follow the road towards Monistrol. After the Mirador dels Apòstols building, at the sharp bend, take the path on the left that runs beside the road. Walk under the cliffs through holm oak woods, past tiled panels and small monuments to Catalan poets and musicians. You reach the dripping rock wall in about 25 minutes. Return the same way.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Walk only the first 10 minutes for the view if you are tired.
- **Notes:** Listed as 3.2 km and 50 minutes in total. It is nearly flat and shady, and the quietest walk on the mountain. On a clear day you see the plain below and the Pyrenees.
- **Source:** https://www.montserratvisita.com/en/nature/montserrat-itineraries/degotalls-path | checked: 2026-12-31 | note: Official route: start, 3.2 km, 50 minutes, monuments and views.

### 15:00–15:50 — First part of the Santa Cova path
- **ID:** montserrat-santa-cova-path
- **Place:** Monastery → Camí de la Santa Cova
- **Image query:** Santa Cova path Montserrat rosary monuments
- **Directions:** Take the signed path down towards the Santa Cova. It winds along the cliff past stone and iron monuments of the Rosary, with wide views over the valley. Walk down for 15 minutes, then turn round. Be back at the rack railway station by 16:00.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Skip this and wait by the stalls or the station if your legs are done.
- **Notes:** Do not try to reach the chapel at the end. Guides give 25 to 45 minutes each way, and the way back is a steep climb. The Santa Cova funicular is paid and not in this plan.
- **Source:** https://www.montserratvisita.com/en/culture/open-air-museum | checked: 2026-12-31 | note: Official description: Rosary monuments, panoramic views, and a steep stretch.

### 16:15–17:45 — Back to Barcelona
- **ID:** montserrat-return
- **Place:** Montserrat → Barcelona Plaça d'Espanya
- **Image query:** Montserrat mountain railway
- **Directions:** Rack trains leaving at a quarter past the hour connect with the R5. Return to the Hampton, rest, and pack.
- **Booking status:** selected
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** Included in the return ticket.

## 2027-03-20 — Barcelona to Valencia, old town and Viveros gardens
- **ID:** day-12
- **City:** Valencia
- **Timezone:** Europe/Madrid
- **Summary:** Morning train, then the Central Market, the old town squares, the Turia riverbed gardens and the Viveros gardens. The city is cleaning up after Las Fallas, so expect closed streets and some closed bars.

### 08:15–11:20 — Train to Valencia
- **ID:** barcelona-valencia
- **Place:** Barcelona Sants → Valencia Estació del Nord
- **Image query:** Train to Valencia
- **Directions:** Check out of the Hampton by 07:00 and reach Sants 30 minutes early. Leave bags at the hostel; check-in opens at 15:00.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 5254 INR
- **Notes:** Semi-flexible fare; check the refund terms when buying.
- **Source:** https://www.thetrainline.com/en/train-times/barcelona-to-valencia | checked: 2026-12-31 | note: Live fare and times.

### 11:30–12:00 — Walk to the hostel and leave the bags
- **ID:** valencia-bag-drop
- **Place:** Valencia Estació del Nord → The Central House Valencia Mercado Central
- **Address:** 12 Carrer del Peu de la Creu, Valencia
- **Image query:** Valencia Estació del Nord facade
- **Directions:** Walk north from the station into the old town. The hostel is on a side street next to the Central Market. Leave the bags at reception and keep passports and valuables with you.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** Check-in opens at 15:00. Walking time from the station is not confirmed; it is a short walk on the map.

### 12:00–13:00 — Central Market
- **ID:** valencia-old-town
- **Place:** Mercado Central
- **Address:** Plaza Ciudad de Brujas, s/n, Valencia
- **Image query:** Mercado Central Valencia interior
- **Directions:** The market is beside the hostel. Walk the aisles under the iron and glass dome. Buy fruit, bread, cheese and nuts here for tomorrow's picnic, because the market is closed on Sundays.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the market is closed for the Fallas cleanup, buy picnic food at any supermarket in the old town.
- **Notes:** Entry is free. Open Monday to Saturday, 07:30–15:00. Closed on Sundays and public holidays. Food you buy is paid from the food budget. Valencia basics: paella is a lunch dish here, never dinner, and rice is often priced per person with a two-person minimum, so ask first. An EMT bus single is EUR 2; your plan uses only about four bus rides each, so singles are fine. A 10-ride Bonobús was EUR 5.10 in early 2026 and would be cheaper if two people can share one, which is not confirmed.
- **Source:** https://www.valencia.es/es/-/infociudad-mercado-central | checked: 2026-12-31 | note: City council page. Monday to Saturday 07:30–15:00.

### 13:00–14:00 — Lunch at Central Bar in the market
- **ID:** valencia-central-bar-lunch
- **Place:** Central Bar by Ricard Camarena
- **Address:** Inside Mercado Central, Plaza Ciudad de Brujas, s/n, Valencia
- **Image query:** Central Bar Mercado Central Valencia bocadillo
- **Directions:** The bar is a counter inside the market. Order one bocadillo (filled roll) each and eat at the counter. Saturdays are busy, so one person can queue while the other shops.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If the queue is long, buy bread, ham or cheese and fruit from the market stalls and eat in Plaza de la Reina.
- **Notes:** One guide lists the house bocadillo at EUR 9.50; the current price is not confirmed. The bar follows market hours and closes around 15:00; its own hours are not confirmed. Paid from the food budget.
- **Source:** https://www.timeout.com/es/valencia/bares-y-pubs/central-bar | checked: 2026-12-31 | note: Bar inside the Central Market. Prices and hours not confirmed on an official page.

### 14:00–15:00 — La Lonja, Plaza de la Reina and Plaza de la Virgen
- **ID:** valencia-old-town-squares
- **Place:** La Lonja de la Seda (outside) → Plaza de la Reina → Valencia Cathedral (outside) → Plaza de la Virgen
- **Image query:** Plaza de la Virgen Valencia
- **Directions:** Cross the street from the market to see La Lonja from outside. Walk to Plaza de la Reina and around the cathedral to Plaza de la Virgen. Sit by the fountain for a while.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** Do not pay to enter La Lonja today. It is free tomorrow, Sunday. All the squares are free. Paid entry to the cathedral is not in this plan. In Plaza de la Virgen look for the giant Virgin made of flowers from the Fallas offering. In 2026 it was taken down from Monday 23 March, so it is likely but not certain to be there.
- **Source:** https://www.visitvalencia.com/que-hacer-valencia/cultura-valenciana/monumentos-en-valencia/lonja-seda | checked: 2026-12-31 | note: La Lonja costs EUR 2 on Saturdays and is free on Sundays and holidays.

### 15:00–16:00 — Check in and rest
- **ID:** valencia-check-in
- **Place:** The Central House Valencia Mercado Central
- **Address:** 12 Carrer del Peu de la Creu, Valencia
- **Image query:** Valencia old town street near Mercado Central
- **Directions:** Walk back to the hostel, check in, and put the picnic food away. Rest before the evening walk.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR

### 16:00–16:40 — El Carmen, Torres de Serranos and the Turia gardens
- **ID:** valencia-turia-gardens
- **Place:** Barrio del Carmen → Torres de Serranos (outside) → Jardín del Turia
- **Address:** Plaza de los Fueros, s/n, 46003 Valencia
- **Image query:** Torres de Serranos Valencia Turia gardens
- **Directions:** Walk north through the lanes of El Carmen to the Torres de Serranos gate. See it from outside today. Take the steps down into the old riverbed and walk east (downstream) through the gardens to the next bridges.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If streets are closed for the Fallas cleanup, walk around them; the riverbed gardens stay open.
- **Notes:** The tower climb costs EUR 2 on Saturdays. It is free tomorrow, so climb it then.
- **Source:** https://www.valencia.es/es/-/infociudad-torres-de-serranos | checked: 2026-12-31 | note: City council page. Entry EUR 2; free on Sundays and holidays.

### 16:40–17:20 — Museo de Bellas Artes
- **ID:** valencia-bellas-artes
- **Place:** Museo de Bellas Artes de València
- **Address:** Calle de San Pío V 9, 46010 València
- **Image query:** Museo de Bellas Artes Valencia
- **Directions:** The museum stands on the north bank of the Turia gardens beside the Viveros gardens. See the Gothic altarpieces and the Sorolla rooms, then walk next door into Viveros.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is closed, go straight into the Viveros gardens.
- **Notes:** Listed as free, Tuesday to Sunday 10:00–20:00, in an older regional guide; current hours were not confirmed on the official page.
- **Source:** https://turisme.dival.es/wp-content/uploads/2021/09/museos-monumentos-es-2020.pdf | checked: 2027-01-01 | note: Regional museums guide: free entry and hours; older document.

### 17:20–19:00 — Jardines del Real (Viveros)
- **ID:** valencia-viveros
- **Place:** Jardines del Real (Jardines de Viveros)
- **Address:** Calle San Pío V, s/n, 46010 Valencia
- **Image query:** Jardines del Real Viveros Valencia
- **Directions:** Leave the riverbed on the north bank near the Museo de Bellas Artes. The garden gate is on Calle San Pío V. Walk the tree avenues, the rose garden and the ponds. Walk back to the hostel through the old town before dark.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you are tired, stay in the Turia gardens and walk back from there.
- **Notes:** Free entry. The city council lists November to March hours as 07:30–20:30. Sunset is at about 19:15. The small Jardín de Monforte is close by and free, but its March closing time is listed as either 18:00 or 20:00, so it is not in the plan.
- **Source:** https://www.valencia.es/es/-/infociudad-jardines-del-real-jardines-de-viveros | checked: 2026-12-31 | note: City council page. Free; November to March 07:30–20:30.
- **Source:** https://www.visitvalencia.com/que-hacer-valencia/naturaleza-en-valencia/parques-y-jardines/jardines-real-jardines-viveros | checked: 2026-12-31 | note: Address and free entry.

## 2027-03-21 — La Lonja, Turia gardens, City of Arts exteriors and a short beach walk
- **ID:** day-13
- **City:** Valencia
- **Timezone:** Europe/Madrid
- **Summary:** Sunday free entry at La Lonja and the Torres de Serranos, then a long walk down the Turia gardens to the City of Arts and Sciences. See the buildings from outside, take a bus to the sea for a short walk, and end with horchata. It is Palm Sunday, so Holy Week processions run in the maritime district.

### 10:00–10:30 — La Lonja de la Seda
- **ID:** valencia-lonja
- **Place:** La Lonja de la Seda
- **Address:** Calle de la Lonja, 2, 46001 Valencia
- **Image query:** La Lonja de la Seda Valencia columns hall
- **Directions:** La Lonja is across the street from the Central Market, two minutes from the hostel. Be at the door at 10:00. See the hall of twisted columns and the orange tree courtyard.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is closed for Palm Sunday, see it from outside and go straight to the Torres de Serranos.
- **Notes:** Free on Sundays and public holidays. Sunday hours are 10:00–14:00. Entry costs EUR 2 on other days. Palm Sunday opening is not confirmed.
- **Source:** https://www.visitvalencia.com/que-hacer-valencia/cultura-valenciana/monumentos-en-valencia/lonja-seda | checked: 2026-12-31 | note: Address, Sunday hours 10:00–14:00, free on Sundays and holidays.

### 10:40–11:15 — Climb the Torres de Serranos
- **ID:** valencia-torres-serranos
- **Place:** Torres de Serranos
- **Address:** Plaza de los Fueros, s/n, 46003 Valencia
- **Image query:** Torres de Serranos Valencia view from top
- **Directions:** Walk north through El Carmen, the same way as yesterday. Climb the stone stairs to the top for a view over the old town and the riverbed gardens.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the towers are closed, go down into the gardens and start the walk early.
- **Notes:** Free on Sundays and public holidays. The city lists Sunday hours as 10:00–14:00; another city page says 10:00–15:00. Go before 13:00 to be safe. The stairs are steep and open to the air.
- **Source:** https://www.valencia.es/es/-/infociudad-torres-de-serranos | checked: 2026-12-31 | note: City council page. Sundays and holidays 10:00–14:00, free entry.

### 11:15–12:40 — Walk the Turia gardens to the City of Arts
- **ID:** valencia-turia-walk
- **Place:** Jardín del Turia: Torres de Serranos → City of Arts and Sciences
- **Image query:** Jardín del Turia Valencia riverbed park path
- **Directions:** Go down into the riverbed below the towers and walk east (downstream). Stay on the garden paths under the bridges. The path is flat and has no traffic. Keep going until you see the white buildings of the City of Arts and Sciences.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the walk is too long, leave the gardens at any bridge and take an EMT bus to the City of Arts. A single ticket costs EUR 2 each.
- **Notes:** This is a long walk of several kilometres. The exact distance was not measured, so allow up to 90 minutes. There are drinking fountains and benches on the way.
- **Source:** https://www.visitvalencia.com/planifica-tu-viaje-a-valencia/como-moverse/autobuses | checked: 2026-12-31 | note: EMT lines 13, 19, 23, 24, 25, 35, 40, 94 and 95 reach the City of Arts. Single ticket EUR 2, no transfers.

### 12:40–13:40 — Fallas Museum, free on Sunday
- **ID:** valencia-museo-fallero
- **Place:** Museo Fallero
- **Address:** Plaza Monteolivete 4, 46006 València
- **Image query:** Museo Fallero Valencia ninots
- **Directions:** The museum is at Plaza Monteolivete, just before the City of Arts at the end of the Turia walk. It keeps the one figure saved from the fire each year since 1934, so you see what the festival you just missed looks like.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you arrive after 13:00, skip it and go on to the picnic.
- **Notes:** Free on Sundays 10:00–14:00, with last entry at 13:00; closed Mondays. Palm Sunday opening is not confirmed.
- **Source:** https://www.valencia.es/cas/cultura/museos-y-monumentos/-/content/museo-fallero | checked: 2027-01-01 | note: City page: hours and free Sundays.

### 13:45–14:20 — Picnic lunch in the gardens
- **ID:** valencia-picnic
- **Place:** Jardín del Turia, beside the City of Arts and Sciences
- **Image query:** Turia gardens lawn City of Arts and Sciences
- **Directions:** Sit on the grass or a bench in the gardens just before the first white building. Eat the food bought at the Central Market yesterday.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If you did not buy food on Saturday, look for a bakery or supermarket near the gardens. Many shops close on Sundays.
- **Notes:** The Central Market is closed on Sundays. No cheap restaurant on this route could be confirmed as open on Palm Sunday. Paid from the food budget.

### 14:20–15:30 — City of Arts and Sciences from outside
- **ID:** valencia-arts-beach
- **Place:** City of Arts and Sciences: Palau de les Arts → Hemisfèric → Museu de les Ciències → Àgora
- **Image query:** City of Arts and Sciences Valencia exterior pools
- **Directions:** Walk the length of the complex beside the shallow pools, from the opera house at the west end to the Oceanogràfic at the east end. Do not buy tickets. The walk outside is free.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain, shorten this to 30 minutes and take the bus back to the old town.
- **Notes:** The museum, the Hemisfèric and the Oceanogràfic all charge entry and are not in this plan. There is little shade around the pools.

### 15:30–16:10 — Bus to the beach
- **ID:** valencia-bus-beach
- **Place:** City of Arts and Sciences → Marina / Playa del Cabanyal
- **Image query:** EMT Valencia red bus
- **Directions:** Take EMT bus 95 towards the Marina and the beaches. Pay the driver or tap a bank card. Get off near the Marina or the start of the Paseo Marítimo.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 2 EUR
- **Fallback:** If the bus is diverted for the processions, skip the beach and take a bus back to the old town.
- **Notes:** EUR 2 each for a single ticket. The exact stops, the Sunday timetable and the journey time are not confirmed. Check the EMT app on the day. Palm Sunday processions may change routes in the maritime district.
- **Source:** https://www.visitvalencia.com/planifica-tu-viaje-a-valencia/como-moverse/autobuses | checked: 2026-12-31 | note: Line 95 is listed for both the City of Arts and the beaches. Single ticket EUR 2.

### 16:10–17:30 — Short walk on the seafront
- **ID:** valencia-beach-walk
- **Place:** Paseo Marítimo: Playa del Cabanyal (Las Arenas) → Playa de la Malvarrosa
- **Image query:** Paseo Marítimo Valencia Malvarrosa beach promenade
- **Directions:** Walk north along the palm-lined promenade from Las Arenas towards Malvarrosa. Turn back when you have seen enough. This is a walk, not a beach day.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is windy or cold, walk one block inland through the tiled houses of El Cabanyal instead.
- **Notes:** Palm Sunday is part of the Semana Santa Marinera in this district. The 2027 programme is not published yet. In 2026 there were palm processions in the morning and a main procession at 18:30. Seafront restaurants are expensive; do not eat here.
- **Source:** https://www.visitvalencia.com/que-ver-valencia/playas-de-valencia/playas-urbanas/paseo-maritimo-y-paseo-neptuno | checked: 2026-12-31 | note: Promenade and the bus lines that serve it.
- **Source:** https://www.visitvalencia.com/agenda-valencia/semana-santa-marinera | checked: 2026-12-31 | note: 2026 Holy Week programme; 2027 times not published.

### 17:30–18:15 — Bus back to the old town
- **ID:** valencia-beach-return
- **Place:** Playa del Cabanyal → Valencia old town
- **Image query:** Valencia Plaza del Ayuntamiento evening
- **Directions:** Take an EMT bus from the seafront back to the centre. Visit Valencia lists lines 19, 32 and 92 for the beaches. Check the destination on the front of the bus before you board.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 2 EUR
- **Fallback:** Tram line 4 also serves the beach area. It needs a change to reach the centre, so use it only if buses are not running.
- **Notes:** EUR 2 each for a single ticket. The exact stop and the Sunday timetable are not confirmed. One guide says bus 32 takes about 20 minutes to the centre.
- **Source:** https://www.visitvalencia.com/planifica-tu-viaje-a-valencia/como-moverse/autobuses | checked: 2026-12-31 | note: Lines 4, 19, 32, 92 and 95 serve the beaches. Single ticket EUR 2.

### 18:30–19:15 — Horchata and fartons at Santa Catalina
- **ID:** valencia-horchata
- **Place:** Horchatería Santa Catalina
- **Address:** Plaza de Santa Catalina, 6, 46001 Valencia
- **Image query:** horchata and fartons Valencia
- **Directions:** The shop faces the church of Santa Catalina, next to Plaza de la Reina. Order one horchata each and a plate of fartons to share. Fartons are soft sweet bread sticks that you dip in the drink.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is closed or full, try another horchata shop on the same square.
- **Notes:** Horchata is a cold drink made from tiger nuts. It has no milk. Opening hours and prices are not confirmed, and some horchata shops keep short hours until spring. Paid from the food budget.
- **Source:** https://www.timeout.com/es/valencia/bares-y-pubs/horchateria-santa-catalina | checked: 2026-12-31 | note: Address only. Hours and prices not confirmed.

## 2027-03-22 — Ruzafa, Parque Central and sunset at the Albufera
- **ID:** day-14
- **City:** Valencia
- **Timezone:** Europe/Madrid
- **Summary:** A light day. Ruzafa streets and market in the morning, a walk in Parque Central, a menú del día with rice for lunch, then rest and pack. Finish with an easy walk in the upper Turia gardens. Pack tonight for the long transfer tomorrow.

### 09:30–11:00 — Ruzafa streets and market
- **ID:** valencia-ruzafa
- **Place:** Estació del Nord (hall) → Ruzafa → Mercado de Ruzafa
- **Address:** Plaza del Barón de Cortes, s/n, 46006 Valencia
- **Image query:** Mercado de Ruzafa Valencia colourful facade
- **Directions:** Walk south from the hostel past the Estació del Nord and look at the tiled ticket hall. Continue into Ruzafa. Walk the side streets to the market, which faces the church of San Valero. Buy fruit and snacks here for tomorrow's journey.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the market is closed for building works, buy snacks at a supermarket in Ruzafa.
- **Notes:** Free to enter. The city council lists reduced hours during building works that began in June 2026: Monday to Friday 07:30–14:00. Normal hours are Monday to Saturday 07:30–15:00. Check which applies in March 2027. Food you buy is paid from the food budget. The local mid-morning custom is esmorzaret (09:00–12:00): a big sandwich with peanuts, olives, a drink and a cremaet coffee for about EUR 6–8. It is a full meal, so have either this or the set lunch, not both.
- **Source:** https://www.valencia.es/es/-/infociudad-mercado-municipal-russafa | checked: 2026-12-31 | note: City council page. Reduced hours from 22 June 2026 while works last.
- **Source:** https://visitvalencia.com/en/what-to-do-valencia/gastronomy/what-to-eat/esmorzaret | checked: 2027-01-01 | note: Official tourism page on esmorzaret; the price is from a news article.

### 11:00–12:45 — Parque Central
- **ID:** valencia-parque-central
- **Place:** Parque Central
- **Address:** Carrer Filipines, s/n, 46006 Valencia
- **Image query:** Parque Central Valencia gardens pond
- **Directions:** Walk west from the market to the park entrance on Carrer Filipines, at the edge of Ruzafa. Walk the flower gardens and the pond, then sit in the shade.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain, go straight to lunch and rest longer at the hostel.
- **Notes:** Free entry. Sources agree it is open through the late morning. Listed closing times differ, from 19:00 to later.
- **Source:** https://www.valencia.es/es/-/infociudad-parque-central | checked: 2026-12-31 | note: City council page with the address. Hours are not shown there.
- **Source:** https://www.visitvalencia.com/que-hacer-valencia/naturaleza-en-valencia/parques-y-jardines/parque-central | checked: 2026-12-31 | note: Free entry; autumn and winter hours 08:00–19:00.

### 13:00–14:30 — Menú del día at La Cantina de Ruzafa
- **ID:** valencia-ruzafa-lunch
- **Place:** La Cantina de Ruzafa
- **Address:** Calle Literato Azorín, 13, 46006 Valencia
- **Image query:** paella valenciana menú del día
- **Directions:** Walk back into Ruzafa to Calle Literato Azorín. Arrive at 13:00, before the local lunch rush. Ask for the menú del día and choose the paella or rice dish if it is on that day.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is closed on Monday, try La Tasqueta del Mercat at Carrer Mestre Aguilar, 2, beside the market. Its menú was listed at EUR 14.95 in March 2026.
- **Notes:** A menú del día is a fixed-price lunch with a starter, a main and a dessert. A January 2026 article gives EUR 12 here and says the menu changes daily and often has paella and rice. Other listings say EUR 11. Monday opening is not confirmed; one listing says the lunch menu runs Tuesday to Friday. A real Valencian paella has chicken, rabbit and beans, not seafood. Paid from the food budget.
- **Source:** https://www.elespanol.com/valencia/oci/20260120/eva-jaume-regentan-restaurante-carismatico-valencia-menu-euros-siempre-lleno-trt/1003744094442_0.html | checked: 2026-12-31 | note: EUR 12 menu with starter, main and dessert; rice dishes feature. No opening days given.
- **Source:** https://www.guiarepsol.com/es/fichas/solete/la-cantina-de-ruzafa-333618/ | checked: 2026-12-31 | note: Address and a menú del día price of EUR 11, as shown in search results.

### 14:45–16:30 — Rest and pack
- **ID:** valencia-pack
- **Place:** The Central House Valencia Mercado Central
- **Address:** 12 Carrer del Peu de la Creu, Valencia
- **Image query:** backpack packing hostel
- **Directions:** Walk back to the hostel. Pack both bags, charge phones and power banks, and check tomorrow's tickets and departure times.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** The friend flies home tomorrow. Split any shared items and settle shared costs now.

### 16:45–20:30 — Albufera lake at sunset
- **ID:** valencia-albufera-sunset
- **Place:** Albufera Natural Park (El Palmar / lake jetty)
- **Image query:** Albufera Valencia sunset lake
- **Directions:** Take EMT bus 25 from the centre towards El Palmar and ask the driver for the stop for the lake jetty (embarcadero). Walk to the water and watch the sun set over the lake and the rice fields. Check the time of the last bus back as soon as you arrive, and be at the stop early.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 4 EUR
- **Fallback:** If the weather is poor or the bus times do not work, stay in the city: Torres de Quart from outside and the upper Turia gardens, then a last walk through the old town.
- **Notes:** The lake view is free; boat rides are paid and not planned. Bus EUR 2 each way, about every 25–30 minutes. The boarding stop in the centre, the journey time and the last bus back are not confirmed. Sunset is roughly 19:15, an estimate.
- **Source:** https://www.valencia.es/es/-/refuerzo-emt-pobles-del-sud-val%C3%A8ncia | checked: 2027-01-01 | note: City notice on EMT line 25 frequency to the southern villages.

## 2027-03-23 — Valencia to Seville and Holy Tuesday
- **ID:** day-15
- **City:** Seville
- **Timezone:** Europe/Madrid
- **Summary:** Short flight, then Las Setas and a tapas lunch next to the hostel. Plaza de España and María Luisa Park in the afternoon, then Holy Tuesday processions watched for free from the street.

### 10:25–11:40 — Fly to Seville
- **ID:** valencia-sevilla-flight
- **Place:** Valencia Airport (VLC) → Seville Airport (SVQ)
- **Image query:** Seville skyline
- **Directions:** Reach the airport 2 hours early. Check in online and check the bag size first.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 4959 INR
- **Fallback:** Ryanair also listed a 19:40 flight.
- **Notes:** Getting to the airport: metro line 3 or 5 from the centre (Xàtiva or Colón), about 20 minutes, EUR 4.80 single plus EUR 1.10 for the card, with trains from about 04:00 on weekdays; a city-zone ticket is not valid for the airport, so buy the airport fare. Aim to be at the airport by 08:15. Ryanair with a non-EU passport: verify your passport and visa in the Ryanair app when you check in; if the app cannot verify them, go to the Ryanair visa check desk before security, at least 40 minutes before departure, or boarding can be refused. Check in online (it closes 2 hours before departure); checking in at the airport costs EUR 30. The free bag is 40x30x20 cm only. A bigger cabin bag needs Priority, about EUR 12.50–36 when booked in advance, against EUR 46–75 if charged at the gate. The visa-check rules were read from search snippets of Ryanair help pages, so reread them when booking.
- **Source:** https://www.google.com/travel/flights | checked: 2026-12-31 | note: Live fare and times.
- **Source:** https://www.ryanair.com/content/ryanair/ie/en/useful-info/help-centre/fees.tab-content.html | checked: 2027-01-01 | note: Official Ryanair fee table: airport check-in, Priority and gate bag fees.
- **Source:** https://www.visitvalencia.com/en/plan-your-trip-to-valencia/getting-around/metro-in-valencia | checked: 2027-01-01 | note: Metro lines 3 and 5 to the airport, fare and first trains; fare year not stated.

### 12:15–13:15 — Airport bus and walk to the hostel
- **ID:** sevilla-arrival
- **Place:** Seville Airport (Arrivals) → Prado de San Sebastián → JOY Setas hostel
- **Image query:** Seville old town street
- **Directions:**
  1. Take the Tussam airport bus, line EA, from the stop outside Arrivals.
  2. Get off at Avenida Carlos V (Prado de San Sebastián). Do not stay on to Plaza de Armas.
  3. Walk north along Avenida Menéndez Pelayo and then through the lanes to Plaza de la Encarnación (Las Setas). Allow about 25 minutes with a bag.
  4. Leave the bag at the hostel if the bed is not ready.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Get off at Santa Justa station instead and walk west to Las Setas. A taxi from the airport had a fixed Holy Week day fare of EUR 27.84 in the 2023 city leaflet, and it may not be able to reach the door.
- **Notes:** This walk stays on the east side of the old town, so it does not cross the official procession route (Campana, Calle Sierpes, Plaza de San Francisco, Avenida de la Constitución, cathedral). Budget EUR 6 for the EA single ticket: two December 2026 guides give EUR 6 (the 2023 city leaflet said EUR 4). Pay the driver in cash or by contactless card; buses run every 12–15 minutes. In the 2023 timetable buses left the airport every 12 to 15 minutes at midday. Hostel check-in time is not confirmed. Listings give the hostel address as Calle Compañía 1; check it on the booking.
- **Source:** https://visitasevilla.es/wp-content/uploads/2023/05/Transporte-Aeropuerto-de-Sevilla-ENG_compressed-1.pdf | checked: 2026-12-31 | note: City tourist office leaflet, 2023: EA stops, timetable, EUR 4 single, taxi fares.
- **Source:** https://elespanol.com/sevilla/semana-santa/20250410/moverse-sevilla-transporte-publico-semana-santa-funcionaran-tussam-metro-renfe/1003743706778_0.html | checked: 2026-12-31 | note: Holy Week 2025 transport: EA cut short at Puerta de Jerez when Paseo Colón is closed, mainly Good Friday.
- **Source:** https://sevillasecreta.co/en/tussam-prices-sevilla-discounts-2026/ | checked: 2027-01-01 | note: EA airport bus EUR 6 single; local news site.

### 13:15–13:45 — Las Setas and the Encarnación market
- **ID:** seville-las-setas
- **Place:** Las Setas (Metropol Parasol) → Mercado de la Encarnación
- **Address:** Plaza de la Encarnación, 41003 Sevilla
- **Image query:** Las Setas Metropol Parasol Seville
- **Directions:**
  1. Walk around the square under the wooden canopy. The best photos from the ground are from the steps on the raised plaza and from the corners of the square.
  2. Go into the food market on the ground floor and look at the stalls.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the market is already shutting, come back on Wednesday before 09:15, on the way to the Alcázar.
- **Notes:** The square and the market are free. The rooftop walkway is a paid visit and is not in this plan. Market stalls are listed as open Monday to Saturday 08:00–15:00; Holy Week hours are not confirmed.
- **Source:** https://setasdesevilla.com/en/experiencia-general | checked: 2026-12-31 | note: Official site: standard ticket from EUR 16, open daily from 09:30.
- **Source:** https://tic.visitasevilla.es/vsev/Web_php/imatges/guias/14286624d4c66ef92a926567841.pdf | checked: 2026-12-31 | note: City markets guide (2022): Encarnación market Monday–Saturday 08:00–15:00.

### 13:45–14:35 — Tapas lunch at Taberna Coloniales
- **ID:** seville-coloniales-lunch
- **Place:** Taberna Coloniales (San Pedro)
- **Address:** Plaza Cristo de Burgos 19, Sevilla
- **Image query:** Seville tapas bar solomillo al whisky
- **Directions:** Walk 3 minutes east from Las Setas along Calle Imagen to Plaza del Cristo de Burgos. Give your name at the bar for a table, or eat standing. Two or three tapas make a full lunch.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If the wait is long, eat at the food stalls in the Encarnación market or at any bar on Plaza del Cristo de Burgos.
- **Notes:** Known for large tapas at local prices; the solomillo al whisky is the usual order. Listed as open daily from 12:30. Prices and Holy Week hours are not confirmed. Paid from the food budget. How tapas work in Seville: order a drink first, then one or two tapas per round; say "tapa", not "ración", which is a full plate; pay the tab at the end. Traditional bars charge about EUR 2–4 a tapa, and bars beside the cathedral can charge double.
- **Source:** https://travel.sygic.com/en/poi/taberna-coloniales-san-pedro-poi:3804 | checked: 2026-12-31 | note: Address and hours 12:30–00:15; listing, not the bar's own site.
- **Source:** https://devourtours.com/blog/how-to-order-tapas-in-seville | checked: 2027-01-01 | note: How to order tapas in Seville.

### 14:45–15:40 — Holy Tuesday: San Esteban on Calle Águilas
- **ID:** seville-san-esteban
- **Place:** Plaza de Pilatos → Calle Águilas
- **Image query:** Semana Santa Sevilla San Esteban procession
- **Directions:**
  1. From Plaza del Cristo de Burgos walk east to Plaza de Pilatos, about 5 minutes.
  2. Stand on Calle Águilas. Do not push towards the church door.
  3. Move on when the last float has passed, and walk south to Plaza de España by Avenida Menéndez Pelayo, about 35 minutes.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the times have changed, walk straight to Plaza de España and spend longer in María Luisa Park.
- **Notes:** Free to watch from the street. In 2026 the San Esteban brotherhood left its church at 14:40 and passed Plaza de Pilatos and Calle Águilas. The 2027 timetable is not published; check the official programme that week. Holy Week basics: rain cancels processions (38 of 61 were suspended in 2024), so keep the park and gardens as the backup. The city's "Sevilla" app showed live procession positions in 2026. Stay silent when someone sings a saeta from a balcony. Pickpockets work the crowds: keep your phone in a front pocket and never on a bar counter, and refuse flowers or rosemary pushed into your hand.
- **Source:** https://planomato.com/es/sevilla/p/procesion-hermandad-san-esteban-sevilla-2026 | checked: 2026-12-31 | note: San Esteban 2026 exit 14:40 and first streets; event listing.
- **Source:** https://www.seville-traveller.com/easter-in-seville/ | checked: 2027-01-01 | note: Holy Week practicalities and closures.

### 16:15–17:15 — Plaza de España
- **ID:** sevilla-plaza-espana
- **Place:** Plaza de España
- **Address:** Avenida de Isabel la Católica, 41004 Sevilla
- **Image query:** Plaza de España Seville
- **Directions:**
  1. Enter the square from Avenida de Isabel la Católica.
  2. Walk the full half-circle under the arcade and look at the tiled benches, one for each Spanish province.
  3. Cross the small bridges over the canal.
  4. Climb the stairs to the upper gallery for a view over the square and the trees of the park.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it rains, stay under the arcade. If the park is closed for wind or rain, the square can close too.
- **Notes:** Free. Open 08:00–22:00 from November to March. Rowing boats on the canal are an optional extra; the price is not confirmed (one travel blog says about USD 5 for 35 minutes plus a deposit). Holy Week changes are not confirmed. One 2026 guide says a EUR 4 visitor charge now applies here, while others still call it a proposal. Not confirmed; check the week before. If it is charged, stay in María Luisa Park, which is free.
- **Source:** https://visitasevilla.es/wp-content/uploads/2025/06/Monumentos-ES-27062025.pdf | checked: 2026-12-31 | note: City tourist office monuments guide, June 2025: Plaza de España free, winter hours 08:00–22:00.

### 17:15–18:05 — María Luisa Park
- **ID:** seville-maria-luisa-park
- **Place:** Glorieta de Bécquer → Isleta de los Patos → Fuente de los Leones → Estanque de los Lotos → Fuente de las Ranas → Plaza de América
- **Image query:** Parque de María Luisa Seville pond pavilion
- **Directions:**
  1. Cross the road from Plaza de España into the park. Use the map boards at the gates to find each spot.
  2. Glorieta de Bécquer: a white marble monument built around a very old, very large tree.
  3. Isleta de los Patos: the duck pond, with a small island and the Pavilion of King Alfonso XII on it. This is the greenest and quietest corner.
  4. Walk south along the central line of ponds and fountains: Fuente de los Leones, Estanque de los Lotos (the lily pond with a pergola) and Fuente de las Ranas (the frog fountain).
  5. End at Plaza de América, at the south end. See the Mudéjar Pavilion and the Pabellón Real from outside. The corner with the white doves is called Parque de las Palomas.
  6. Leave Plaza de América by 17:50 and walk back north through the park to Calle San Fernando, about 15 minutes.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If time is short, do only the duck pond and Glorieta de Bécquer, which are nearest to Plaza de España.
- **Notes:** Free. The paths are shaded and flat, with many benches. Carry water. The museums on Plaza de América are not in this plan. The order of the spots above is roughly north to south and is not checked on a map; follow the map boards. The city closes the park in strong wind or heavy rain.
- **Source:** https://en.wikipedia.org/wiki/Maria_Luisa_Park | checked: 2026-12-31 | note: Names of the ponds, fountains, pavilions and Plaza de América inside the park.

### 18:20–19:30 — Holy Tuesday: Los Estudiantes on Calle San Fernando
- **ID:** sevilla-holy-tuesday
- **Place:** Calle San Fernando (University of Seville main building) → Puerta de Jerez
- **Image query:** Semana Santa Seville procession
- **Directions:**
  1. Stand on Calle San Fernando, on the side away from the university gate, or nearer Puerta de Jerez where there is more room.
  2. Arrive 15 to 20 minutes before the exit time. Pick one spot and stay there.
  3. When it has passed, walk back north on the east side: Jardines de Murillo, Avenida Menéndez Pelayo, then the lanes to Las Setas. About 25 minutes.
  4. Rest at the hostel before the night walk.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you are tired from the flight, skip this and only do the night step, which is 5 minutes from the hostel.
- **Notes:** The 2027 routes and times are not published yet. In 2026 eight brotherhoods went out on Holy Tuesday, the first at 11:40 and the last home at about 03:00. Los Estudiantes left at 18:30 in 2026. Its start point at the university building on Calle San Fernando is from general knowledge and was not confirmed in a source today. Check the official programme of the Consejo General de Hermandades y Cofradías and the brotherhood's own page in March. The seats and boxes on the official route are paid season tickets; do not plan on them. Keep your phone and wallet in a front pocket. Trams and buses near Puerta de Jerez are cut or diverted on procession days.
- **Source:** https://sevillasecreta.co/guia-martes-santo-sevilla-procesiones-momentos-magicos-itinerarios-hermandades/ | checked: 2026-12-31 | note: Holy Tuesday 2026 times for all eight brotherhoods; local guide, not the official programme.
- **Source:** https://spainroutes.com/en/seville-holy-week-2027/ | checked: 2026-12-31 | note: Holy Week 21–28 March 2027; travel guide.

### 21:30–23:15 — Holy Tuesday night: a procession going home near the hostel
- **ID:** seville-holy-tuesday-night
- **Place:** Plaza de la Alfalfa → Calle Águilas
- **Image query:** Semana Santa Seville night procession candles
- **Directions:**
  1. Walk 5 minutes south from Las Setas to Plaza de la Alfalfa.
  2. Ask a steward or a local which brotherhood is coming and from which street. Stand at a corner so you can leave by the side street.
  3. Watch one brotherhood pass by candlelight, then walk back to the hostel.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If nothing is near, go to bed. Wednesday starts at 09:30.
- **Notes:** In 2026 San Esteban went home by Cuesta del Rosario and the Águilas area and was back in its church at 23:15; El Cerro also returned by Cuesta del Rosario and Alfalfa. In 2026 La Candelaria came back through the Jardines de Murillo at about 23:30, which is a longer walk. All times are from 2026; check the 2027 programme. Narrow streets fill up and you may not be able to move for 30 minutes, so carry water. Metro ran until 02:00 in Holy Week 2025.
- **Source:** https://sevillasecreta.co/guia-martes-santo-sevilla-procesiones-momentos-magicos-itinerarios-hermandades/ | checked: 2026-12-31 | note: 2026 return streets and times for San Esteban, El Cerro and La Candelaria.

## 2027-03-24 — Cathedral quarter, Santa Cruz, Triana and Holy Wednesday
- **ID:** day-16
- **City:** Seville
- **Timezone:** Europe/Madrid
- **Summary:** The cathedral and Alcázar from outside, the free Archivo de Indias and the Murillo Gardens, then tapas and the Santa Cruz lanes. Then the river, Triana and its tile shops, and a Holy Wednesday procession that starts 3 minutes from the hostel.

### 09:00–09:30 — Holy Week floats on show in the churches
- **ID:** seville-pasos-churches
- **Place:** Iglesia de San Pedro → Capilla de San Andrés
- **Image query:** Semana Santa Sevilla paso inside church
- **Directions:** On the morning of each procession day, the brotherhood opens its church so people can see the floats dressed with flowers and candles. San Pedro is 3 minutes from the hostel; tonight's Cristo de Burgos leaves from it. Then look into the chapel at San Andrés nearby. Go in quietly, do not use flash, and keep moving with the line.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If a church is closed, carry on to the cathedral quarter.
- **Notes:** Free. Church opening hours for Holy Week 2027 are not confirmed. Holy Week sweets to try this morning: torrijas at Confitería La Campana at the top of Calle Sierpes, sold only in Lent and Holy Week; go before the street is fenced for the processions. Prices are not confirmed.
- **Source:** https://www.barcelo.com/guia-turismo/es/espana/sevilla/que-ver/semana-santa-sevilla/ | checked: 2027-01-01 | note: Morning visits to see the floats in the churches; travel guide.

### 09:45–11:00 — Cathedral, Giralda and Alcázar walls from outside
- **ID:** seville-monuments-outside
- **Place:** Plaza Virgen de los Reyes → Calle Alemanes → Plaza del Triunfo → Alcázar walls
- **Image query:** Seville Giralda Plaza Virgen de los Reyes
- **Directions:**
  1. Leave the hostel by 09:15; it is about 15 minutes on foot to the cathedral.
  2. Start in Plaza Virgen de los Reyes for the best view of the Giralda tower.
  3. Walk along Calle Alemanes past the Puerta del Perdón, then round the cathedral to Plaza del Triunfo.
  4. From Plaza del Triunfo see the Lion Gate and the outer walls of the Alcázar. Do not buy tickets; this plan keeps to free places.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the squares are fenced for the processions, go straight to the Santa Cruz lanes.
- **Notes:** All outdoors and free. The inside of the cathedral and the Alcázar are paid visits and are left out at the traveller's request. Processions pass through the cathedral in the afternoons, so mornings are the quiet time here.

### 11:00–12:00 — Archivo de Indias
- **ID:** seville-archivo-indias
- **Place:** Archivo General de Indias
- **Address:** Avenida de la Constitución, Sevilla
- **Image query:** Archivo General de Indias Seville
- **Directions:** The building stands between the cathedral and the Alcázar. Go in by the main door, see the grand staircase and the upper gallery with the exhibition, and come back out to Plaza del Triunfo.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is closed for Holy Week, see the building from outside and start the Santa Cruz walk early.
- **Notes:** General entry is listed as free with no booking for individuals; guided tours are paid and not needed. Opening hours differ between listings (from 09:00 or 09:30 until about 16:00 or 16:45), and Holy Week hours are not confirmed. Check the Ministry of Culture page that week.
- **Source:** https://www.hoteles.net/sevilla/archivo-indias-sevilla.html | checked: 2027-01-01 | note: Free general entry, no booking for individuals, hours; third-party listing, not the official site.

### 12:00–13:45 — Murillo Gardens and the Alcázar wall walk
- **ID:** seville-murillo-morning
- **Place:** Callejón del Agua → Jardines de Murillo → Paseo de Catalina de Ribera
- **Image query:** Jardines de Murillo Seville
- **Directions:** From Plaza del Triunfo go through Patio de Banderas and follow Callejón del Agua along the Alcázar garden wall. It ends at the Jardines de Murillo. Walk the length of the gardens and the Paseo de Catalina de Ribera with its big fig trees and the Columbus monument, then find a bench in the shade.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain, shelter in the arcades around Plaza de España instead, a 10-minute walk south.
- **Notes:** Free public gardens beside the Alcázar wall. The lanes are covered in more detail in the afternoon Santa Cruz walk. Walking times are estimates.

### 14:00–14:45 — Tapas lunch at Bodega Santa Cruz Las Columnas
- **ID:** seville-las-columnas-lunch
- **Place:** Bodega Santa Cruz Las Columnas
- **Address:** Calle Rodrigo Caro 1, Sevilla
- **Image query:** Bodega Santa Cruz Las Columnas Seville
- **Directions:** From Plaza Virgen de los Reyes walk up Calle Mateos Gago; the bar is on the first corner on the right, 2 minutes away. Order at the bar and eat standing. The staff write your bill in chalk on the counter and you pay at the end.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is too full, walk further up Calle Mateos Gago, which has several bars; check the price board before ordering.
- **Notes:** One of the cheaper bars next to the cathedral. Listings give montaditos under EUR 2.50 and tapas at about EUR 2 to 3; the pringá montadito is the usual order. Listed as open from 08:00 to midnight. Prices and Holy Week hours are not confirmed. Paid from the food budget.
- **Source:** https://andalucia.org/en/sevilla-where-to-eat-bodega-santa-cruz-las-columnas | checked: 2026-12-31 | note: Regional tourist board listing: address and daily hours from 08:00 to midnight.

### 14:45–15:45 — Santa Cruz lanes and Murillo Gardens
- **ID:** sevilla-santa-cruz
- **Place:** Patio de Banderas → Calle Judería → Calle Vida → Plaza de Doña Elvira → Calle Susona → Plaza de los Venerables → Callejón del Agua → Plaza de Alfaro → Plaza de Santa Cruz → Jardines de Murillo
- **Image query:** Santa Cruz Seville
- **Directions:**
  1. Go back to Plaza del Triunfo and enter Patio de Banderas, the square with orange trees and a view of the Giralda.
  2. Leave by the covered passage in the far corner. It is a short tunnel that comes out in Calle Judería.
  3. Take Calle Vida to Plaza de Doña Elvira, a small square with orange trees, tiled benches and a fountain.
  4. Find Calle Susona, a very narrow lane next to the square, and follow it towards Plaza de los Venerables. See the Hospital de los Venerables from outside.
  5. Come back to Callejón del Agua and walk its full length, about 140 metres along the Alcázar wall, to Plaza de Alfaro.
  6. Plaza de Santa Cruz is next to it. The iron cross in the middle is the Cruz de la Cerrajería.
  7. Finish in the Jardines de Murillo, a free garden with big fig trees and benches. Rest here.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you skipped the cathedral, start this walk at 12:40 and take it slowly, then have lunch at 14:00.
- **Notes:** All of this is free. The lanes are short and twist a lot, so use an offline map; the exact turns between the squares are not checked. The lanes can be closed for a short time when a procession is near; wait or go round. Cathedral visits are often limited in Holy Week.
- **Source:** https://www.timeout.com/es/sevilla/que-hacer/callejon-del-agua | checked: 2026-12-31 | note: Callejón del Agua runs about 140 m between Plaza de Alfaro and Calle Vida, beside the Alcázar wall.

### 16:00–16:40 — The river walk to the Arenal
- **ID:** sevilla-triana
- **Place:** Puerta de Jerez → Torre del Oro → Paseo de Cristóbal Colón → Puente de Isabel II (Triana Bridge) → Plaza del Altozano → Mercado de Triana
- **Image query:** Triana Seville river
- **Directions:**
  1. From the Jardines de Murillo walk along Calle San Fernando to Puerta de Jerez. This passes south of the cathedral, so you do not cross the official route.
  2. Go down to the river at the Torre del Oro and see the tower from outside.
  3. Walk north along the riverside path with the river on your left, about 15 minutes, to the Triana Bridge.
  4. Cross the bridge. Stop in the middle for the view back to the Giralda and the bullring.
  5. The Triana market is on the right at the end of the bridge, on Plaza del Altozano.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If a procession blocks the riverside road, cross by the Puente de San Telmo near the Torre del Oro and walk up Calle Betis instead.
- **Notes:** The food stalls in the Triana market are listed as open Monday to Saturday 09:00–15:00, so most will be shut by now; some of the bars inside stay open later. Holy Week hours are not confirmed. In 2026 El Baratillo left its chapel in the Arenal, between the bullring and the river, at 17:10, so the streets there fill from about 16:30. Stop on the city side at the Arenal, by the bullring, for the Baratillo procession, and cross to Triana afterwards. The Triana market stalls are listed as closing at about 15:00, so expect them shut.
- **Source:** https://www.barcelo.com/guia-turismo/es/espana/sevilla/que-ver/el-mercado-de-triana/ | checked: 2026-12-31 | note: Market stall hours 09:00–15:00 and later bar hours; hotel travel guide, not official.

### 16:45–17:45 — Holy Wednesday: El Baratillo leaves its chapel
- **ID:** seville-baratillo
- **Place:** Capilla del Baratillo, Calle Adriano (Arenal)
- **Image query:** El Baratillo Semana Santa Sevilla Arenal
- **Directions:** The chapel is on Calle Adriano beside the bullring. Stand on Calle Adriano or the Paseo de Colón side and let the procession come to you. Listen for a saeta, a flamenco prayer sung from a balcony to the float.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the time has changed, go straight over the bridge to the Triana tile shops.
- **Notes:** Free street viewing. In 2026 it left at 17:10; the 2027 time and route are not published.
- **Source:** https://sevillasecreta.co/guia-miercoles-santo-sevilla-horario-pasos-hermandades-momentos-memorables-semana-santa/ | checked: 2027-01-01 | note: Holy Wednesday 2026 times; local guide.

### 17:55–18:20 — Triana tile and pottery shops
- **ID:** seville-triana-ceramics
- **Place:** Calle San Jorge → Calle Antillano Campos → Calle Alfarería
- **Image query:** Triana ceramics tile shop Seville
- **Directions:**
  1. From Plaza del Altozano take Calle San Jorge, next to the market. The tile shops start here; Cerámica Ruiz is listed at number 27.
  2. Turn left into Calle Antillano Campos and look at the tiled front of the old Santa Ana factory on the corner.
  3. Go on to Calle Alfarería, the old potters' street, and loop back to Plaza del Altozano.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the shops are closed for the holiday week, look at the tiled shop fronts and house fronts, then go to Calle Betis early.
- **Notes:** Browsing is free. Small tiles and magnets are the cheapest things to carry home; pack them in clothes. The Centro Cerámica Triana museum in the old factory is a paid visit and is not in this plan. Shop hours in Holy Week are not confirmed, and the address of Cerámica Ruiz comes from one listing only. Las Golondrinas at Calle Antillano Campos 26 is a well-known tapas bar here, but it is listed as shut from 16:00 to 20:00.
- **Source:** https://www.frommers.com/destinations/seville/attractions/barrio-de-triana/ | checked: 2026-12-31 | note: Tile makers and their sales rooms are on Calle San Jorge and the streets next to it.
- **Source:** https://inyourpocket.com/seville/ceramica-ruiz_163482v | checked: 2026-12-31 | note: Cerámica Ruiz, Calle San Jorge 27; single listing.

### 18:20–19:00 — Calle Betis and back across the river
- **ID:** seville-triana-return
- **Place:** Calle Betis → Puente de Isabel II → Plaza del Cristo de Burgos
- **Image query:** Calle Betis Triana riverside houses
- **Directions:**
  1. From Plaza del Altozano walk a short way down Calle Betis for the view of the old town across the water, then come back.
  2. Cross the Triana Bridge again by 18:15.
  3. The hostel is on the far side of the official route. The route is fenced and you can only cross at marked points when police open them between brotherhoods. Follow the signs and the crowd, and ask a police officer for the nearest crossing.
  4. If the crossings are shut, go the long way: back down the river to Puerta de Jerez, Calle San Fernando, Avenida Menéndez Pelayo, then north to Plaza del Cristo de Burgos. Allow 45 minutes.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If you are stuck west of the route, watch a procession where you are and cross later. Have tapas on that side instead.
- **Notes:** The exact crossing points for 2027 are not confirmed; the city publishes them in its Holy Week mobility plan a few days before. In 2026 the first Wednesday brotherhood reached Campana at 16:43 and they kept coming until after 22:00, so the route is busy all evening. City buses that normally end at Plaza del Duque and Ponce de León stopped short of the centre in Holy Week 2025. Crossing the official procession route in the evening is allowed only at set points. The 2025 city plan listed Alemanes–Constitución–García de Vinuesa, Plaza Virgen de los Reyes, Jovellanos–Sierpes–Sagasta and Rioja–Sierpes–Cerrajería as two-way crossings. You may not stop inside a crossing. The 2027 plan is not published yet.
- **Source:** https://elespanol.com/sevilla/semana-santa/20250410/moverse-sevilla-transporte-publico-semana-santa-funcionaran-tussam-metro-renfe/1003743706778_0.html | checked: 2026-12-31 | note: Holy Week 2025 bus, tram and metro changes; metro until 02:00.
- **Source:** https://femas.es/servicios/movilidad/instituto-del-taxi/tablon-de-anuncios/plan-de-movilidad-de-semana-santa-2025.pdf | checked: 2027-01-01 | note: Copy of the 2025 Holy Week mobility plan: crossing points on the official route.

### 19:00–23:00 — Holy Wednesday: Cristo de Burgos at San Pedro, then tapas at El Rinconcillo
- **ID:** sevilla-holy-wednesday
- **Place:** Plaza del Cristo de Burgos (Iglesia de San Pedro) → El Rinconcillo → Las Setas
- **Address:** El Rinconcillo, Calle Gerona 40, Sevilla
- **Image query:** Semana Santa Seville night procession
- **Directions:**
  1. Pack your bag at the hostel first. Tomorrow is an early bus.
  2. Be in Plaza del Cristo de Burgos, 3 minutes from Las Setas, by 19:00. Stand on the garden side of the square, facing the door of San Pedro church.
  3. Watch the brotherhood leave the church. This one is quiet and dressed in black; people keep silent as the float comes out.
  4. When the square clears, walk 2 minutes to El Rinconcillo on Calle Gerona. Eat standing at the bar, where tapas are cheaper than the dining room. Spinach with chickpeas and fried cod are the usual orders.
  5. After dinner, if you still have energy, watch one more brotherhood on a street near Las Setas, then be back at the hostel by 23:00.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the square is too full to enter, stand further along the route on a wider street and let the procession come to you. If El Rinconcillo is full, eat at any bar around Plaza del Cristo de Burgos.
- **Notes:** The 2027 routes and times are not published yet. In 2026 nine brotherhoods went out on Holy Wednesday, from 12:00 until about 02:40. The Cristo de Burgos left San Pedro at 19:25 and Los Panaderos left the Capilla de San Andrés, also near Las Setas, at 19:45. The order of this day was being reorganised, so check the official programme of the Consejo General de Hermandades y Cofradías in March. Watching is free; dinner is paid from the food budget. El Rinconcillo is listed as open daily 13:00–01:30; Holy Week hours and prices are not confirmed. Keep valuables in a front pocket.
- **Source:** https://sevillasecreta.co/guia-miercoles-santo-sevilla-horario-pasos-hermandades-momentos-memorables-semana-santa/ | checked: 2026-12-31 | note: Holy Wednesday 2026 forecast times and churches for all nine brotherhoods; local guide, not the official programme.
- **Source:** https://www.timeout.com/es/sevilla/bares-y-pubs/el-rinconcillo | checked: 2026-12-31 | note: El Rinconcillo address, hours 13:00–01:30 and usual tapas.

## 2027-03-25 — Seville to Lisbon
- **ID:** day-17
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** A travel day by bus on Holy Thursday. Lisbon is one hour behind Seville. In the evening: a sunset viewpoint, fado in Bairro Alto, and dinner by Cais do Sodré.

### Flexible — Morning bus to Lisbon
- **ID:** sevilla-lisbon-bus
- **Place:** Seville bus station → Lisbon
- **Image query:** Lisbon 25 de Abril bridge
- **Directions:** Take a direct morning bus, about 6.5 hours. Check on the ticket which stations it uses. It is Holy Thursday, so leave extra time for closed streets. Walk to the station; in Holy Week 2025 city buses started at 07:00 on this day and did not enter the centre. Buy water and food the evening before. Set your watch back one hour at the border.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** 3000 INR
- **Fallback:** Ryanair listed a 21:45 flight for INR 5,650, which leaves the day free in Seville.
- **Notes:** The cost is an allowance; March times are not checked. FlixBus lists Plaza de Armas (platforms 6–7) for this route, with a first bus at 07:50, at least 6 h 40 on the road, a toilet on board, and a free 7 kg hand bag plus a 20 kg hold bag; some services use other stops, and Lisbon arrival is at Oriente or Sete Rios, so read the ticket. In 2025 cars were barred from the old town from 10:00 on Holy Thursday, so do not count on a taxi to the door. Many shops and supermarkets close on Holy Thursday. Carry your passport and visa on the bus.
- **Source:** https://www.omio.com/buses/seville/lisbon | checked: 2026-12-31 | note: Sample fares for 1 January.
- **Source:** https://www.flixbus.com/bus-routes/bus-seville-lisbon | checked: 2027-01-01 | note: FlixBus route page: station, first bus, duration and luggage.

### 18:30–19:20 — Check in and the Santa Catarina viewpoint
- **ID:** lisbon-arrival-walk
- **Place:** Lost Inn Lisbon → Praça Luís de Camões → Miradouro de Santa Catarina
- **Address:** Beco dos Apóstolos 6, Lisboa
- **Image query:** Miradouro de Santa Catarina Lisbon sunset
- **Directions:**
  1. The Lisbon bus station is on your ticket. Plan the metro trip to Baixa-Chiado or Cais do Sodré from that station before you leave Seville.
  2. Check in at Lost Inn Lisbon and leave your bag.
  3. Walk up to Praça Luís de Camões, then west to the Miradouro de Santa Catarina, about 10 minutes. Watch the light go over the river and the bridge.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the bus is late, skip the walk and go straight to dinner.
- **Notes:** Keep it easy after the bus. The viewpoint is an open public terrace and free. Walking times and the route are from general knowledge, not checked against a map today. Holy Thursday is not a public holiday in Portugal, but Good Friday is. On the way, Manteigaria at Rua do Loreto 2 sells warm custard tarts for about EUR 1.30–1.80 each (price from blogs). Lisbon basics for all four days: buy a reusable Navegante card (EUR 0.50) at the first metro station and load it, because fares paid on board are much higher; current prices were not confirmed, so check the machine. Say "obrigado", not "gracias". To street sellers say "não, obrigado" and keep walking. Skip Pink Street near Cais do Sodré, which is overpriced. Avoid restaurants where staff call you in from the street, mainly around Rua Augusta. Bread, olives and cheese put on the table cost EUR 2–3 if you eat them; send them back if you do not want them, and check the bill. Carry some cash, since small local places can be cash-only. Skip sardines in March; they are frozen outside summer.
- **Source:** https://www.hostelworld.com/hostels/p/73197/lost-inn-lisbon-hostel/ | checked: 2027-01-01 | note: Hostel address and location near Chiado and Cais do Sodré.

### 19:30–21:00 — Fado at Tasca do Chico
- **ID:** lisbon-fado
- **Place:** Tasca do Chico, Bairro Alto
- **Address:** Rua do Diário de Notícias 39, 1200-141 Lisboa
- **Image query:** Tasca do Chico fado Lisbon
- **Directions:** Walk up into Bairro Alto, about 10 minutes from the viewpoint. Arrive before 20:00 to get a place; it is small and fills fast. Order a drink and a snack, and stay silent while each singer performs.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is full or closed for Holy Week, go straight to dinner and try again on Friday or Saturday night.
- **Notes:** No cover charge was found, but you are expected to buy a drink; cash only. It opens at 19:00. Sources disagree on which nights have fado (nightly from about 20:00, or amateur fado only on Mondays and Wednesdays), and Holy Week opening is not confirmed. Paid from the food budget.
- **Source:** https://www.timeout.pt/lisboa/pt/restaurantes/tasca-do-chico | checked: 2027-01-01 | note: Address and opening.

### 21:00–22:00 — Dinner by Cais do Sodré
- **ID:** lisbon-arrival-dinner
- **Place:** Time Out Market (Mercado da Ribeira), Cais do Sodré
- **Image query:** Time Out Market Lisbon Mercado da Ribeira
- **Directions:** Walk downhill to Cais do Sodré, about 10 minutes. The food hall is in the market building facing the station. Walk the full loop of stalls and check prices before you choose. Note where the Cascais trains leave from; you use them tomorrow.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If it is crowded or over budget, eat at a small tasca on the streets behind the market, or buy food at a supermarket and use the hostel kitchen.
- **Notes:** Prices and Holy Thursday hours were not checked today. Paid from the food budget.

## 2027-03-26 — Lisbon and Cascais
- **ID:** day-18
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** Viewpoints, Alfama and Praça do Comércio in the morning, where a Good Friday procession may pass. After lunch: the free church and a custard tart at Belém, then Cascais, with sunset at Boca do Inferno. Good Friday is a public holiday.

### 08:30–11:00 — Four viewpoints and Alfama
- **ID:** lisbon-alfama
- **Place:** Miradouro da Senhora do Monte → Miradouro da Graça → Miradouro das Portas do Sol → Miradouro de Santa Luzia
- **Image query:** Miradouro da Senhora do Monte Lisbon
- **Directions:** Start at Senhora do Monte, the highest, and walk downhill through Graça and Alfama. Watch for pickpockets on tram 28.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR

### 11:15–12:15 — Praça do Comércio and the Rua Augusta Arch
- **ID:** lisbon-arco-rua-augusta
- **Place:** Praça do Comércio → Cais das Colunas → Arco da Rua Augusta
- **Address:** Praça do Comércio, 1100-148 Lisboa
- **Image query:** Praça do Comércio Arco da Rua Augusta
- **Directions:** Walk down from Alfama to Praça do Comércio. Go to the river steps at Cais das Colunas, then turn round for the full view of the arch. Walk under the arch into Rua Augusta.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** None needed; it is an open square.
- **Notes:** Free. Going up the arch is a paid visit and is left out at the traveller's request. On Good Friday a Way of the Cross procession walks through Baixa and is free to watch. In 2026 it started at 10:30 at the Igreja de São Domingos and passed the Rua Augusta Arch; the 2027 time is not announced, so check that week. Cheap local snack on the way down from Alfama: a bifana (pork sandwich) at As Bifanas do Afonso, Rua da Madalena 146, about EUR 3, cash only; ask for the sweet mustard and chili oil. Listed hours are Monday to Friday 07:30–21:00 and Saturday 07:00–13:00, closed Sunday; Good Friday opening is not confirmed.
- **Source:** https://www.timeout.pt/lisboa/pt/restaurantes/as-bifanas-do-afonso | checked: 2027-01-01 | note: As Bifanas do Afonso address and hours; price from an older article.

### 12:15–13:30 — Seafood rice at Uma Marisqueira
- **ID:** lisbon-uma-lunch
- **Place:** Uma Marisqueira
- **Address:** Rua dos Sapateiros 177, Lisboa
- **Image query:** arroz de marisco Lisbon
- **Directions:** Walk up Rua Augusta, about 5 minutes from the arch. Arrive at opening to avoid the queue. One pot of rice is enough to share.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Eat nearby in Baixa if the queue is long.
- **Notes:** Seafood rice is the only main dish. Listed prices vary from EUR 13.50 to about EUR 35 a pot, so check the menu. Good Friday opening is not confirmed. Paid from the food budget.
- **Source:** https://www.timeout.pt/lisboa/pt/restaurantes/uma | checked: 2026-12-31 | note: Address and hours 12:00–22:00 daily; other listings differ.

### 13:30–13:50 — Walk through Chiado to the station
- **ID:** lisbon-baixa-chiado
- **Place:** Rua Augusta → Chiado → Cais do Sodré
- **Image query:** Chiado Lisbon
- **Directions:** Walk up to Chiado and down to Cais do Sodré station.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR

### 14:00–14:15 — Train to Belém
- **ID:** lisbon-cascais-train
- **Place:** Cais do Sodré → Belém
- **Image query:** Cais do Sodré station Cascais line train
- **Directions:** Take a Cascais-line train from Cais do Sodré and get off at Belém, the third or fourth stop.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 5.6 EUR
- **Fallback:** If trains are disrupted, take tram 15 to Belém.
- **Notes:** The EUR 5.60 is the earlier estimate for a return to Cascais on one card. Stopping at Belém on the way means separate tickets, so the total may be a little higher; not confirmed. Keep the ticket card: you scan it to enter and again to leave, and it is checked on board. Fast and slow trains cost the same, so check the board for the faster one. The fresh-produce market in the same building as the Time Out Market, opposite the station, is open in the mornings if you want a look on another day.

### 14:15–15:30 — Belém: Jerónimos church, a custard tart and the riverside
- **ID:** lisbon-belem
- **Place:** Jerónimos church → Pastéis de Belém → Padrão dos Descobrimentos
- **Image query:** Jerónimos Monastery church Belém
- **Directions:** Go first to the church of the Jerónimos Monastery. It is free and has its own queue, to the right of the paid cloister line. Then buy a tart at Pastéis de Belém next door and eat it by the river at the Monument to the Discoveries.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the church is closed for Good Friday services or a strike, see the monastery front and the riverside.
- **Notes:** The church is free; one 2026 guide gives Tuesday to Saturday 10:30–17:00, which is why this stop moved to the afternoon. Good Friday hours are not confirmed, and a strike closed Belém monuments on Good Friday 2025. A tart costs about EUR 1.50, from the food budget. The cloister, tower and monument interiors are paid and not planned. At Pastéis de Belém use the takeaway counter, not the long queue for tables. In the church cover your shoulders and take off your hat; lunchtime (12:00–14:00) is said to have the shortest queue.
- **Source:** https://www.meganstarr.com/jeronimos-monastery-lisbon/ | checked: 2027-01-01 | note: Free church entry, separate queue and hours; travel blog.

### 15:35–16:10 — Train on to Cascais
- **ID:** cascais-belem-train
- **Place:** Belém → Cascais
- **Image query:** Cascais train coast
- **Directions:** Take the next Cascais-line train from Belém to the end of the line. Sit on the left for the sea.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** If trains are disrupted, stay in Belém and walk to the Belém Tower.
- **Notes:** Fare is part of the day's train total; not confirmed. Sit on the left side for the sea view.

### 16:10–19:10 — Cascais old town, Marechal Carmona park and sunset at Boca do Inferno
- **ID:** cascais-walk
- **Place:** Cascais old town → marina → Boca do Inferno
- **Image query:** Boca do Inferno Cascais
- **Directions:** Walk from the station through the old town and along the coast path to the cliffs, about 25 minutes each way.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** On the way to Boca do Inferno walk through Parque Marechal Carmona, a free park listed as open 08:00–20:00 (third-party listing). Stay at Boca do Inferno for sunset, roughly 18:55, an estimate.

### 19:25–20:05 — Train back to Lisbon
- **ID:** cascais-lisbon-train
- **Place:** Cascais → Cais do Sodré
- **Image query:** Cascais station
- **Directions:** Walk back to Cascais station, about 20 minutes from Boca do Inferno, and take the train to Cais do Sodré. The hostel is a 10-minute walk uphill.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** None needed; trains run into the evening.
- **Notes:** Evening train times on Good Friday were not checked.

## 2027-03-27 — Sintra and Azenhas do Mar
- **ID:** day-19
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** A free garden path into the Sintra hills first, then the old town, then the cliff village of Azenhas do Mar for sunset.

### 08:15–09:00 — Train to Sintra
- **ID:** lisbon-sintra-train
- **Place:** Lisbon Rossio → Sintra
- **Image query:** Rossio station Lisbon
- **Directions:** Trains run every 20 to 30 minutes and take about 40 minutes.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Notes:** Stay on until the last stop, called Sintra. Many visitors get off one stop early at Portela de Sintra by mistake. Keep the ticket card to scan out.

### 09:15–10:00 — Volta do Duche walk into the old town
- **ID:** sintra-volta-do-duche
- **Place:** Sintra station → Volta do Duche → Parque da Liberdade → Praça da República
- **Image query:** Sintra Volta do Duche
- **Directions:** From the station follow the curving road called Volta do Duche towards the old town, about 15 minutes. Pass the tiled Moorish Fountain on the way. Look into Parque da Liberdade, the public park on the hillside, then carry on to Praça da República in front of the National Palace.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In heavy rain, wait in a café in the old town.
- **Notes:** All free. Parque da Liberdade hours (listed as 09:00–20:00) come from a third-party guide and are not confirmed.
- **Source:** https://www.virtualtourist.com/travel/Europe/Portugal/Distrito_de_Lisboa/Sintra-279605/Things_To_Do-Sintra-TG-C-1.html | checked: 2027-01-01 | note: Moorish Fountain and Parque da Liberdade listed as free; third-party guide.

### 10:00–12:30 — Vila Sassetti garden path into the hills
- **ID:** sintra-vila-sassetti
- **Place:** Vila Sassetti
- **Image query:** Vila Sassetti Sintra garden path
- **Directions:** The entrance is 10 to 15 minutes on foot from the station side of the old town. Follow the marked path up through the garden and the woods, past the villa, as far as you like. Turn back in time to be in the old town for lunch. Wear shoes with grip; the path is steep in places.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If the gate is locked, take the Caminho de Santa Maria instead: it climbs from the old town to the outer gate of the Moorish Castle in about 55 minutes, with two viewpoints on the way; the area before the ticket gate is free. Or walk 15 minutes west to the terrace and arch of the Seteais palace. If both paths are closed, stay in Parque da Liberdade and the old-town lanes.
- **Notes:** Free entry; the official page lists 10:00–18:00. This replaces Pena Palace, which is a paid visit and is left out at the traveller's request. The path leads up towards the paid Moorish Castle and Pena gates; do not go in. How far the path goes and the walking time were not checked. Warning: a Sintra guide updated on 29 December 2026 says the Vila Sassetti gate is locked, and the park authority closed it and the Santa Maria path in winter 2025–26; no reopening notice was found, although the official page still lists it as open. Check before you go. Start as soon as it opens to have the path to yourself; one traveller called the walk up through the hills the best part of Sintra.
- **Source:** https://www.parquesdesintra.pt/en/parks-monuments/villa-sassetti/ | checked: 2027-01-01 | note: Official page: free, open 10:00–18:00, 10-15 minutes on foot from the station.

### 13:00–15:45 — Sintra old town
- **ID:** sintra-old-town
- **Place:** Sintra old town
- **Image query:** Sintra old town
- **Directions:** Have lunch and walk the lanes, then walk to the bus stops by Sintra station.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Notes:** Eat lunch before 15:00: small restaurants close in the afternoon until about 19:30. Try a travesseiro, the local almond and egg-cream puff pastry, at Piriquita, Rua das Padarias 1, listed as open 10:00–20:00; the price and Easter Saturday hours are not confirmed.
- **Source:** https://visitsintra.travel/en/eat-drink/regional-flavours/travesseiros | checked: 2027-01-01 | note: Travesseiros as the regional pastry; Piriquita address and hours from a directory listing.

### 16:00–16:40 — Bus to Azenhas do Mar
- **ID:** sintra-azenhas-bus
- **Place:** Sintra station → Azenhas do Mar
- **Image query:** Sintra coast road Colares
- **Directions:** Take a Carris Metropolitana bus (1247, 1248 or 1254) towards Azenhas do Mar. Pay the driver or use the Navegante card.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 6 EUR
- **Fallback:** A taxi or ride-hail takes about 15 minutes.
- **Notes:** The cost is an estimate for both directions. Buses run every 30 to 60 minutes; check the Saturday times on the day.
- **Source:** https://www.rome2rio.com/s/Sintra/Azenhas-do-Mar | checked: 2026-12-31 | note: Carris Metropolitana, about 32 minutes, roughly every 30 minutes. Third-party listing; fare is an estimate.

### 16:45–19:10 — Azenhas do Mar viewpoint and sunset
- **ID:** azenhas-sunset
- **Place:** Miradouro das Azenhas do Mar
- **Image query:** Azenhas do Mar sunset
- **Directions:** Walk down through the village to the viewpoint on the south side. Bring a warm layer; the cliff is windy.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** If it is cloudy or the last bus is early, leave before sunset.
- **Notes:** Sunset should be close to 18:55; this is an estimate from 2026 times, so check it on the day.

### 19:20–20:00 — Bus back to Sintra
- **ID:** azenhas-sintra-bus
- **Place:** Azenhas do Mar → Sintra station
- **Image query:** Sintra train station
- **Directions:** Check the time of the last bus when you arrive and plan around it.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** Take a taxi or ride-hail to Sintra station, about EUR 12 to 15.
- **Notes:** The last evening bus is not confirmed. Do not rely on it without checking.
- **Source:** https://transitapp.com/en/region/lisbon/carris-metropolitana/autocarro-1254 | checked: 2026-12-31 | note: Line 1254 stops at Azenhas do Mar about 35 minutes from Sintra, roughly hourly. Evening times not confirmed.

### 20:15–21:00 — Train back to Lisbon
- **ID:** sintra-lisbon-train
- **Place:** Sintra → Lisbon Rossio
- **Image query:** Sintra train station
- **Directions:** Take any train back. Pack tonight and set clocks forward one hour.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD

## 2027-03-28 — Easter Sunday and the flight home
- **ID:** day-20
- **City:** Lisbon
- **Timezone:** Europe/Lisbon
- **Summary:** A last viewpoint, lunch at Faz Frio, and a rest in the Gulbenkian garden on the way to the airport for an evening flight. Clocks go forward one hour overnight.

### 10:30–12:30 — Príncipe Real and the São Pedro de Alcântara viewpoint
- **ID:** lisbon-last-walk
- **Place:** Príncipe Real → Miradouro de São Pedro de Alcântara
- **Image query:** Miradouro de São Pedro de Alcântara Lisbon
- **Directions:** Leave bags at the hostel after checkout. Walk through the Príncipe Real garden to the viewpoint.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR

### 12:30–14:00 — Lunch at Faz Frio
- **ID:** lisbon-faz-frio-lunch
- **Place:** Faz Frio
- **Address:** Rua Dom Pedro V 96, 1250-094 Lisboa
- **Image query:** Faz Frio restaurant Lisbon
- **Directions:** It is on the same street as the viewpoint, 3 minutes away.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Fallback:** Eat at another place in Príncipe Real if it is closed.
- **Notes:** Listings give mains at EUR 8 to 15, and up to EUR 25 a person with drinks. Hours differ between listings and Easter Sunday opening is not confirmed, so call ahead. Paid from the food budget.
- **Source:** https://www.timeout.com/lisbon/restaurants/antiga-casa-faz-frio | checked: 2026-12-31 | note: Address and price range; this listing shows Monday to Saturday only.

### 14:15–16:30 — Collect the bags, then the Gulbenkian garden
- **ID:** lisbon-gulbenkian-garden
- **Place:** Lost Inn Lisbon → Jardim Gulbenkian
- **Address:** Avenida de Berna 45A, 1067-001 Lisboa
- **Image query:** Gulbenkian garden Lisbon
- **Directions:** Walk down from Príncipe Real to the hostel and collect your bag by about 14:30. Take the blue metro line from Baixa-Chiado to São Sebastião. The garden is a few minutes from the station: ponds, tall trees and quiet paths. Rest here until it is time to leave.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** 0 EUR
- **Fallback:** In rain, or with a heavy bag, have coffee and gelato near the hostel instead and go to the airport from Baixa-Chiado.
- **Notes:** The garden is free and open every day until sunset. You will have your bag with you. São Sebastião is also on the red line, which goes to the airport. The metro route is from general knowledge and the timing was not checked.
- **Source:** https://gulbenkian.pt/the-foundation/garden/ | checked: 2027-01-01 | note: Official: garden free, open daily until sunset.

### 16:30–17:15 — Leave for the airport
- **ID:** lisbon-airport-transfer
- **Place:** Lisbon hostel → Lisbon Airport (LIS)
- **Image query:** Lisbon metro
- **Directions:** Collect bags and take the metro. Adjust to the issued ticket and arrive 3 hours early.
- **Booking status:** proposed
- **Booking required:** no
- **Cost:** TBD
- **Notes:** From the Gulbenkian garden, take the red metro line from São Sebastião direct to Aeroporto.

### TBD — Fly Lisbon to Mumbai
- **ID:** lisbon-bom-company-flight
- **Place:** Lisbon Airport (LIS) → Mumbai (BOM)
- **Image query:** Lisbon airport departure
- **Directions:** Company to confirm the flight.
- **Booking status:** selected
- **Booking required:** yes
- **Cost:** TBD
- **Notes:** Emirates listed a 21:25 flight on 28 March.
- **Source:** https://www.google.com/travel/flights | checked: 2026-12-31 | note: Live times.
