# Web Development Internship — Eimaan Khan

Weekly web development internship tasks (Weeks 2–8), each in its own folder.

## Projects

| Week | Project | Folder |
|------|---------|--------|
| 2 | Wayfarer · Destination Exploration (travel & tourism site) | [`week-2/`](week-2/) |
| 3 | Wayfarer · Personalized Travel Experience (profile, favorites, dashboard) | [`week-3/`](week-3/) |
| 4 | Wayfarer · Smart Trip Planner (trip creation, day-by-day itinerary) | [`week-4/`](week-4/) |
| 5 | Wayfarer · Travel Services & Booking (services, booking workflow) | [`week-5/`](week-5/) |
| 6 | Wayfarer · Reviews & Travel Community (ratings, reviews, helpful votes) | [`week-6/`](week-6/) |
| 7 | Coming soon | — |
| 8 | Coming soon | — |

## Week 2 — Wayfarer

A travel & tourism website with destination search, category filters, sorting,
detail dialogs and photo galleries for ten destinations.

- `week-2/index.html` — main page
- `week-2/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-2/css/styles.css` — styles
- `week-2/js/` — `data.js`, `app.js`, `art.js`, `utils.js`

Photographs are loaded from Wikimedia Commons; authors and licenses are listed
in `week-2/credits.html`.

## Week 3 — Personalized Travel Experience

Week 2's Wayfarer site enhanced with a personalized experience:

- **User profile** — name, profile image (initials avatar over a cover photo),
  short bio, favorite destination count and planned trips count; name, tagline
  and bio are editable and saved in local storage.
- **Favorite destinations** — heart toggle on every card and in the detail
  dialog; save, remove and view all saved destinations in the Favorites section.
- **Personalized dashboard** — recently viewed destinations, favorite
  destinations, popular recommendations (which lean toward the categories and
  travel styles you save/view) and quick navigation cards, plus travel stats.
- **Planned trips** — "Plan this trip" on cards and in the dialog builds a
  planned-trips list with ideal days and estimated cost on the profile.
- **Improved UI/UX** — expanded navigation with a favorites badge, animated
  section reveals and heart pop, hover lift on cards, toast notifications and
  responsive layouts for tablet and mobile.
- **JavaScript** — local storage persistence, favorite toggle, dynamic UI
  re-rendering on every change, and interactive toast notifications.

File structure:

- `week-3/index.html` — dashboard, explore, favorites and profile sections
- `week-3/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-3/css/styles.css` — shared Wayfarer design system
- `week-3/css/personal.css` — Week 3 dashboard/profile/favorite styles
- `week-3/js/personal.js` — profile, favorites, planned trips, recently
  viewed and recommendations (local storage state)
- `week-3/js/` — `data.js`, `app.js`, `art.js`, `utils.js` (from Week 2)

## Week 4 — Smart Trip Planner

The Travel & Tourism platform grows from discovery into planning: a Trip
Planning & Itinerary Management module with a fresh sky/teal + orange design.

- **Create a trip** — form for trip name, destination (the 10 Wayfarer
  destinations or a custom place), starting/ending dates, number of travelers
  and description, with inline validation (required fields, end date on/after
  start date, travelers ≥ 1) and a live days/budget preview.
- **Trip overview** — destination photo, travel dates, calculated number of
  days, travelers, activity count, estimated budget
  (daily cost × days × travelers) and status (Upcoming / Ongoing / Completed).
- **Day-by-day itinerary** — one card per day generated from the trip dates;
  add an extra itinerary day at any time.
- **Activity cards** — name, location, time, short description and category
  (Sightseeing, Food, Adventure, Shopping, Culture, Entertainment) with
  color-coded chips; add, edit and remove activities.
- **Trip summary** — destination, total days, total activities, travelers,
  estimated budget and the complete itinerary, with copy-to-clipboard and
  print-friendly summary.
