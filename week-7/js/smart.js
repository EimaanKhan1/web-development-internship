/* Wayfarer Week 7 — Smart recommendations & travel assistant.
   Rule-based scoring (no ML): category + travel type + budget + duration + rating.
   Exposes window.SmartLogic for testing; UI init only runs in a real page. */
(function () {
  'use strict';

  const DATA = (typeof window !== 'undefined' && window.DATA) || { destinations: [], services: [], categories: [], travelTypes: [], budgets: [] };
  const W = (typeof window !== 'undefined' && window.W) || null;
  const esc = W ? W.esc : (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = W ? W.money : (n) => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
  const stars = W ? W.stars : (r) => '★'.repeat(Math.round(r || 0));

  const DEFAULT_PREFS = { budget: 'Medium', travelType: 'Adventure', category: 'Mountains', duration: 5, travelers: 2 };
  const BUDGET_BANDS = {
    Low: { label: 'Low · under $90/day', hint: 'Backpacker-friendly: guesthouses, local food, free sights.' },
    Medium: { label: 'Medium · $90–$175/day', hint: 'Comfortable hotels and guided days without luxury prices.' },
    High: { label: 'High · $240+/day', hint: 'Luxury stays, private tours and once-in-a-lifetime extras.' }
  };
  const TYPE_ICONS = { Adventure: '🧗', Relaxation: '🌿', Family: '👨‍👩‍👧', Cultural: '🏛️', Luxury: '✨', Budget: '💰' };
  const CATEGORY_ICONS = { Any: '🌍', Beaches: '🏖️', Mountains: '🏔️', Historical: '🏺', Adventure: '🎈', Cultural: '🎎', 'Nature & Wildlife': '🦁' };

  /* Extra environment tags so e.g. Swat (a mountain valley filed under
     Nature & Wildlife) still matches a Mountains preference. */
  const ENV_TAGS = {
    hunza: ['Mountains', 'Nature & Wildlife'],
    skardu: ['Mountains', 'Nature & Wildlife'],
    swat: ['Mountains', 'Nature & Wildlife'],
    maldives: ['Beaches'],
    santorini: ['Beaches', 'Historical'],
    bali: ['Cultural', 'Nature & Wildlife'],
    cappadocia: ['Adventure', 'Historical'],
    petra: ['Historical', 'Adventure'],
    kyoto: ['Historical', 'Cultural'],
    serengeti: ['Nature & Wildlife', 'Adventure']
  };
  const RELATED_CATEGORIES = {
    Mountains: ['Nature & Wildlife', 'Adventure'],
    Beaches: ['Nature & Wildlife'],
    Historical: ['Cultural'],
    Cultural: ['Historical', 'Nature & Wildlife'],
    Adventure: ['Mountains', 'Nature & Wildlife'],
    'Nature & Wildlife': ['Mountains', 'Beaches']
  };
  /* Partial travel-type affinity from a place's activities, when the style
     is not listed directly (e.g. Swat rafting for adventure seekers). */
  const TYPE_AFFINITY = {
    hunza: { Relaxation: 10, Family: 8 },
    skardu: { Family: 8 },
    swat: { Adventure: 12 },
    maldives: { Family: 10, Cultural: 5 },
    santorini: { Family: 8, Adventure: 8 },
    bali: { Relaxation: 15, Adventure: 8 },
    cappadocia: { Family: 8, Relaxation: 8 },
    petra: { Family: 6 },
    kyoto: { Relaxation: 12 },
    serengeti: { Relaxation: 8, Cultural: 8 }
  };

  function normalizePrefs(prefs) {
    const p = Object.assign({}, DEFAULT_PREFS, prefs || {});
    if (!BUDGET_BANDS[p.budget]) p.budget = DEFAULT_PREFS.budget;
    if (DATA.travelTypes.length && DATA.travelTypes.indexOf(p.travelType) === -1) p.travelType = DEFAULT_PREFS.travelType;
    if (p.category !== 'Any' && DATA.categories.length && DATA.categories.indexOf(p.category) === -1) p.category = DEFAULT_PREFS.category;
    p.duration = Math.max(2, Math.min(10, Math.round(Number(p.duration) || DEFAULT_PREFS.duration)));
    p.travelers = Math.max(1, Math.min(10, Math.round(Number(p.travelers) || DEFAULT_PREFS.travelers)));
    return p;
  }

  function validatePreferences(prefs) {
    const errors = {};
    const p = prefs || {};
    if (!BUDGET_BANDS[p.budget]) errors.budget = 'Choose a budget.';
    if (DATA.travelTypes.indexOf(p.travelType) === -1) errors.travelType = 'Choose a travel type.';
    if (p.category !== 'Any' && DATA.categories.indexOf(p.category) === -1) errors.category = 'Choose an environment.';
    if (!(Number(p.duration) >= 2 && Number(p.duration) <= 10)) errors.duration = 'Duration must be 2–10 days.';
    if (!(Number(p.travelers) >= 1 && Number(p.travelers) <= 10)) errors.travelers = 'Travelers must be between 1 and 10.';
    return errors;
  }

  const estimateCost = (dest, prefs) => dest.dailyCost * prefs.duration * prefs.travelers;

  function categoryScore(dest, prefs, reasons) {
    if (prefs.category === 'Any') { reasons.push('Open to any environment — ranked on your other preferences'); return 18; }
    if (dest.category === prefs.category) { reasons.push('Matches your ' + prefs.category.toLowerCase() + ' preference'); return 30; }
    if ((ENV_TAGS[dest.id] || []).indexOf(prefs.category) !== -1) {
      reasons.push(dest.name + ' is a ' + prefs.category.toLowerCase() + ' escape at heart');
      return 28;
    }
    if ((RELATED_CATEGORIES[prefs.category] || []).indexOf(dest.category) !== -1) {
      reasons.push('Close to your ' + prefs.category.toLowerCase() + ' preference (' + dest.category + ')');
      return 14;
    }
    return 4;
  }

  function typeScore(dest, prefs, reasons) {
    const type = prefs.travelType;
    if ((dest.styles || []).indexOf(type) !== -1) {
      reasons.push('Made for ' + type.toLowerCase() + ' trips');
      return 25;
    }
    const affinity = (TYPE_AFFINITY[dest.id] || {})[type];
    if (affinity) {
      reasons.push('Good ' + type.toLowerCase() + ' options too — try ' + String((dest.activities || [])[0] || 'local experiences').toLowerCase());
      return affinity;
    }
    if (type === 'Budget') {
      if (dest.dailyCost <= 90) { reasons.push('Very wallet-friendly at ' + money(dest.dailyCost) + '/day'); return 25; }
      if (dest.dailyCost <= 140) return 16;
      if (dest.dailyCost <= 200) return 8;
      return 3;
    }
    if (type === 'Luxury') {
      if (dest.dailyCost >= 240) { reasons.push('Premium stays and experiences at ' + money(dest.dailyCost) + '/day'); return 25; }
      if (dest.dailyCost >= 180) return 16;
      return 6;
    }
    return 5;
  }

  function budgetScore(dest, prefs, reasons) {
    const cost = dest.dailyCost;
    let score;
    if (prefs.budget === 'Low') score = cost <= 90 ? 20 : cost <= 140 ? 11 : cost <= 200 ? 5 : 1;
    else if (prefs.budget === 'Medium') score = cost >= 90 && cost <= 175 ? 20 : cost < 90 ? 16 : cost <= 260 ? 9 : 3;
    else score = cost >= 240 ? 20 : cost >= 150 ? 14 : cost >= 90 ? 10 : 7;
    if (score >= 16) {
      reasons.push(cost < 90 && prefs.budget !== 'Low'
        ? 'Under your ' + prefs.budget.toLowerCase() + ' budget at ' + money(cost) + '/day'
        : 'Fits your ' + prefs.budget.toLowerCase() + ' budget (' + money(cost) + '/day)');
    } else if (score <= 5) {
      reasons.push('Above your ' + prefs.budget.toLowerCase() + ' budget at ' + money(cost) + '/day');
    }
    return score;
  }

  function durationScore(dest, prefs, reasons) {
    const diff = Math.abs(dest.idealDays - prefs.duration);
    const score = diff === 0 ? 15 : diff === 1 ? 12 : diff === 2 ? 9 : diff === 3 ? 6 : 3;
    if (diff <= 1) reasons.push('Ideal for ' + dest.idealDays + ' days — close to your ' + prefs.duration + '-day plan');
    return score;
  }

  function scoreDestination(dest, rawPrefs) {
    const prefs = normalizePrefs(rawPrefs);
    const reasons = [];
    const parts = {
      category: categoryScore(dest, prefs, reasons),
      travelType: typeScore(dest, prefs, reasons),
      budget: budgetScore(dest, prefs, reasons),
      duration: durationScore(dest, prefs, reasons),
      rating: Math.max(0, (dest.rating - 4) * 10)
    };
    if (dest.rating >= 4.8) reasons.push('Top-rated by travelers (★ ' + dest.rating.toFixed(1) + ')');
    const total = parts.category + parts.travelType + parts.budget + parts.duration + parts.rating;
    return {
      destination: dest,
      score: Math.round(total * 10) / 10,
      match: Math.max(1, Math.min(99, Math.round(total))),
      parts,
      reasons: reasons.slice(0, 4),
      estimatedCost: estimateCost(dest, prefs)
    };
  }

  function recommend(rawPrefs, limit) {
    const prefs = normalizePrefs(rawPrefs);
    return DATA.destinations
      .map((dest) => scoreDestination(dest, prefs))
      .sort((a, b) => b.score - a.score || b.destination.rating - a.destination.rating || b.destination.popularity - a.destination.popularity)
      .slice(0, limit || DATA.destinations.length);
  }

  function servicesFor(destinationId, limit) {
    const own = DATA.services.filter((s) => s.destinationId === destinationId);
    const pool = own.length ? own : DATA.services.slice().sort((a, b) => b.rating - a.rating);
    return pool.slice(0, limit || 3);
  }

  /* ---------------- Travel assistant (keyword rules over real data) ---------------- */

  const byId = (id) => DATA.destinations.find((d) => d.id === id);
  const describe = (d) => d.name + ' (' + d.location + ', ' + d.country + ') — ★ ' + d.rating.toFixed(1) +
    ', about ' + money(d.dailyCost) + '/day, ideal for ' + d.idealDays + ' days';
  const listText = (dests) => dests.map((d, i) => (i + 1) + '. ' + describe(d)).join('\n');
  const DEFAULT_FOLLOW_UPS = ['Where should I travel?', 'What should I choose for a low budget?', 'Which destination is suitable for families?'];

  function answerQuestion(question, rawPrefs) {
    const prefs = normalizePrefs(rawPrefs);
    const q = String(question || '').toLowerCase().trim();
    const has = (...words) => words.some((w) => q.indexOf(w) !== -1);
    const top = recommend(prefs, 3);
    const reply = (text, dests, followUps) => ({
      text,
      destinationIds: (dests || []).map((d) => d.id),
      followUps: followUps || DEFAULT_FOLLOW_UPS
    });

    if (!q) return reply('Ask me about destinations, budgets, families, beaches, adventure, food or trip length — I will answer from real Wayfarer data.', []);
    if (has('hello', 'hi ', 'hey', 'salam') && q.length < 30) {
      return reply('Hello, traveler! Tell me your budget, who is coming, or the kind of place you love — or tap a question below.', []);
    }
    if (has('thank', 'shukria')) return reply('You are welcome! When you are ready, plan the days in Week 4 and book services in Week 5.', []);

    if (has('what can i do', 'do there', 'activities there', 'things to do')) {
      const d = top[0].destination;
      return reply('In ' + d.name + ' (your current top match, ' + top[0].match + '%), travelers love:\n• ' +
        d.activities.join('\n• ') + '\nHighlights: ' + d.highlights.slice(0, 3).join('; ') +
        '. Best time to go: ' + d.bestTime + '.', [d],
        ['Where should I travel?', 'How much will it cost?', 'Which destination is suitable for families?']);
    }
    if (has('low budget', 'cheap', 'affordable', 'save money', 'budget trip', 'less money')) {
      const cheap = DATA.destinations.slice().sort((a, b) => a.dailyCost - b.dailyCost).slice(0, 3);
      return reply('For a low budget, these give you the most trip per dollar:\n' + listText(cheap) +
        '\nA ' + prefs.duration + '-day trip for ' + prefs.travelers + ' to ' + cheap[0].name +
        ' is about ' + money(estimateCost(cheap[0], prefs)) + ' before travel to get there.', cheap,
        ['Which destination is suitable for families?', 'What can I do there?', 'Where should I travel?']);
    }
    if (has('family', 'families', 'kids', 'children', 'parents')) {
      const fam = DATA.destinations.filter((d) => d.styles.indexOf('Family') !== -1)
        .sort((a, b) => b.rating - a.rating).slice(0, 3);
      const gentle = byId('swat');
      return reply('These are the most family-suitable places on Wayfarer:\n' + listText(fam) +
        '\nTravelling with young kids or parents on a tighter budget? ' + describe(gentle) +
        ' — gentle river picnics and easy guesthouses.', fam.concat(gentle && fam.indexOf(gentle) === -1 ? [gentle] : []),
        ['What should I choose for a low budget?', 'What can I do there?', 'Where should I travel?']);
    }
    if (has('beach', 'island', 'sea', 'ocean', 'swim')) {
      const recs = recommend(Object.assign({}, prefs, { category: 'Beaches', travelType: 'Relaxation' }), 3);
      return reply('For sand and sea, my smart picks are:\n' + listText(recs.map((r) => r.destination)) +
        '\n' + recs[0].destination.name + ' leads with a ' + recs[0].match + '% match for your budget and trip length.',
        recs.map((r) => r.destination), ['What can I do there?', 'How much will it cost?', 'Best place for relaxation?']);
    }
    if (has('mountain', 'peak', 'valley', 'trek', 'hiking')) {
      const recs = recommend(Object.assign({}, prefs, { category: 'Mountains', travelType: 'Adventure' }), 3);
      return reply('Mountain calling? These ranked highest:\n' + listText(recs.map((r) => r.destination)) +
        '\nWhy ' + recs[0].destination.name + ' first: ' + recs[0].reasons.join('; ').toLowerCase() + '.',
        recs.map((r) => r.destination), ['What can I do there?', 'What should I choose for a low budget?', 'Where should I travel?']);
    }
    if (has('adventure', 'thrill', 'rafting', 'balloon', 'safari')) {
      const recs = recommend(Object.assign({}, prefs, { travelType: 'Adventure' }), 3);
      return reply('For adventure, start with:\n' + listText(recs.map((r) => r.destination)) +
        '\nSignature thrills: ' + recs.map((r) => r.destination.activities[0] + ' in ' + r.destination.name).join('; ') + '.',
        recs.map((r) => r.destination), ['What can I do there?', 'Best mountain destination?', 'How much will it cost?']);
    }
    if (has('culture', 'cultural', 'history', 'historical', 'heritage', 'temple', 'fort')) {
      const recs = recommend(Object.assign({}, prefs, { category: 'Historical', travelType: 'Cultural' }), 3);
      return reply('For culture and history, I recommend:\n' + listText(recs.map((r) => r.destination)) +
        '\nDo not miss: ' + recs[0].destination.highlights[0] + ' in ' + recs[0].destination.name + '.',
        recs.map((r) => r.destination), ['What can I do there?', 'Where should I travel?', 'Best place for food?']);
    }
    if (has('luxury', 'honeymoon', 'premium', '5 star', 'five star')) {
      const recs = recommend(Object.assign({}, prefs, { budget: 'High', travelType: 'Luxury' }), 3);
      return reply('For a luxury escape, these shine brightest:\n' + listText(recs.map((r) => r.destination)) +
        '\nEstimated ' + prefs.duration + ' days for ' + prefs.travelers + ' in ' + recs[0].destination.name +
        ': about ' + money(estimateCost(recs[0].destination, prefs)) + '.', recs.map((r) => r.destination),
        ['Best beach destination?', 'What can I do there?', 'Where should I travel?']);
    }
    if (has('relax', 'peaceful', 'calm', 'spa', 'slow')) {
      const recs = recommend(Object.assign({}, prefs, { travelType: 'Relaxation' }), 3);
      return reply('To slow down and recharge, try:\n' + listText(recs.map((r) => r.destination)) +
        '\n' + recs[0].destination.short, recs.map((r) => r.destination),
        ['Best beach destination?', 'What can I do there?', 'How much will it cost?']);
    }
    if (has('food', 'eat', 'restaurant', 'cuisine', 'dinner')) {
      const food = DATA.services.filter((s) => s.category === 'Restaurants').sort((a, b) => b.rating - a.rating).slice(0, 3);
      const dests = food.map((s) => byId(s.destinationId)).filter(Boolean);
      return reply('Food lovers, book these tables:\n' + food.map((s, i) => (i + 1) + '. ' + s.name + ' (' + s.location + ') — ★ ' +
        s.rating.toFixed(1) + ', about ' + money(s.price) + ' per person').join('\n') +
        '\nYou can book them in the Week 5 services page.', dests,
        ['Where should I travel?', 'Which destination is suitable for families?', 'What can I do there?']);
    }
    if (has('how much', 'cost', 'price', 'expensive')) {
      const d = top[0].destination;
      return reply('Your top match ' + d.name + ' costs about ' + money(d.dailyCost) + ' per person per day. For ' +
        prefs.duration + ' days and ' + prefs.travelers + ' traveler(s) that is roughly ' +
        money(estimateCost(d, prefs)) + ' for stays, food and local activities (travel to get there is extra). ' +
        'Cheapest alternative: ' + describe(DATA.destinations.slice().sort((a, b) => a.dailyCost - b.dailyCost)[0]) + '.',
        [d], ['What should I choose for a low budget?', 'What can I do there?', 'Where should I travel?']);
    }
    if (has('weekend', 'short trip', '2 days', '3 days', 'few days')) {
      const short = DATA.destinations.filter((d) => d.idealDays <= 4).sort((a, b) => b.rating - a.rating).slice(0, 3);
      return reply('Short on time? These shine in 4 days or less:\n' + listText(short), short,
        ['Where should I travel?', 'What can I do there?', 'How much will it cost?']);
    }
    if (has('long trip', 'one week', '7 days', 'more days')) {
      const long = DATA.destinations.filter((d) => d.idealDays >= 5).sort((a, b) => b.rating - a.rating).slice(0, 3);
      return reply('With a longer trip, go deeper in:\n' + listText(long), long,
        ['Where should I travel?', 'What can I do there?', 'Best mountain destination?']);
    }
    if (has('top rated', 'best rated', 'highest rating', 'most popular')) {
      const best = DATA.destinations.slice().sort((a, b) => b.rating - a.rating || b.popularity - a.popularity).slice(0, 3);
      return reply('Travelers rate these highest:\n' + listText(best), best,
        ['Where should I travel?', 'What can I do there?', 'How much will it cost?']);
    }
    if (has('hotel', 'stay', 'book', 'service', 'tour package')) {
      const d = top[0].destination;
      const svcs = servicesFor(d.id, 3);
      return reply('For ' + d.name + ', I would pair your trip with:\n' + svcs.map((s, i) => (i + 1) + '. ' + s.name +
        ' (' + s.category + ', ' + s.location + ') — ★ ' + s.rating.toFixed(1) + ', ' + money(s.price)).join('\n') +
        '\nBook them from the Week 5 page.', [d], ['Where should I travel?', 'How much will it cost?', 'What can I do there?']);
    }
    if (has('when', 'season', 'best time', 'weather')) {
      const d = top[0].destination;
      return reply('For ' + d.name + ', the best time is ' + d.bestTime + '. Other favourites: ' +
        top.slice(1).map((r) => r.destination.name + ' (' + r.destination.bestTime + ')').join('; ') + '.',
        top.map((r) => r.destination), ['Where should I travel?', 'What can I do there?', 'How much will it cost?']);
    }
    if (has('where', 'recommend', 'suggest', 'best place', 'choose', 'destination')) {
      return reply('Based on your preferences (' + prefs.budget + ' budget, ' + prefs.travelType + ', ' +
        prefs.category + ', ' + prefs.duration + ' days, ' + prefs.travelers + ' traveler(s)), I recommend:\n' +
        top.map((r, i) => (i + 1) + '. ' + r.destination.name + ' — ' + r.match + '% match, about ' +
          money(r.estimatedCost) + ' total. ' + r.reasons[0] + '.').join('\n'),
        top.map((r) => r.destination), ['What can I do there?', 'How much will it cost?', 'Which destination is suitable for families?']);
    }
    return reply('I can help with destinations, budgets, family trips, beaches, mountains, adventure, culture, luxury, food, costs and trip length. ' +
      'Try asking “Where should I travel?” or tap a question below — and set your preferences above for smarter answers.', []);
  }

  window.SmartLogic = {
    DEFAULT_PREFS, BUDGET_BANDS, normalizePrefs, validatePreferences,
    scoreDestination, recommend, estimateCost, servicesFor, answerQuestion
  };

  /* ---------------- Page UI (browser only) ---------------- */
  if (typeof document === 'undefined' || !document.getElementById('preference-form')) return;

  const $ = W.$; const $$ = W.$$;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saved = W.store.get('smartPreferences', null);
  let prefs = normalizePrefs(saved || DEFAULT_PREFS);
  let renderTimer = null;

  const photoAt = (dest, width) => {
    const src = (dest.photos && dest.photos[0]) || '';
    // Direct thumb.wikimedia.org URLs: swap the /960px-/ size segment
    // for a standard Wikimedia thumbnail size.
    const size = width <= 500 ? 500 : width <= 960 ? 960 : 1280;
    return src.replace(/\/\d+px-/, '/' + size + 'px-');
  };

  function chipGroup(containerId, name, options, current, iconFor) {
    const box = document.getElementById(containerId);
    box.innerHTML = options.map((opt) =>
      '<label class="chip"><input type="radio" name="' + name + '" value="' + esc(opt) + '"' +
      (opt === current ? ' checked' : '') + '><span>' + (iconFor ? iconFor(opt) + ' ' : '') + esc(opt) + '</span></label>'
    ).join('');
  }

  function buildForm() {
    chipGroup('budget-chips', 'budget', DATA.budgets, prefs.budget);
    chipGroup('type-chips', 'travelType', DATA.travelTypes, prefs.travelType, (t) => TYPE_ICONS[t] || '');
    chipGroup('category-chips', 'category', ['Any'].concat(DATA.categories), prefs.category, (c) => CATEGORY_ICONS[c] || '');
    $('#duration-input').value = prefs.duration;
    $('#duration-output').textContent = prefs.duration + ' days';
    $('#travelers-input').value = prefs.travelers;
    $('#budget-hint').textContent = BUDGET_BANDS[prefs.budget].label + ' — ' + BUDGET_BANDS[prefs.budget].hint;
    if (saved) $('#saved-note').textContent = 'Loaded your saved preferences ✓';
  }

  function persist() {
    W.store.set('smartPreferences', prefs);
    $('#saved-note').textContent = 'Preferences saved on this device ✓';
  }

  function cardHTML(rec, rank) {
    const d = rec.destination;
    return '<article class="rec-card' + (rank === 0 ? ' rec-card--top' : '') + '">' +
      '<div class="rec-media"><img src="' + esc(photoAt(d, 800)) + '" alt="' + esc(d.name + ', ' + d.country) +
      '" loading="lazy" decoding="async" width="800" height="520">' +
      '<span class="rank-badge">#' + (rank + 1) + '</span>' +
      '<span class="match-ring" style="--score:' + rec.match + '" role="img" aria-label="' + rec.match + ' percent match"><strong>' + rec.match + '%</strong><small>match</small></span></div>' +
      '<div class="rec-body"><div class="rec-head"><h3>' + esc(d.name) + '</h3>' + stars(d.rating) + '</div>' +
      '<p class="meta">📍 ' + esc(d.location) + ', ' + esc(d.country) + ' · ' + esc(d.category) + '</p>' +
      '<p class="rec-short">' + esc(d.short) + '</p>' +
      '<div class="tag-row">' + d.styles.map((s) => '<span class="tag">' + esc(s) + '</span>').join('') + '</div>' +
      '<p class="why-title">Why recommended</p><ul class="why-list">' +
      rec.reasons.map((r) => '<li>✓ ' + esc(r) + '</li>').join('') + '</ul>' +
      '<div class="cost-row"><div><small>Estimated total</small><strong>' + money(rec.estimatedCost) + '</strong></div>' +
      '<span>' + money(d.dailyCost) + '/day × ' + prefs.duration + ' days × ' + prefs.travelers + ' traveler(s)</span></div>' +
      '<div class="card-actions"><button class="btn btn-primary btn-small" type="button" data-detail="' + esc(d.id) + '">View Details</button>' +
      '<a class="btn btn-outline btn-small" href="../week-4/index.html">Plan in Week 4</a>' +
      '<a class="btn btn-outline btn-small" href="../week-5/index.html">Book in Week 5</a></div>' +
      '</div></article>';
  }

  function renderRecommendations() {
    const recs = recommend(prefs, 6);
    const top = recs[0];
    $('#rec-summary').textContent = 'For a ' + prefs.budget.toLowerCase() + '-budget ' + prefs.travelType.toLowerCase() +
      ' trip (' + prefs.category + ', ' + prefs.duration + ' days, ' + prefs.travelers + ' traveler(s)), ' +
      top.destination.name + ' is your best match at ' + top.match + '%.';
    $('#rec-grid').innerHTML = recs.map(cardHTML).join('');
    $('#rec-empty').hidden = top.match >= 60;
    $('#hero-top-match').innerHTML =
      '<div class="hero-match"><img src="' + esc(photoAt(top.destination, 800)) + '" alt="' + esc(top.destination.name) +
      '" loading="lazy" decoding="async" width="800" height="520"><div><strong>' + esc(top.destination.name) + '</strong>' +
      '<span>' + top.match + '% match · ★ ' + top.destination.rating.toFixed(1) + ' · est. ' + money(top.estimatedCost) + '</span>' +
      '<small>' + esc(top.reasons[0] || '') + '</small></div></div>';

    const svcs = servicesFor(top.destination.id, 3);
    $('#services-heading').textContent = 'Complete your ' + top.destination.name + ' trip';
    $('#services-lead').textContent = 'Smart-picked services and activities for your top destination — book them in Week 5.';
    $('#service-row').innerHTML = svcs.map((s) =>
      '<article class="service-card"><span class="tag">' + esc(s.category) + '</span><h4>' + esc(s.name) + '</h4>' +
      '<p class="meta">📍 ' + esc(s.location) + ' · ★ ' + s.rating.toFixed(1) + '</p>' +
      '<p class="service-price">' + money(s.price) + ' <small>/ person</small></p>' +
      '<a class="btn btn-outline btn-small" href="../week-5/index.html">Book Now</a></article>'
    ).join('');
  }

  function scheduleRender() {
    const grid = $('#rec-grid');
    if (reducedMotion) { renderRecommendations(); return; }
    grid.innerHTML = '<div class="skeleton" aria-hidden="true"></div>'.repeat(3);
    grid.setAttribute('aria-busy', 'true');
    clearTimeout(renderTimer);
    renderTimer = setTimeout(() => { grid.removeAttribute('aria-busy'); renderRecommendations(); }, 280);
  }

  function openDetail(id) {
    const rec = recommend(prefs).find((r) => r.destination.id === id);
    if (!rec) return;
    const d = rec.destination;
    $('#dialog-content').innerHTML =
      '<button class="dialog-close" type="button" data-close aria-label="Close details">✕</button>' +
      '<img class="dialog-img" src="' + esc(photoAt(d, 1200)) + '" alt="' + esc(d.name + ', ' + d.country) + '" loading="lazy" decoding="async" width="1200" height="700">' +
      '<div class="dialog-body"><p class="badge badge-dark">' + rec.match + '% match for you</p>' +
      '<h3 id="dialog-title">' + esc(d.name) + '</h3>' +
      '<p class="meta">📍 ' + esc(d.location) + ', ' + esc(d.country) + ' · ' + esc(d.category) + ' · ★ ' + d.rating.toFixed(1) + '</p>' +
      '<p>' + esc(d.description) + '</p>' +
      '<div class="dialog-cols"><div><h4>Highlights</h4><ul>' + d.highlights.map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul></div>' +
      '<div><h4>Things to do</h4><ul>' + d.activities.map((a) => '<li>' + esc(a) + '</li>').join('') + '</ul></div></div>' +
      '<p class="why-title">Why recommended</p><ul class="why-list">' + rec.reasons.map((r) => '<li>✓ ' + esc(r) + '</li>').join('') + '</ul>' +
      '<dl class="cost-breakdown"><div><dt>Best time</dt><dd>' + esc(d.bestTime) + '</dd></div>' +
      '<div><dt>Ideal duration</dt><dd>' + d.idealDays + ' days (' + esc(d.duration) + ')</dd></div>' +
      '<div><dt>Daily cost</dt><dd>' + money(d.dailyCost) + ' per person</dd></div>' +
      '<div><dt>Your estimate</dt><dd>' + money(d.dailyCost) + ' × ' + prefs.duration + ' days × ' + prefs.travelers + ' = <strong>' + money(rec.estimatedCost) + '</strong></dd></div></dl>' +
      '<div class="card-actions"><a class="btn btn-primary btn-small" href="../week-4/index.html">Plan this trip (Week 4)</a>' +
      '<a class="btn btn-outline btn-small" href="../week-5/index.html">Book services (Week 5)</a>' +
      '<a class="btn btn-outline btn-small" href="../week-6/index.html">Read reviews (Week 6)</a></div></div>';
    const dialog = $('#detail-dialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
  }

  /* Preference events */
  const form = $('#preference-form');
  form.addEventListener('change', (event) => {
    const input = event.target;
    if (input.name === 'budget' || input.name === 'travelType' || input.name === 'category') {
      prefs[input.name] = input.value;
      if (input.name === 'budget') $('#budget-hint').textContent = BUDGET_BANDS[prefs.budget].label + ' — ' + BUDGET_BANDS[prefs.budget].hint;
      persist(); scheduleRender();
    }
  });
  $('#duration-input').addEventListener('input', (event) => {
    prefs.duration = Number(event.target.value);
    $('#duration-output').textContent = prefs.duration + ' days';
    persist(); scheduleRender();
  });
  function setTravelers(value) {
    const input = $('#travelers-input');
    const errors = validatePreferences(Object.assign({}, prefs, { travelers: value }));
    W.fieldError(input, errors.travelers || '');
    if (errors.travelers) return;
    prefs.travelers = Number(value);
    input.value = prefs.travelers;
    persist(); scheduleRender();
  }
  $('#travelers-input').addEventListener('change', (e) => setTravelers(e.target.value));
  $('#travelers-minus').addEventListener('click', () => setTravelers(prefs.travelers - 1));
  $('#travelers-plus').addEventListener('click', () => setTravelers(prefs.travelers + 1));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    persist(); renderRecommendations();
    document.getElementById('recommendations').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    W.toast('Smart matches updated — ' + recommend(prefs, 1)[0].destination.name + ' is your top pick.', 'success');
  });
  $('#reset-preferences').addEventListener('click', () => {
    prefs = Object.assign({}, DEFAULT_PREFS);
    buildForm(); persist(); scheduleRender();
    W.toast('Preferences reset to Adventure · Mountains · Medium budget.', 'info');
  });
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-detail]');
    if (btn) openDetail(btn.getAttribute('data-detail'));
  });
  W.bindDialog($('#detail-dialog'));
  W.initNav();

  /* Travel assistant chat */
  const QUESTIONS = ['Where should I travel?', 'What can I do there?', 'What should I choose for a low budget?',
    'Which destination is suitable for families?', 'Best mountain destination?', 'Best beach destination?',
    'Best place for culture and history?', 'Luxury escape ideas?', 'How much will it cost?'];
  const chatLog = $('#chat-log');

  function addBubble(text, who, destinationIds, followUps) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble bubble--' + who;
    bubble.innerHTML = '<p>' + esc(text).replace(/\n/g, '<br>') + '</p>';
    if (destinationIds && destinationIds.length) {
      const row = document.createElement('div');
      row.className = 'bubble-dests';
      row.innerHTML = destinationIds.map((id) => {
        const d = byId(id);
        return d ? '<button type="button" class="dest-chip" data-detail="' + esc(id) + '">' + esc(d.name) + ' ★ ' + d.rating.toFixed(1) + '</button>' : '';
      }).join('');
      bubble.appendChild(row);
    }
    if (followUps && followUps.length) {
      const row = document.createElement('div');
      row.className = 'bubble-followups';
      row.innerHTML = followUps.map((q) => '<button type="button" class="follow-chip" data-question="' + esc(q) + '">' + esc(q) + '</button>').join('');
      bubble.appendChild(row);
    }
    chatLog.appendChild(bubble);
    chatLog.scrollTop = chatLog.scrollHeight;
    return bubble;
  }

  function ask(question) {
    const text = String(question || '').trim();
    if (!text) return;
    addBubble(text, 'user');
    const typing = addBubble('Wayfarer is thinking…', 'assistant');
    typing.classList.add('bubble--typing');
    setTimeout(() => {
      typing.remove();
      const answer = answerQuestion(text, prefs);
      addBubble(answer.text, 'assistant', answer.destinationIds, answer.followUps);
    }, reducedMotion ? 0 : 550);
  }

  function resetChat() {
    chatLog.innerHTML = '';
    addBubble('Hello! I am your Wayfarer travel assistant. Based on your preferences, ' +
      recommend(prefs, 1)[0].destination.name + ' is currently your top match. Ask me where to go, what to do, or how to travel on a low budget.', 'assistant');
  }
  $('#question-chips').innerHTML = QUESTIONS.map((q) =>
    '<button type="button" class="question-chip" data-question="' + esc(q) + '">' + esc(q) + '</button>').join('');
  document.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-question]');
    if (chip) ask(chip.getAttribute('data-question'));
  });
  $('#chat-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#chat-input');
    ask(input.value);
    input.value = '';
    input.focus();
  });
  $('#clear-chat').addEventListener('click', resetChat);

  buildForm();
  renderRecommendations();
  resetChat();
})();
