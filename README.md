# Web Development Internship — Eimaan Khan

Weekly web development internship tasks (Weeks 1–8). Week 1 is the personal
portfolio (separate live site); Weeks 2–8 are each in their own folder here.

**Final project:** [`week-8/`](week-8/) — **Wayfarer, the Travel & Tourism
Experience Platform**, combining all eight weeks into one professional product:
destination exploration, personalization, trip planning, travel services and
booking, reviews and ratings, and smart recommendations, with dark/light mode
and a meet-the-developer profile. Built with HTML, CSS and JavaScript by
**Eimaan Khan** (CODIORA Web Development Internship, UET Mardan).

## 🌐 Live Websites — click to open

### 👉 [Open All Weeks 1–8](https://eimaankhan1.github.io/web-development-internship/)

[![Week 2 Hunza](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Hunza_Valley_HDR.jpg/500px-Hunza_Valley_HDR.jpg)](https://eimaankhan1.github.io/web-development-internship/week-2/)
[![Week 3 Santorini](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Oia_Santorini_2023.jpg/500px-Oia_Santorini_2023.jpg)](https://eimaankhan1.github.io/web-development-internship/week-3/)
[![Week 4 Skardu](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Shangrila%2C_Lower_Kachura_Lake.jpg/500px-Shangrila%2C_Lower_Kachura_Lake.jpg)](https://eimaankhan1.github.io/web-development-internship/week-4/)
[![Week 5 Maldives](https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Diamonds_Thudufushi_Beach_and_Water_Villas%2C_May_2017_-08.jpg/500px-Diamonds_Thudufushi_Beach_and_Water_Villas%2C_May_2017_-08.jpg)](https://eimaankhan1.github.io/web-development-internship/week-5/)
[![Week 6 Bali](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Rice_fields_at_Jatiluwih._Bali%2C_Indonesia.JPG/500px-Rice_fields_at_Jatiluwih._Bali%2C_Indonesia.JPG)](https://eimaankhan1.github.io/web-development-internship/week-6/)
[![Week 7 Cappadocia](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Cappadociasunrise.jpg/500px-Cappadociasunrise.jpg)](https://eimaankhan1.github.io/web-development-internship/week-7/)
[![Week 8 Swat](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Kalam%2C_Swat_%28Pakistan%29.jpg/500px-Kalam%2C_Swat_%28Pakistan%29.jpg)](https://eimaankhan1.github.io/web-development-internship/week-8/)

| Week | Project | Live Website (click) | Code |
|------|---------|----------------------|------|
| 1 | Eimaan Khan · Portfolio | [▶ Open Week 1](https://eimaankhan1.github.io/my-portfolio/) | separate repo |
| 2 | Destination Exploration | [▶ Open Week 2](https://eimaankhan1.github.io/web-development-internship/week-2/) | [`week-2/`](week-2/) |
| 3 | Personalized Travel Experience | [▶ Open Week 3](https://eimaankhan1.github.io/web-development-internship/week-3/) | [`week-3/`](week-3/) |
| 4 | Smart Trip Planner | [▶ Open Week 4](https://eimaankhan1.github.io/web-development-internship/week-4/) | [`week-4/`](week-4/) |
| 5 | Travel Services & Booking | [▶ Open Week 5](https://eimaankhan1.github.io/web-development-internship/week-5/) | [`week-5/`](week-5/) |
| 6 | Reviews & Travel Community | [▶ Open Week 6](https://eimaankhan1.github.io/web-development-internship/week-6/) | [`week-6/`](week-6/) |
| 7 | Smart Travel Assistant | [▶ Open Week 7](https://eimaankhan1.github.io/web-development-internship/week-7/) | [`week-7/`](week-7/) |
| 8 | Final Platform | [▶ Open Week 8 Final](https://eimaankhan1.github.io/web-development-internship/week-8/) | [`week-8/`](week-8/) |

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

## Week 7 — Smart Travel Features & Platform Optimization

The platform starts helping travelers decide, instead of only displaying
information: a smart recommendation engine plus a chat-style travel
assistant, in a deep slate/indigo + cyan→lime design.

- **Travel preference form** — budget (Low / Medium / High with per-day
  bands), travel type (Adventure, Relaxation, Family, Cultural, Luxury,
  Budget), preferred environment (Beaches, Mountains, Historical, Adventure,
  Cultural, Nature & Wildlife, or Any), trip duration slider (2–10 days) and
  number of travelers with a stepper and validation. Preferences update the
  recommendations live and are saved in local storage, with a reset option.
- **Recommendation system** — rule-based JavaScript scoring (no ML): each of
  the 10 destinations is scored out of ~99 on environment match (30), travel
  type match (25), budget fit (20), duration fit vs ideal days (15) and
  rating (up to 9). Adventure + Mountains + Medium budget ranks Hunza,
  Skardu and Swat at the top, as in the task example. Matching services for
  the top destination are recommended underneath.
- **Smart recommendation cards** — photo, name, location, rating, match-score
  ring, estimated total cost (daily cost × duration × travelers), a generated
  "Why recommended" list explaining every matched rule, and a View Details
  dialog with highlights, activities, best season, cost breakdown and links
  to the Week 4 planner, Week 5 booking and Week 6 reviews.
- **Travel assistant** — chat interface with suggested question chips ("Where
  should I travel?", "What can I do there?", "What should I choose for a low
  budget?", "Which destination is suitable for families?" and more), free-text
  input with keyword matching (cheap, family/kids, adventure, beach, mountain,
  culture, luxury, relax, food, cost, season…), typing indicator, answers
  built from real ratings/costs and your current preferences, follow-up chips
  and clear-chat.
- **Platform optimization** — lazy-loaded images served at card size (800px)
  with reserved width/height, semantic landmarks and skip link, keyboard-
  friendly chips/sliders with visible focus, aria-live updates, skeleton
  shimmer while scoring, helpful empty state, reduced-motion support and
  fully responsive layouts. An optimization checklist section on the page
  documents the improvements.

File structure:

- `week-7/index.html` — hero, preference form, recommendations, assistant, optimization
- `week-7/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-7/css/styles.css` — Week 7 slate/indigo + cyan→lime design system
- `week-7/js/smart.js` — scoring engine, recommendation cards, travel
  assistant keyword logic, preference persistence (`window.SmartLogic`)
- `week-7/js/` — `data.js`, `utils.js` (shared Wayfarer data and helpers)

## Week 8 — Final Professional Travel & Tourism Experience Platform

The final project combines every major feature from Weeks 2–7 into one
polished, real-world product in a rich emerald-teal + warm sand + coral
design, with a dark/light mode toggle.

- **Professional home page** — hero with search and popular quick tags, live
  platform stats, photo collage, popular destinations, featured travel
  experiences, services and reviews previews, and a call-to-action section.
- **Destinations / Explore** — search across names, countries and highlights,
  category chips, budget filter, and sorting (popularity, rating, price,
  name), with result counts and a helpful empty state.
- **Destination details** — dialog with photo gallery, location, description,
  highlights, activities, estimated daily budget, ideal duration, best
  season, rating and a trip-cost estimate.
- **Travel services & booking** — 24 services across hotels, transportation,
  tour packages, activities and restaurants; service detail dialogs with
  facilities and terms; a validated booking form (name, email, phone, date,
  people) with a live price summary (price × people + 5% service fee),
  confirmation with a generated Booking ID (e.g. `TRV-00125`), and saved
  bookings with cancellation in local storage.
- **Reviews & ratings** — average rating with 5→1 star distribution bars,
  36 seeded reviews plus your own, star filtering, helpful votes, and a
  write-a-review form with an interactive 1–5 star picker (Poor → Excellent)
  and validation.
- **Smart recommendations** — preference form (budget, travel type,
  preferred environment, duration, travelers) feeding a rule-based scoring
  engine with match percentages, estimated totals and generated
  "Why recommended" reasons (Adventure + Mountains + Medium budget ranks
  Hunza, Skardu and Swat at the top, as in the Week 7 task example).
- **Favorites & My Trip** — heart any destination, add places to a trip plan
  with editable days, and see live place/day/budget totals — all persisted
  in local storage.
- **Meet the developer** — profile section for **Eimaan Khan** (Web
  Development Intern, CODIORA, UET Mardan) with an illustrated girl-traveler
  avatar, skills list and the full 8-week journey with links to every week.
- **Quality** — fully responsive with a mobile menu, sticky navigation,
  skip link, ARIA labels/live regions, keyboard-friendly controls, visible
  focus, reduced-motion support, lazy-loaded sized images, and no broken
  links or console errors.

File structure:

- `week-8/index.html` — the complete final platform (single page)
- `week-8/credits.html` — photo credits (Wikimedia Commons, CC licenses)
- `week-8/css/styles.css` — Week 8 emerald/sand/coral design system + dark mode
- `week-8/js/final.js` — all integrated logic by module (explore, smart
  scoring, booking, reviews, favorites/plan, theme; `window.FinalLogic`)
- `week-8/js/` — `data.js`, `utils.js` (shared Wayfarer data and helpers)
