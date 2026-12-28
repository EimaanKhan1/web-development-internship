# Web Development Internship — Eimaan Khan

Weekly web development internship tasks (Weeks 2–8), each in its own folder.

## Projects

| Week | Project | Folder |
|------|---------|--------|
| 2 | Wayfarer · Destination Exploration (travel & tourism site) | [`week-2/`](week-2/) |
| 3 | Wayfarer · Personalized Travel Experience (profile, favorites, dashboard) | [`week-3/`](week-3/) |
| 4 | Coming soon | — |
| 5 | Coming soon | — |
| 6 | Coming soon | — |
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
