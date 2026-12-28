/* ============================================================================
   Wayfarer Week 8 — Final Travel & Tourism Experience Platform
   One integrated page combining Weeks 2–7:
     Explore (W2) · Favorites/profile spirit (W3) · Trip plan (W4)
     Services & booking (W5) · Reviews & community (W6) · Smart picks (W7)
   Pure logic is exposed as window.FinalLogic for testing; the UI layer only
   initialises when the page elements exist.
   ============================================================================ */
(function () {
  'use strict';

  const DATA = (typeof window !== 'undefined' && window.DATA) || {
    destinations: [], services: [], reviews: [], categories: [], travelTypes: [], budgets: [], serviceCategories: []
  };
  const W = (typeof window !== 'undefined' && window.W) || null;
  const esc = W ? W.esc : (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = W ? W.money : (n) => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
  const stars = W ? W.stars : (r) => '★'.repeat(Math.max(0, Math.min(5, Math.round(r || 0)))) + '☆'.repeat(5 - Math.max(0, Math.min(5, Math.round(r || 0))));

  /* ------------------------------------------------------------------ *
   * Catalogue extensions (from Weeks 5 & 6) so every service category
   * and every star level is represented in the final platform.
   * ------------------------------------------------------------------ */
  const EXTRA_SERVICES = [
    { id: 'svc-kachura-resort', name: 'Kachura Lakeside Resort', category: 'Hotels', destinationId: 'skardu', location: 'Lower Kachura Lake, Skardu', rating: 4.6, price: 95, description: 'Quiet lakeside rooms with mountain views, boat rides at sunrise and home-style Baltistani food.', facilities: ['Lake-view rooms', 'Breakfast included', 'Boat rides', 'Garden'], terms: 'Free cancellation up to 48 hours before arrival.' },
    { id: 'svc-caldera-catamaran', name: 'Caldera Catamaran Transfer & Cruise', category: 'Transportation', destinationId: 'santorini', location: 'Athinios Port, Santorini', rating: 4.7, price: 68, description: 'Sail across the caldera with swim stops at the hot springs and views of the white villages above.', facilities: ['Snorkeling gear', 'Drinks included', 'Sunset option', 'Hotel pickup'], terms: 'Weather dependent; full refund if cancelled by the operator.' },
    { id: 'svc-kyoto-heritage-tour', name: 'Kyoto Heritage Day Tour', category: 'Tour Packages', destinationId: 'kyoto', location: 'Central Kyoto, Japan', rating: 4.8, price: 145, description: 'A guided day through Fushimi Inari, Kinkaku-ji and Gion with a local historian.', facilities: ['Local guide', 'Entrance fees', 'Small group', 'Lunch stop'], terms: 'Meet at Kyoto Station 15 minutes before departure.' },
    { id: 'svc-bali-temple-tour', name: 'Bali Temples & Terraces Tour', category: 'Tour Packages', destinationId: 'bali', location: 'Ubud, Bali', rating: 4.7, price: 79, description: 'Sacred temples, jungle waterfalls and the Tegalalang rice terraces in one relaxed day.', facilities: ['Private driver', 'Entrance fees', 'Waterfall swim', 'Hotel pickup'], terms: 'Modest dress required at temples; sarongs provided.' },
    { id: 'svc-kyoto-tea', name: 'Traditional Tea Ceremony', category: 'Activities', destinationId: 'kyoto', location: 'Higashiyama, Kyoto', rating: 4.9, price: 58, description: 'Whisk matcha with a tea master in a machiya townhouse and learn the quiet ritual step by step.', facilities: ['Tea master host', 'Kimono option', 'Sweets included', 'English guidance'], terms: 'Please arrive 10 minutes early; socks required.' },
    { id: 'svc-swat-river-cafe', name: 'Swat Riverbank Café', category: 'Restaurants', destinationId: 'swat', location: 'Kalam, Swat Valley', rating: 4.4, price: 16, description: 'Trout, chapli kebab and kahwa beside the rushing Swat river, with charpoy seating under the pines.', facilities: ['Riverside seating', 'Local specialties', 'Family friendly', 'Cash & card'], terms: 'Walk-ins welcome; large groups please call ahead.' },
    { id: 'svc-petra-cave-dining', name: 'Cave Restaurant Dinner, Petra', category: 'Restaurants', destinationId: 'petra', location: 'Wadi Musa, Petra', rating: 4.6, price: 64, description: 'Dinner inside a Nabataean cave with mezze, mansaf and mint tea under carved stone arches.', facilities: ['Historic cave setting', 'Set menus', 'Vegetarian options', 'Shuttle from gate'], terms: 'Reservation recommended in high season.' }
  ];

  const EXTRA_REVIEWS = [
    { id: 'x1', item: 'hunza', name: 'Ali Raza', rating: 5, date: '2026-09-18', verified: true, helpful: 24, title: 'Best trip of my life', text: 'Attabad Lake at sunrise and the drive on the Karakoram Highway were unforgettable. Book the boat early in the morning.' },
    { id: 'x2', item: 'skardu', name: 'Fatima Noor', rating: 4, date: '2026-08-30', verified: true, helpful: 17, title: 'Beautiful but cold nights', text: 'Shangrila and the cold desert are stunning. Pack warm layers even in summer and keep a buffer day for weather.' },
    { id: 'x3', item: 'swat', name: 'Bilal Ahmed', rating: 3, date: '2026-07-12', verified: true, helpful: 9, title: 'Lovely valley, busy roads', text: 'Malam Jabba and Kalam are gorgeous, but weekend traffic from Mingora is slow. Travel on weekdays if you can.' },
    { id: 'x4', item: 'maldives', name: 'Hira Shah', rating: 5, date: '2026-10-02', verified: true, helpful: 31, title: 'Pure paradise', text: 'Snorkeling with turtles straight from the villa deck. Expensive, yes, but worth every rupee for a honeymoon.' },
    { id: 'x5', item: 'santorini', name: 'Usman Tariq', rating: 4, date: '2026-06-21', verified: false, helpful: 12, title: 'Sunsets and crowds', text: 'Oia at sunset is magical and crowded in equal measure. Stay in Imerovigli for the same view with half the people.' },
    { id: 'x6', item: 'bali', name: 'Ayesha Khan', rating: 5, date: '2026-09-05', verified: true, helpful: 21, title: 'Ubud stole my heart', text: 'Rice terraces, temples and the kindest people. The cooking class was the highlight of our whole Indonesia trip.' },
    { id: 'x7', item: 'cappadocia', name: 'Hamza Iqbal', rating: 2, date: '2026-05-27', verified: true, helpful: 14, title: 'Balloon cancelled twice', text: 'The cave hotel was lovely, but wind cancelled our balloon flight two mornings in a row. Keep spare days in your plan.' },
    { id: 'x8', item: 'petra', name: 'Maryam Aslam', rating: 5, date: '2026-04-16', verified: true, helpful: 19, title: 'Walk the Siq at dawn', text: 'Entering Petra at opening time, almost alone, then seeing the Treasury appear — I will remember it forever.' },
    { id: 'x9', item: 'kyoto', name: 'Danish Ali', rating: 4, date: '2026-11-08', verified: true, helpful: 15, title: 'Autumn colors everywhere', text: 'Fushimi Inari early morning is peaceful; by ten it is packed. The tea ceremony was a calm, beautiful hour.' },
    { id: 'x10', item: 'serengeti', name: 'Zainab Tariq', rating: 5, date: '2026-08-14', verified: true, helpful: 27, title: 'Lions at sunrise', text: 'Our guide found a pride of lions before breakfast. The safari lodges and starry skies were beyond expectations.' },
    { id: 'x11', item: 'svc-attabad-lodge', name: 'Omar Farooq', rating: 3, date: '2026-09-25', verified: true, helpful: 6, title: 'Great view, basic rooms', text: 'You pay for the lake view, and it delivers. Rooms are simple and hot water was limited in the evening.' },
    { id: 'x12', item: 'svc-cappadocia-balloon', name: 'Noor Fatima', rating: 1, date: '2026-05-29', verified: false, helpful: 11, title: 'Refund took weeks', text: 'Flight was cancelled for weather, which I understand, but the refund process was slow and confusing.' }
  ];

  const RATING_LABELS = { 1: 'Poor', 2: 'Needs Improvement', 3: 'Average', 4: 'Good', 5: 'Excellent' };
  const SERVICE_FEE_RATE = 0.05;

  /* ------------------------------ lookups ------------------------------ */
  const destById = (id) => DATA.destinations.find((d) => d.id === id) || null;
  function allServices() {
    const known = new Set(DATA.services.map((s) => s.id));
    return DATA.services.concat(EXTRA_SERVICES.filter((s) => !known.has(s.id)));
  }
  const serviceById = (id) => allServices().find((s) => s.id === id) || null;
  function itemName(id) {
    const d = destById(id); if (d) return d.name;
    const s = serviceById(id); if (s) return s.name;
    return 'Wayfarer trip';
  }
  function photoOf(item, width) {
    const dest = item && item.photos ? item : destById(item && item.destinationId);
    const url = dest && dest.photos && dest.photos[0];
    if (!url) return '';
    // Direct thumb.wikimedia.org URLs: swap the /960px-/ size segment
    // for a standard Wikimedia thumbnail size.
    const w = width || 800;
    const size = w <= 500 ? 500 : w <= 960 ? 960 : 1280;
    return url.replace(/\/\d+px-/, '/' + size + 'px-');
  }
  const initials = (name) => String(name || '?').trim().split(/\s+/).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || '?';

  /* --------------------------- explore logic --------------------------- */
  function filterDestinations(options) {
    const o = Object.assign({ query: '', category: 'All', budget: 'All', sort: 'popularity' }, options || {});
    const q = String(o.query).trim().toLowerCase();
    let list = DATA.destinations.filter((d) => {
      if (o.category !== 'All' && d.category !== o.category) return false;
      if (o.budget !== 'All' && d.budget !== o.budget) return false;
      if (!q) return true;
      const hay = [d.name, d.country, d.location, d.category, d.short, (d.styles || []).join(' '),
        (d.highlights || []).join(' '), (d.activities || []).join(' ')].join(' ').toLowerCase();
      return q.split(/\s+/).every((word) => hay.indexOf(word) !== -1);
    });
    const by = {
      popularity: (a, b) => b.popularity - a.popularity,
      rating: (a, b) => b.rating - a.rating || b.popularity - a.popularity,
      'price-low': (a, b) => a.dailyCost - b.dailyCost,
      'price-high': (a, b) => b.dailyCost - a.dailyCost,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    return list.sort(by[o.sort] || by.popularity);
  }
  const popularDestinations = (limit) => DATA.destinations.slice().sort((a, b) => b.popularity - a.popularity).slice(0, limit || 4);
  const featuredServices = (limit) => allServices().slice().sort((a, b) => b.rating - a.rating || b.price - a.price).slice(0, limit || 4);
  const filterServices = (category) => allServices().filter((s) => !category || category === 'All' || s.category === category);

  /* ------------------------- smart recommendation ---------------------- */
  const DEFAULT_PREFS = { budget: 'Medium', travelType: 'Adventure', category: 'Mountains', duration: 5, travelers: 2 };
  const ENV_TAGS = {
    hunza: ['Mountains', 'Nature & Wildlife'], skardu: ['Mountains', 'Nature & Wildlife'],
    swat: ['Mountains', 'Nature & Wildlife'], maldives: ['Beaches'],
    santorini: ['Beaches', 'Historical'], bali: ['Cultural', 'Nature & Wildlife'],
    cappadocia: ['Adventure', 'Historical'], petra: ['Historical', 'Adventure'],
    kyoto: ['Historical', 'Cultural'], serengeti: ['Nature & Wildlife', 'Adventure']
  };
  const RELATED = {
    Mountains: ['Nature & Wildlife', 'Adventure'], Beaches: ['Nature & Wildlife'],
    Historical: ['Cultural'], Cultural: ['Historical', 'Nature & Wildlife'],
    Adventure: ['Mountains', 'Nature & Wildlife'], 'Nature & Wildlife': ['Mountains', 'Beaches']
  };
  const TYPE_AFFINITY = {
    hunza: { Relaxation: 10, Family: 8 }, skardu: { Family: 8 }, swat: { Adventure: 12 },
    maldives: { Family: 10, Cultural: 5 }, santorini: { Family: 8, Adventure: 8 },
    bali: { Relaxation: 15, Adventure: 8 }, cappadocia: { Family: 8, Relaxation: 8 },
    petra: { Family: 6 }, kyoto: { Relaxation: 12 }, serengeti: { Relaxation: 8, Cultural: 8 }
  };

  function normalizePrefs(prefs) {
    const p = Object.assign({}, DEFAULT_PREFS, prefs || {});
    if (['Low', 'Medium', 'High'].indexOf(p.budget) === -1) p.budget = DEFAULT_PREFS.budget;
    if (DATA.travelTypes.length && DATA.travelTypes.indexOf(p.travelType) === -1) p.travelType = DEFAULT_PREFS.travelType;
    if (p.category !== 'Any' && DATA.categories.length && DATA.categories.indexOf(p.category) === -1) p.category = DEFAULT_PREFS.category;
    p.duration = Math.max(2, Math.min(10, Math.round(Number(p.duration) || DEFAULT_PREFS.duration)));
    p.travelers = Math.max(1, Math.min(10, Math.round(Number(p.travelers) || DEFAULT_PREFS.travelers)));
    return p;
  }
  const estimateCost = (dest, prefs) => dest.dailyCost * prefs.duration * prefs.travelers;

  function scoreDestination(dest, rawPrefs) {
    const prefs = normalizePrefs(rawPrefs);
    const reasons = [];
    let category;
    if (prefs.category === 'Any') { category = 18; reasons.push('Open to any environment — ranked on your other preferences'); }
    else if (dest.category === prefs.category) { category = 30; reasons.push('Matches your ' + prefs.category.toLowerCase() + ' preference'); }
    else if ((ENV_TAGS[dest.id] || []).indexOf(prefs.category) !== -1) { category = 28; reasons.push(dest.name + ' is a ' + prefs.category.toLowerCase() + ' escape at heart'); }
    else if ((RELATED[prefs.category] || []).indexOf(dest.category) !== -1) { category = 14; reasons.push('Close to your ' + prefs.category.toLowerCase() + ' preference (' + dest.category + ')'); }
    else category = 4;

    let type;
    const affinity = (TYPE_AFFINITY[dest.id] || {})[prefs.travelType];
    if ((dest.styles || []).indexOf(prefs.travelType) !== -1) { type = 25; reasons.push('Made for ' + prefs.travelType.toLowerCase() + ' trips'); }
    else if (affinity) { type = affinity; reasons.push('Good ' + prefs.travelType.toLowerCase() + ' options too'); }
    else if (prefs.travelType === 'Budget') type = dest.dailyCost <= 90 ? 25 : dest.dailyCost <= 140 ? 16 : dest.dailyCost <= 200 ? 8 : 3;
    else if (prefs.travelType === 'Luxury') type = dest.dailyCost >= 240 ? 25 : dest.dailyCost >= 180 ? 16 : 6;
    else type = 5;
    if (prefs.travelType === 'Budget' && dest.dailyCost <= 90) reasons.push('Very wallet-friendly at ' + money(dest.dailyCost) + '/day');
    if (prefs.travelType === 'Luxury' && dest.dailyCost >= 240) reasons.push('Premium stays and experiences at ' + money(dest.dailyCost) + '/day');

    const cost = dest.dailyCost;
    let budget;
    if (prefs.budget === 'Low') budget = cost <= 90 ? 20 : cost <= 140 ? 11 : cost <= 200 ? 5 : 1;
    else if (prefs.budget === 'Medium') budget = cost >= 90 && cost <= 175 ? 20 : cost < 90 ? 16 : cost <= 260 ? 9 : 3;
    else budget = cost >= 240 ? 20 : cost >= 150 ? 14 : cost >= 90 ? 10 : 7;
    if (budget >= 16) reasons.push('Fits your ' + prefs.budget.toLowerCase() + ' budget (' + money(cost) + '/day)');
    else if (budget <= 5) reasons.push('Above your ' + prefs.budget.toLowerCase() + ' budget at ' + money(cost) + '/day');

    const diff = Math.abs(dest.idealDays - prefs.duration);
    const duration = diff === 0 ? 15 : diff === 1 ? 12 : diff === 2 ? 9 : diff === 3 ? 6 : 3;
    if (diff <= 1) reasons.push('Ideal for ' + dest.idealDays + ' days — close to your ' + prefs.duration + '-day plan');
    if (dest.rating >= 4.8) reasons.push('Top-rated by travelers (★ ' + dest.rating.toFixed(1) + ')');

    const total = category + type + budget + duration + Math.max(0, (dest.rating - 4) * 10);
    return {
      destination: dest, score: Math.round(total * 10) / 10,
      match: Math.max(1, Math.min(99, Math.round(total))),
      reasons: reasons.slice(0, 4), estimatedCost: estimateCost(dest, prefs)
    };
  }
  function recommend(rawPrefs, limit) {
    const prefs = normalizePrefs(rawPrefs);
    return DATA.destinations.map((d) => scoreDestination(d, prefs))
      .sort((a, b) => b.score - a.score || b.destination.rating - a.destination.rating || b.destination.popularity - a.destination.popularity)
      .slice(0, limit || DATA.destinations.length);
  }

  /* ------------------------------ booking ------------------------------ */
  function bookingPrice(service, people) {
    const n = Math.max(1, Math.round(Number(people) || 1));
    const subtotal = (service ? service.price : 0) * n;
    const fee = Math.round(subtotal * SERVICE_FEE_RATE);
    return { people: n, perPerson: service ? service.price : 0, subtotal, fee, total: subtotal + fee };
  }
  function validateBooking(input, today) {
    const v = input || {};
    const errors = {};
    const isEmail = W ? W.isEmail : (x) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(x).trim());
    const isPhone = W ? W.isPhone : (x) => { const d = String(x).replace(/\D/g, ''); return d.length >= 10 && d.length <= 15; };
    if (!String(v.name || '').trim()) errors.name = 'Please enter your full name.';
    else if (String(v.name).trim().length < 3) errors.name = 'Name looks too short.';
    if (!String(v.email || '').trim()) errors.email = 'Please enter your email.';
    else if (!isEmail(v.email)) errors.email = 'Enter a valid email like you@example.com.';
    if (!String(v.phone || '').trim()) errors.phone = 'Please enter your phone number.';
    else if (!isPhone(v.phone)) errors.phone = 'Enter a valid phone number (10–15 digits).';
    if (!v.serviceId || !serviceById(v.serviceId)) errors.serviceId = 'Please choose a service.';
    if (!v.date) errors.date = 'Please choose a booking date.';
    else if (today && v.date < today) errors.date = 'Booking date cannot be in the past.';
    const people = Number(v.people);
    if (!(people >= 1 && people <= 50)) errors.people = 'People must be between 1 and 50.';
    return errors;
  }
  function makeBookingId(existing) {
    let max = 124;
    (existing || []).forEach((b) => {
      const m = /TRV-(\d+)/.exec(b && b.id ? b.id : '');
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return 'TRV-' + String(max + 1).padStart(5, '0');
  }

  /* ------------------------------ reviews ------------------------------ */
  const seedReviews = () => DATA.reviews.concat(EXTRA_REVIEWS);
  function computeStats(reviews) {
    const list = reviews || [];
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    list.forEach((r) => { const s = Math.max(1, Math.min(5, Math.round(r.rating))); distribution[s]++; sum += r.rating; });
    return {
      total: list.length,
      average: list.length ? Math.round((sum / list.length) * 10) / 10 : 0,
      distribution,
      verified: list.filter((r) => r.verified).length
    };
  }
  const filterReviews = (reviews, starFilter) =>
    (reviews || []).filter((r) => !starFilter || starFilter === 'All' || Math.round(r.rating) === Number(starFilter));
  function validateReview(input) {
    const v = input || {};
    const errors = {};
    if (!String(v.name || '').trim()) errors.name = 'Please enter your name.';
    if (!v.item || (!destById(v.item) && !serviceById(v.item))) errors.item = 'Please choose a destination or service.';
    if (!(Number(v.rating) >= 1 && Number(v.rating) <= 5)) errors.rating = 'Please select a star rating.';
    if (!String(v.text || '').trim()) errors.text = 'Please write your review — it cannot be empty.';
    else if (String(v.text).trim().length < 10) errors.text = 'Please write a little more (at least 10 characters).';
    return errors;
  }

  /* --------------------------- favorites / plan ------------------------ */
  const toggleId = (list, id) => (list.indexOf(id) !== -1 ? list.filter((x) => x !== id) : list.concat(id));
  function planTotals(plan, travelers) {
    const people = Math.max(1, Math.round(Number(travelers) || 1));
    let days = 0, cost = 0, places = 0;
    (plan || []).forEach((entry) => {
      const d = destById(entry.id);
      if (!d) return;
      const n = Math.max(1, Math.min(30, Math.round(Number(entry.days) || d.idealDays)));
      days += n; cost += d.dailyCost * n * people; places++;
    });
    return { places, days, travelers: people, estimatedCost: cost };
  }

  /* -------------------------------- theme ------------------------------ */
  const normalizeTheme = (t) => (t === 'dark' ? 'dark' : 'light');
  const nextTheme = (t) => (normalizeTheme(t) === 'dark' ? 'light' : 'dark');

  const FinalLogic = {
    EXTRA_SERVICES, EXTRA_REVIEWS, RATING_LABELS, DEFAULT_PREFS,
    destById, serviceById, allServices, itemName, photoOf, initials,
    filterDestinations, popularDestinations, featuredServices, filterServices,
    normalizePrefs, scoreDestination, recommend, estimateCost,
    bookingPrice, validateBooking, makeBookingId,
    seedReviews, computeStats, filterReviews, validateReview,
    toggleId, planTotals, normalizeTheme, nextTheme
  };
  if (typeof window !== 'undefined') window.FinalLogic = FinalLogic;

  /* ======================================================================
     UI LAYER — only runs on the real page.
     ====================================================================== */
  if (typeof document === 'undefined' || !document.getElementById('exploreGrid')) return;

  const $ = W.$, $$ = W.$$, store = W.store, toast = W.toast;
  const state = {
    explore: { query: '', category: 'All', budget: 'All', sort: 'popularity' },
    prefs: normalizePrefs(store.get('finalPrefs', DEFAULT_PREFS)),
    serviceCategory: 'All',
    reviewFilter: 'All',
    reviewRating: 0,
    favorites: store.get('finalFavorites', []),
    plan: store.get('finalPlan', []),
    bookings: store.get('finalBookings', []),
    userReviews: store.get('finalUserReviews', []),
    helpful: store.get('finalHelpful', {}),
    gallery: { photos: [], index: 0, alt: '' }
  };
  const allReviews = () => state.userReviews.concat(seedReviews());
  const save = () => {
    store.set('finalFavorites', state.favorites);
    store.set('finalPlan', state.plan);
    store.set('finalBookings', state.bookings);
    store.set('finalUserReviews', state.userReviews);
    store.set('finalHelpful', state.helpful);
    store.set('finalPrefs', state.prefs);
  };

  /* ------------------------------ card templates ----------------------- */
  const isFav = (id) => state.favorites.indexOf(id) !== -1;
  const inPlan = (id) => state.plan.some((p) => p.id === id);

  function destCard(d, extra) {
    const e = extra || {};
    return `<article class="card">
      <div class="card-media">
        <img src="${esc(photoOf(d, 800))}" alt="${esc(d.name)}, ${esc(d.country)}" width="800" height="600" loading="lazy">
        <span class="card-tag">${esc(d.category)}</span>
        ${e.match ? `<span class="match-badge">${e.match}% match</span>` : ''}
        <span class="card-price">${money(d.dailyCost)}/day</span>
        <button class="heart-btn" type="button" data-action="fav" data-id="${d.id}" aria-pressed="${isFav(d.id)}" aria-label="${isFav(d.id) ? 'Remove' : 'Save'} ${esc(d.name)} ${isFav(d.id) ? 'from' : 'to'} favorites">${isFav(d.id) ? '♥' : '♡'}</button>
      </div>
      <div class="card-body">
        <h3>${esc(d.name)}</h3>
        <p class="card-loc">📍 ${esc(d.location)}, ${esc(d.country)}</p>
        <div class="card-meta-row"><span>${stars(d.rating)} <strong>${d.rating.toFixed(1)}</strong></span><span class="meta">🗓️ ${esc(d.duration)}</span></div>
        <p class="card-short">${esc(d.short)}</p>
        <div class="tag-list">${(d.styles || []).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
        ${e.reasons ? `<div class="why"><strong>Why recommended</strong><ul>${e.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
          <p class="meta" style="margin:.4rem 0 0">Estimated total: <strong>${money(e.estimatedCost)}</strong> (${state.prefs.duration} days × ${state.prefs.travelers} travelers)</p></div>` : ''}
        <div class="card-actions">
          <button class="btn btn-teal" type="button" data-action="dest-details" data-id="${d.id}">View Details</button>
          <button class="btn btn-ghost" type="button" data-action="plan" data-id="${d.id}">${inPlan(d.id) ? '✓ In My Trip' : '+ Plan this trip'}</button>
        </div>
      </div>
    </article>`;
  }

  function serviceCard(s) {
    const dest = destById(s.destinationId);
    return `<article class="card">
      <div class="card-media">
        <img src="${esc(photoOf(s, 800))}" alt="${esc(s.name)} in ${esc(dest ? dest.name : s.location)}" width="800" height="600" loading="lazy">
        <span class="card-tag">${esc(s.category)}</span>
        <span class="card-price">${money(s.price)}/person</span>
      </div>
      <div class="card-body">
        <h3>${esc(s.name)}</h3>
        <p class="card-loc">📍 ${esc(s.location)}</p>
        <div class="card-meta-row"><span>${stars(s.rating)} <strong>${s.rating.toFixed(1)}</strong></span><span class="meta">${esc(dest ? dest.name : '')}</span></div>
        <p class="card-short">${esc(s.description)}</p>
        <div class="card-actions">
          <button class="btn btn-ghost" type="button" data-action="service-details" data-id="${s.id}">View Details</button>
          <button class="btn btn-primary" type="button" data-action="book" data-id="${s.id}">Book Now</button>
        </div>
      </div>
    </article>`;
  }

  /* ------------------------------ renderers ---------------------------- */
  function renderStats() {
    const stats = computeStats(allReviews());
    $('#statDestinations').textContent = DATA.destinations.length;
    $('#statServices').textContent = allServices().length;
    $('#statReviews').textContent = stats.total;
    $('#statRating').textContent = stats.average.toFixed(1) + '★';
  }
  const renderPopular = () => { $('#popularGrid').innerHTML = popularDestinations(4).map((d) => destCard(d)).join(''); };
  const renderFeatured = () => { $('#featuredGrid').innerHTML = featuredServices(4).map(serviceCard).join(''); };

  function chipRow(el, values, current, attr) {
    el.innerHTML = values.map((v) => {
      const value = typeof v === 'string' ? v : v.value;
      const label = typeof v === 'string' ? v : v.label;
      const pressed = value === current;
      return `<button type="button" class="chip" ${attr}="${esc(value)}" aria-pressed="${pressed}">${esc(label)}</button>`;
    }).join('');
  }

  function renderExplore() {
    chipRow($('#categoryChips'), ['All'].concat(DATA.categories), state.explore.category, 'data-explore-cat');
    const list = filterDestinations(state.explore);
    $('#exploreGrid').innerHTML = list.map((d) => destCard(d)).join('');
    $('#exploreEmpty').hidden = list.length > 0;
    $('#exploreCount').textContent = 'Showing ' + list.length + ' of ' + DATA.destinations.length + ' destinations' +
      (state.explore.category !== 'All' ? ' in ' + state.explore.category : '') +
      (state.explore.query ? ' matching “' + state.explore.query + '”' : '');
  }

  function renderSmart() {
    const p = state.prefs;
    chipRow($('#budgetChips'), ['Low', 'Medium', 'High'], p.budget, 'data-pref-budget');
    chipRow($('#typeChips'), DATA.travelTypes, p.travelType, 'data-pref-type');
    chipRow($('#envChips'), ['Any'].concat(DATA.categories), p.category, 'data-pref-env');
    $('#durationRange').value = p.duration;
    $('#durationOut').textContent = p.duration + ' days';
    $('#travelersInput').value = p.travelers;
    const recs = recommend(p, 6);
    $('#smartGrid').innerHTML = recs.map((r) => destCard(r.destination, r)).join('');
    $('#smartCount').textContent = 'Top matches for ' + p.travelType + ' · ' + p.category + ' · ' + p.budget +
      ' budget · ' + p.duration + ' days · ' + p.travelers + ' traveler' + (p.travelers > 1 ? 's' : '') +
      ' — best match: ' + recs[0].destination.name + ' (' + recs[0].match + '%)';
  }

  function renderServices() {
    chipRow($('#serviceChips'), ['All'].concat(DATA.serviceCategories), state.serviceCategory, 'data-service-cat');
    const list = filterServices(state.serviceCategory);
    $('#serviceGrid').innerHTML = list.map(serviceCard).join('');
    $('#serviceCount').textContent = 'Showing ' + list.length + ' of ' + allServices().length + ' services' +
      (state.serviceCategory !== 'All' ? ' · ' + state.serviceCategory : '');
  }

  function bookingInput() {
    return {
      name: $('#bkName').value, email: $('#bkEmail').value, phone: $('#bkPhone').value,
      serviceId: $('#bkService').value, date: $('#bkDate').value,
      people: $('#bkPeople').value, request: $('#bkRequest').value
    };
  }
  function renderBookingSummary() {
    const v = bookingInput();
    const service = serviceById(v.serviceId);
    const price = bookingPrice(service, v.people);
    const errors = validateBooking(v, W.todayISO());
    const status = Object.keys(errors).length ? 'Awaiting details' : 'Ready to submit';
    $('#bookingSummary').innerHTML = `
      <div><dt>Customer</dt><dd>${esc(v.name.trim() || '—')}</dd></div>
      <div><dt>Service</dt><dd>${esc(service ? service.name : '—')}</dd></div>
      <div><dt>Date</dt><dd>${v.date ? esc(W.formatDate(v.date)) : '—'}</dd></div>
      <div><dt>People</dt><dd>${price.people}</dd></div>
      <div><dt>Price / person</dt><dd>${money(price.perPerson)}</dd></div>
      <div><dt>Subtotal</dt><dd>${money(price.subtotal)}</dd></div>
      <div><dt>Service fee (5%)</dt><dd>${money(price.fee)}</dd></div>
      <div class="total"><dt>Total amount</dt><dd>${money(price.total)}</dd></div>
      <div><dt>Booking status</dt><dd>${status}</dd></div>`;
  }
  function renderMyBookings() {
    const badge = $('#bookingBadge');
    const active = state.bookings.filter((b) => b.status !== 'Cancelled').length;
    badge.hidden = !state.bookings.length;
    badge.textContent = active;
    $('#myBookings').innerHTML = state.bookings.length ? state.bookings.map((b) => {
      const s = serviceById(b.serviceId);
      return `<div class="mini-row">
        <img src="${esc(photoOf(s, 400))}" alt="" width="400" height="300" loading="lazy">
        <div class="grow"><strong>${esc(s ? s.name : b.serviceId)}</strong>
          <span class="meta">${esc(b.id)} · ${esc(W.formatDate(b.date))} · ${b.people} people · ${money(b.total)} · ${esc(b.name)}</span></div>
        <span class="status-pill${b.status === 'Cancelled' ? ' cancelled' : ''}">${esc(b.status)}</span>
        ${b.status !== 'Cancelled' ? `<button class="btn btn-ghost btn-sm" type="button" data-action="cancel-booking" data-id="${esc(b.id)}">Cancel</button>` : ''}
      </div>`;
    }).join('') : '<p class="meta">No bookings yet — pick a service above and submit a booking request.</p>';
  }

  const AVATAR_COLORS = ['#0f766e', '#e4572e', '#7c3aed', '#b45309', '#0369a1', '#be185d', '#15803d'];
  const avatarColor = (name) => AVATAR_COLORS[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];

  function renderReviews() {
    const reviews = allReviews();
    const stats = computeStats(reviews);
    $('#ratingSummary').innerHTML = `
      <div><div class="big-rating">${stats.average.toFixed(1)}<span style="font-size:1.4rem;color:var(--muted)"> / 5</span></div>
      <div>${stars(stats.average)}</div>
      <p class="meta" style="margin:.3rem 0 0">${stats.total} reviews · ${stats.verified} verified trips</p></div>
      <div class="dist" role="group" aria-label="Rating distribution — select a row to filter">
        ${[5, 4, 3, 2, 1].map((s) => `<button type="button" class="dist-row" data-review-star="${s}" aria-pressed="${String(state.reviewFilter) === String(s)}" aria-label="Filter ${s}-star reviews, ${stats.distribution[s]} reviews">
          <span>${s}★</span><span class="dist-bar"><span class="dist-fill" style="display:block;width:${stats.total ? Math.round(stats.distribution[s] / stats.total * 100) : 0}%"></span></span><span>${stats.distribution[s]}</span></button>`).join('')}
      </div>`;
    chipRow($('#reviewChips'),
      [{ value: 'All', label: 'All Reviews' }].concat([5, 4, 3, 2, 1].map((s) => ({ value: String(s), label: s + ' Stars' }))),
      String(state.reviewFilter), 'data-review-star');
    const list = filterReviews(reviews, state.reviewFilter)
      .slice().sort((a, b) => (b.helpful + (state.helpful[b.id] ? 1 : 0)) - (a.helpful + (state.helpful[a.id] ? 1 : 0)));
    $('#reviewCount').textContent = 'Showing ' + list.length + ' review' + (list.length === 1 ? '' : 's') +
      (state.reviewFilter !== 'All' ? ' with ' + state.reviewFilter + ' stars' : '') + ' · most helpful first';
    $('#reviewEmpty').hidden = list.length > 0;
    $('#reviewList').innerHTML = list.map((r) => {
      const voted = Boolean(state.helpful[r.id]);
      const mine = state.userReviews.some((u) => u.id === r.id);
      return `<article class="review-card">
        <div class="review-head">
          <span class="avatar" style="background:${avatarColor(r.name)}" aria-hidden="true">${esc(initials(r.name))}</span>
          <div class="who"><strong>${esc(r.name)} ${mine ? '<span class="status-pill">Your review</span>' : ''}</strong>
            <span class="meta">${r.verified ? '<span class="verified">✓ Verified trip</span> · ' : ''}${esc(W.formatDate(r.date))}</span></div>
          <span>${stars(r.rating)} <strong>${r.rating}.0</strong></span>
        </div>
        <p style="margin:.7rem 0 .2rem"><span class="review-item">${esc(itemName(r.item))}</span>${r.title ? ' — <strong>' + esc(r.title) + '</strong>' : ''}</p>
        <p style="margin:0 0 .8rem">${esc(r.text)}</p>
        <div class="btn-row" style="margin-top:0">
          <button class="helpful-btn" type="button" data-action="helpful" data-id="${esc(r.id)}" aria-pressed="${voted}">${voted ? '✓ Helpful' : '👍 Helpful'} — ${r.helpful + (voted ? 1 : 0)}</button>
          ${mine ? `<button class="btn btn-ghost btn-sm" type="button" data-action="delete-review" data-id="${esc(r.id)}">Delete my review</button>` : ''}
        </div>
      </article>`;
    }).join('');
  }

  function renderStarPicker() {
    $('#starPicker').innerHTML = [1, 2, 3, 4, 5].map((s) =>
      `<button type="button" class="star-btn${s <= state.reviewRating ? ' on' : ''}" data-star="${s}" role="radio" aria-checked="${state.reviewRating === s}" aria-label="${s} star${s > 1 ? 's' : ''} — ${RATING_LABELS[s]}">${s <= state.reviewRating ? '★' : '☆'}</button>`).join('');
    $('#ratingWord').textContent = state.reviewRating
      ? state.reviewRating + ' — ' + RATING_LABELS[state.reviewRating]
      : 'Tap a star: 1 Poor → 5 Excellent';
  }

  function renderTrip() {
    const favs = state.favorites.map(destById).filter(Boolean);
    $('#favoritesList').innerHTML = favs.length ? favs.map((d) => `
      <div class="mini-row">
        <img src="${esc(photoOf(d, 400))}" alt="" width="400" height="300" loading="lazy">
        <div class="grow"><strong>${esc(d.name)}</strong><span class="meta">${esc(d.location)}, ${esc(d.country)} · ${money(d.dailyCost)}/day · ★ ${d.rating.toFixed(1)}</span></div>
        <button class="btn btn-ghost btn-sm" type="button" data-action="plan" data-id="${d.id}">${inPlan(d.id) ? '✓ Planned' : '+ Plan'}</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="fav" data-id="${d.id}" aria-label="Remove ${esc(d.name)} from favorites">♥ Remove</button>
      </div>`).join('')
      : '<p class="meta">No favorites yet — tap the ♡ heart on any destination card.</p>';

    $('#planList').innerHTML = state.plan.length ? state.plan.map((entry) => {
      const d = destById(entry.id); if (!d) return '';
      return `<div class="mini-row">
        <img src="${esc(photoOf(d, 400))}" alt="" width="400" height="300" loading="lazy">
        <div class="grow"><strong>${esc(d.name)}</strong><span class="meta">${money(d.dailyCost)}/day · best ${esc(d.bestTime)}</span></div>
        <label class="meta">Days <input class="days-input" type="number" min="1" max="30" value="${entry.days}" data-plan-days="${d.id}" aria-label="Days in ${esc(d.name)}"></label>
        <strong>${money(d.dailyCost * entry.days * state.prefs.travelers)}</strong>
        <button class="btn btn-ghost btn-sm" type="button" data-action="remove-plan" data-id="${d.id}" aria-label="Remove ${esc(d.name)} from plan">✕</button>
      </div>`;
    }).join('')
      : '<p class="meta">Your plan is empty — use “+ Plan this trip” on any destination.</p>';

    const totals = planTotals(state.plan, state.prefs.travelers);
    $('#planTotals').innerHTML = `
      <div><dt>Places</dt><dd>${totals.places}</dd></div>
      <div><dt>Total days</dt><dd>${totals.days}</dd></div>
      <div><dt>Travelers</dt><dd>${totals.travelers} <span class="meta">(from Smart Picks)</span></dd></div>
      <div class="total"><dt>Estimated budget</dt><dd>${money(totals.estimatedCost)}</dd></div>`;
    const badge = $('#tripBadge');
    badge.hidden = !(state.favorites.length + state.plan.length);
    badge.textContent = state.favorites.length + state.plan.length;
  }

  function renderAll() {
    renderStats(); renderPopular(); renderFeatured(); renderExplore();
    renderSmart(); renderServices(); renderBookingSummary(); renderMyBookings();
    renderReviews(); renderStarPicker(); renderTrip();
  }

  /* ------------------------------ dialogs ------------------------------ */
  function openDestDialog(id) {
    const d = destById(id); if (!d) return;
    state.gallery = { photos: d.photos || [], index: 0, alt: d.name + ', ' + d.country };
    const est = d.dailyCost * d.idealDays * state.prefs.travelers;
    $('#destDialogBody').innerHTML = `
      <div class="dialog-hero">
        <img id="galleryImg" src="${esc(photoOf(d, 1200))}" alt="${esc(d.name)}, ${esc(d.country)}" width="1200" height="600">
        <span class="card-tag">${esc(d.category)}</span>
        <div class="gallery-nav">
          <button type="button" data-action="gallery-prev" aria-label="Previous photo">‹</button>
          <button type="button" data-action="gallery-next" aria-label="Next photo">›</button>
        </div>
      </div>
      <div class="dialog-body">
        <h2 id="destDialogTitle" style="font-size:2.4rem">${esc(d.name)}</h2>
        <p class="card-loc">📍 ${esc(d.location)}, ${esc(d.country)} · ${stars(d.rating)} <strong>${d.rating.toFixed(1)}</strong></p>
        <p>${esc(d.description)}</p>
        <div class="fact-grid">
          <div class="fact"><span>Estimated budget</span><strong>${money(d.dailyCost)}/day</strong></div>
          <div class="fact"><span>Ideal duration</span><strong>${esc(d.duration)}</strong></div>
          <div class="fact"><span>Best season</span><strong>${esc(d.bestTime)}</strong></div>
          <div class="fact"><span>Trip estimate</span><strong>${money(est)}</strong></div>
        </div>
        <div class="two-col">
          <div><h3>Highlights</h3><ul>${(d.highlights || []).map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>
          <div><h3>Activities</h3><ul>${(d.activities || []).map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" type="button" data-action="plan" data-id="${d.id}">${inPlan(d.id) ? '✓ In My Trip' : '+ Plan this trip'}</button>
          <button class="btn btn-ghost" type="button" data-action="fav" data-id="${d.id}" aria-pressed="${isFav(d.id)}">${isFav(d.id) ? '♥ Favorited' : '♡ Save favorite'}</button>
          <a class="btn btn-ghost" href="#services" data-close-link>Book services</a>
          <a class="btn btn-ghost" href="#reviews" data-close-link>Read reviews</a>
        </div>
      </div>`;
    const dialog = $('#destDialog');
    if (!dialog.open) dialog.showModal();
  }

  function openServiceDialog(id) {
    const s = serviceById(id); if (!s) return;
    const dest = destById(s.destinationId);
    state.gallery = { photos: dest ? dest.photos : [], index: 0, alt: s.name };
    $('#serviceDialogBody').innerHTML = `
      <div class="dialog-hero">
        <img id="galleryImg" src="${esc(photoOf(s, 1200))}" alt="${esc(s.name)}" width="1200" height="600">
        <span class="card-tag">${esc(s.category)}</span>
        <div class="gallery-nav">
          <button type="button" data-action="gallery-prev" aria-label="Previous photo">‹</button>
          <button type="button" data-action="gallery-next" aria-label="Next photo">›</button>
        </div>
      </div>
      <div class="dialog-body">
        <h2 id="serviceDialogTitle" style="font-size:2.4rem">${esc(s.name)}</h2>
        <p class="card-loc">📍 ${esc(s.location)} · ${stars(s.rating)} <strong>${s.rating.toFixed(1)}</strong></p>
        <p>${esc(s.description)}</p>
        <div class="fact-grid">
          <div class="fact"><span>Price</span><strong>${money(s.price)}/person</strong></div>
          <div class="fact"><span>Category</span><strong>${esc(s.category)}</strong></div>
          <div class="fact"><span>Destination</span><strong>${esc(dest ? dest.name : '—')}</strong></div>
        </div>
        <div class="two-col">
          <div><h3>Facilities &amp; features</h3><ul>${(s.facilities || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>
          <div><h3>Terms &amp; important info</h3><p>${esc(s.terms || 'Free cancellation up to 48 hours before the booking date.')}</p></div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" type="button" data-action="book" data-id="${s.id}">Book Now — ${money(s.price)}/person</button>
        </div>
      </div>`;
    const dialog = $('#serviceDialog');
    if (!dialog.open) dialog.showModal();
  }

  function stepGallery(delta) {
    const g = state.gallery;
    if (!g.photos.length) return;
    g.index = (g.index + delta + g.photos.length) % g.photos.length;
    const img = document.querySelector('dialog[open] .dialog-hero img');
    if (img) img.src = g.photos[g.index].replace(/\/\d+px-/, '/1280px-');
  }

  /* ------------------------------ theme -------------------------------- */
  function applyTheme(theme) {
    const t = normalizeTheme(theme);
    document.documentElement.dataset.theme = t;
    store.set('finalTheme', t);
    const toggle = $('#themeToggle');
    toggle.setAttribute('aria-pressed', String(t === 'dark'));
    toggle.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    $('#themeIcon').textContent = t === 'dark' ? '☀️' : '🌙';
    $('#themeLabel').textContent = t === 'dark' ? 'Light' : 'Dark';
  }

  /* ------------------------------ init --------------------------------- */
  function init() {
    W.initNav();
    applyTheme(document.documentElement.dataset.theme || store.get('finalTheme', 'light'));
    $('#themeToggle').addEventListener('click', () => {
      const t = nextTheme(document.documentElement.dataset.theme);
      applyTheme(t);
      toast(t === 'dark' ? 'Dark mode on 🌙' : 'Light mode on ☀️');
    });

    /* Booking + review selects */
    const byCategory = {};
    allServices().forEach((s) => { (byCategory[s.category] = byCategory[s.category] || []).push(s); });
    $('#bkService').innerHTML = Object.keys(byCategory).map((cat) =>
      `<optgroup label="${esc(cat)}">${byCategory[cat].map((s) => `<option value="${s.id}">${esc(s.name)} — ${money(s.price)}/person</option>`).join('')}</optgroup>`).join('');
    $('#bkDate').min = W.todayISO();
    $('#bkDate').value = W.addDays(W.todayISO(), 14);
    $('#rvItem').innerHTML =
      `<optgroup label="Destinations">${DATA.destinations.map((d) => `<option value="${d.id}">${esc(d.name)}, ${esc(d.country)}</option>`).join('')}</optgroup>` +
      `<optgroup label="Services">${allServices().map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</optgroup>`;

    W.bindDialog($('#destDialog'));
    W.bindDialog($('#serviceDialog'));

    /* Explore toolbar */
    $('#exploreSearch').addEventListener('input', (e) => { state.explore.query = e.target.value; renderExplore(); });
    $('#budgetFilter').addEventListener('change', (e) => { state.explore.budget = e.target.value; renderExplore(); });
    $('#sortSelect').addEventListener('change', (e) => { state.explore.sort = e.target.value; renderExplore(); });
    $('#clearExplore').addEventListener('click', () => {
      state.explore = { query: '', category: 'All', budget: 'All', sort: 'popularity' };
      $('#exploreSearch').value = ''; $('#heroSearch').value = '';
      $('#budgetFilter').value = 'All'; $('#sortSelect').value = 'popularity';
      renderExplore();
    });

    /* Hero search + quick tags */
    const goExplore = (query) => {
      state.explore.query = query;
      $('#exploreSearch').value = query;
      renderExplore();
      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
    };
    $('#heroSearchForm').addEventListener('submit', (e) => { e.preventDefault(); goExplore($('#heroSearch').value.trim()); });
    $$('[data-quick]').forEach((b) => b.addEventListener('click', () => goExplore(b.dataset.quick)));

    /* Preferences */
    $('#durationRange').addEventListener('input', (e) => {
      state.prefs.duration = Number(e.target.value); save(); renderSmart(); renderTrip();
    });
    const setTravelers = (n) => {
      const value = Math.max(1, Math.min(10, Math.round(Number(n) || 1)));
      state.prefs.travelers = value;
      W.fieldError($('#travelersInput'), Number(n) >= 1 && Number(n) <= 10 ? '' : 'Travelers must be between 1 and 10.');
      save(); renderSmart(); renderTrip();
    };
    $('#travelersInput').addEventListener('change', (e) => setTravelers(e.target.value));
    $('#travelersMinus').addEventListener('click', () => setTravelers(state.prefs.travelers - 1));
    $('#travelersPlus').addEventListener('click', () => setTravelers(state.prefs.travelers + 1));
    $('#resetPrefs').addEventListener('click', () => {
      state.prefs = normalizePrefs(DEFAULT_PREFS); save(); renderSmart(); renderTrip();
      toast('Preferences reset to Adventure · Mountains · Medium');
    });

    /* Booking form */
    ['bkName', 'bkEmail', 'bkPhone', 'bkService', 'bkDate', 'bkPeople'].forEach((id) => {
      $('#' + id).addEventListener('input', renderBookingSummary);
      $('#' + id).addEventListener('change', renderBookingSummary);
    });
    $('#bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = bookingInput();
      const errors = validateBooking(v, W.todayISO());
      const fields = { name: 'bkName', email: 'bkEmail', phone: 'bkPhone', serviceId: 'bkService', date: 'bkDate', people: 'bkPeople' };
      let firstBad = null;
      Object.keys(fields).forEach((key) => {
        const input = $('#' + fields[key]);
        if (!W.fieldError(input, errors[key] || '') && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); toast('Please fix the highlighted booking fields.', 'error'); return; }
      const service = serviceById(v.serviceId);
      const price = bookingPrice(service, v.people);
      const booking = {
        id: makeBookingId(state.bookings), name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(),
        serviceId: v.serviceId, date: v.date, people: price.people, request: v.request.trim(),
        total: price.total, status: 'Request submitted'
      };
      state.bookings.unshift(booking);
      save(); renderMyBookings(); renderBookingSummary();
      $('#bookingConfirmation').innerHTML = `<div class="confirmation" role="status">
        <h4>✓ Booking Request Submitted Successfully</h4>
        <p style="margin:.2rem 0">Booking ID: <span class="booking-id">${esc(booking.id)}</span></p>
        <p class="meta" style="margin:0">${esc(service.name)} · ${esc(W.formatDate(booking.date))} · ${booking.people} people · Total ${money(booking.total)}.<br>
        Confirmation would be sent to ${esc(booking.email)}. No real payment was taken.</p>
      </div>`;
      toast('Booking ' + booking.id + ' submitted successfully ✓', 'success');
    });

    /* Review form */
    $('#starPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-star]');
      if (!btn) return;
      state.reviewRating = Number(btn.dataset.star);
      renderStarPicker();
    });
    $('#starPicker').addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      state.reviewRating = Math.max(1, Math.min(5, (state.reviewRating || 0) + (e.key === 'ArrowRight' ? 1 : -1)));
      renderStarPicker();
      const btn = $('#starPicker [data-star="' + state.reviewRating + '"]');
      if (btn) btn.focus();
    });
    $('#reviewForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = { name: $('#rvName').value, item: $('#rvItem').value, rating: state.reviewRating, title: $('#rvTitle').value, text: $('#rvText').value };
      const errors = validateReview(v);
      W.fieldError($('#rvName'), errors.name || '');
      W.fieldError($('#rvItem'), errors.item || '');
      W.fieldError($('#rvText'), errors.text || '');
      $('#rvRating-error').textContent = errors.rating || '';
      if (Object.keys(errors).length) { toast('Please complete your review before submitting.', 'error'); return; }
      state.userReviews.unshift({
        id: W.uid('my-review'), item: v.item, name: v.name.trim(), rating: v.rating,
        title: v.title.trim(), text: v.text.trim(), date: W.todayISO(), verified: false, helpful: 0
      });
      state.reviewFilter = 'All';
      save(); renderReviews(); renderStats();
      e.target.reset(); state.reviewRating = 0; renderStarPicker();
      toast('Thank you! Your review is live ⭐', 'success');
    });

    $('#clearPlan').addEventListener('click', () => {
      if (!state.plan.length) return;
      state.plan = []; save(); renderTrip(); renderPopular(); renderExplore(); renderSmart();
      toast('Trip plan cleared');
    });

    /* Global click delegation: cards, chips, dialogs, lists */
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-explore-cat],[data-service-cat],[data-review-star],[data-pref-budget],[data-pref-type],[data-pref-env]');
      if (chip) {
        if (chip.dataset.exploreCat) { state.explore.category = chip.dataset.exploreCat; renderExplore(); }
        if (chip.dataset.serviceCat) { state.serviceCategory = chip.dataset.serviceCat; renderServices(); }
        if (chip.dataset.reviewStar) { state.reviewFilter = chip.dataset.reviewStar; renderReviews(); }
        if (chip.dataset.prefBudget) { state.prefs.budget = chip.dataset.prefBudget; save(); renderSmart(); }
        if (chip.dataset.prefType) { state.prefs.travelType = chip.dataset.prefType; save(); renderSmart(); }
        if (chip.dataset.prefEnv) { state.prefs.category = chip.dataset.prefEnv; save(); renderSmart(); }
        return;
      }
      const link = e.target.closest('[data-close-link]');
      if (link) { const d = link.closest('dialog'); if (d) d.close(); return; }
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'fav') {
        state.favorites = toggleId(state.favorites, id); save();
        toast(isFav(id) ? '♥ Saved to favorites' : 'Removed from favorites');
        renderPopular(); renderExplore(); renderSmart(); renderTrip();
        if ($('#destDialog').open) openDestDialog(id);
      } else if (action === 'plan') {
        if (inPlan(id)) { document.getElementById('my-trip').scrollIntoView({ behavior: 'smooth' }); const d = $('#destDialog'); if (d.open) d.close(); return; }
        const dest = destById(id);
        state.plan.push({ id, days: dest ? dest.idealDays : 3 }); save();
        toast('🗓️ ' + (dest ? dest.name : 'Destination') + ' added to My Trip');
        renderPopular(); renderExplore(); renderSmart(); renderTrip();
        if ($('#destDialog').open) openDestDialog(id);
      } else if (action === 'remove-plan') {
        state.plan = state.plan.filter((p) => p.id !== id); save();
        renderPopular(); renderExplore(); renderSmart(); renderTrip();
        toast('Removed from trip plan');
      } else if (action === 'dest-details') openDestDialog(id);
      else if (action === 'service-details') openServiceDialog(id);
      else if (action === 'gallery-prev') stepGallery(-1);
      else if (action === 'gallery-next') stepGallery(1);
      else if (action === 'book') {
        const d = $('#serviceDialog'); if (d.open) d.close();
        $('#bkService').value = id;
        renderBookingSummary();
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => $('#bkName').focus({ preventScroll: true }), 450);
        const s = serviceById(id);
        toast('Booking: ' + (s ? s.name : 'service') + ' — complete the form to confirm');
      } else if (action === 'cancel-booking') {
        const booking = state.bookings.find((b) => b.id === id);
        if (booking) { booking.status = 'Cancelled'; save(); renderMyBookings(); toast('Booking ' + id + ' cancelled'); }
      } else if (action === 'helpful') {
        if (state.helpful[id]) delete state.helpful[id]; else state.helpful[id] = true;
        save(); renderReviews();
      } else if (action === 'delete-review') {
        state.userReviews = state.userReviews.filter((r) => r.id !== id);
        save(); renderReviews(); renderStats();
        toast('Your review was deleted');
      }
    });

    document.addEventListener('change', (e) => {
      const days = e.target.closest('[data-plan-days]');
      if (!days) return;
      const entry = state.plan.find((p) => p.id === days.dataset.planDays);
      if (entry) {
        entry.days = Math.max(1, Math.min(30, Math.round(Number(days.value) || 1)));
        save(); renderTrip();
      }
    });

    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