- **JavaScript** — date calculation, dynamic budget/summary updates, form
  validation, toast notifications, multiple saved trips in local storage, and
  a one-click sample Hunza trip.

File structure:

- `week-4/index.html` — hero, create-trip form, my trips, itinerary, summary
- `week-4/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-4/css/styles.css` — Week 4 sky/teal + orange design system
- `week-4/js/planner.js` — trip/activity CRUD, validation, calculations,
  local storage state and rendering
- `week-4/js/` — `data.js`, `utils.js` (shared Wayfarer data and helpers)

## Week 5 — Travel Services & Booking Experience

The platform moves from planning to booking: a Travel Services + Booking
Workflow module with a deep navy + gold design.

- **Travel services section** — 24 services across Hotels, Transportation,
  Tour Packages, Activities and Restaurants, each card showing image, name,
  location, category, rating, price, View Details and Book Now.
- **Service details** — dialog with photo gallery, description, rating,
  price, facilities/features, terms and a Book Now button.
- **Booking form** — full name, email, phone, selected service, booking
  date, number of people (with stepper) and special request, with inline
  validation (required fields, valid email/phone, date not in the past).
- **Booking summary** — customer, service, date, people, price per person,
  subtotal, 5% service fee, total amount and booking status, updating live.
- **Booking confirmation** — "Booking Request Submitted Successfully" with a
  generated booking ID (e.g. TRV-00125); no real payment is taken.
- **JavaScript** — category filtering, search, destination filter, sorting,
  form validation, dynamic price calculation, booking ID generation, a
  4-step progress indicator, toast notifications, and My Bookings saved in
  local storage with cancel support.

File structure:

- `week-5/index.html` — hero, services, booking form/summary, my bookings
- `week-5/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-5/css/styles.css` — Week 5 navy + gold design system
- `week-5/js/booking.js` — services catalogue extension, filtering/search,
  details dialog, validation, pricing, confirmation, local storage bookings
- `week-5/js/` — `data.js`, `utils.js` (shared Wayfarer data and helpers)

## Week 6 — Reviews, Ratings & Travel Community

The platform gains user-generated feedback: travelers rate destinations and
services, write reviews, and help each other decide. Bright mint + violet +
amber community design, clearly different from Weeks 2–5.

- **Review section** — 36 seeded reviews (shared data plus extra seeds so
  every star level 1–5 is represented), each with initials avatar, name,
  verified-trip badge, star rating with label, title, review text, date and
  the destination/service reviewed with its photo.
- **Rating system** — interactive 1–5 star picker with hover preview,
  keyboard (arrow keys) support and labels: 1 Poor, 2 Needs Improvement,
  3 Average, 4 Good, 5 Excellent.
- **Write a review** — name, destination/service selector, star rating,
  optional title, review text, optional photo by URL or upload (max 400 KB,
  with preview), inline validation and a live preview card.
- **Review filtering** — All / 5 / 4 / 3 / 2 / 1 star chips with counts,
  plus destination filter, keyword search and sorting (most helpful,
  newest, highest, lowest).
- **Helpful button** — "👍 Helpful — 24" on every review; one toggle vote
  per visitor, persisted in local storage.
- **Average rating** — community average (4.1 / 5 from the seeded reviews), total reviews and
  5→1 star distribution progress bars that also act as filters, updating
  live when a review is added.
- **Community** — most-helpful review spotlight, top-rated destinations
  leaderboard, top reviewers leaderboard and community stats. Your own
  reviews are saved in local storage and can be deleted.

File structure:

- `week-6/index.html` — hero, rating summary, reviews, write-a-review, community
- `week-6/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-6/css/styles.css` — Week 6 mint + violet + amber design system
- `week-6/js/reviews.js` — seed extension, stats/filter/sort logic,
  star picker, validation, helpful votes, leaderboards, local storage
- `week-6/js/` — `data.js`, `utils.js` (shared Wayfarer data and helpers)
