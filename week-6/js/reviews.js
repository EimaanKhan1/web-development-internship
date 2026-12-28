/* Week 6 — Reviews, Ratings & Travel Community.
   Seed reviews come from DATA.reviews plus extra seeds below so every
   star level (1–5) has reviews. User reviews + helpful votes persist
   in localStorage. Pure logic is exposed as window.ReviewsLogic. */
(function () {
  'use strict';
  const W = window.W;
  const DATA = window.DATA;

  const LABELS = { 1: 'Poor', 2: 'Needs Improvement', 3: 'Average', 4: 'Good', 5: 'Excellent' };
  const MAX_IMAGE_BYTES = 400 * 1024;

  /* Extra seed reviews: the shared data is mostly 4–5 stars, so these add
     honest 1–3 star feedback and cover destinations/services with none. */
  const EXTRA_SEED = [
    { id: 'x1', item: 'swat', name: 'Ahmed Raza', rating: 5, date: '2026-06-18', verified: true, helpful: 14,
      title: 'Green, cool and family friendly',
      text: 'Kalam was beautiful and the river rafting was safe for kids. Best budget trip we have done in Pakistan.' },
    { id: 'x2', item: 'swat', name: 'Shazia Bibi', rating: 4, date: '2026-07-25', verified: false, helpful: 6,
      title: 'Lovely, but book hotels early',
      text: 'Malam Jabba chairlift views are amazing. Hotels fill up fast on weekends, so reserve before you go.' },
    { id: 'x3', item: 'skardu', name: 'Peter Novak', rating: 3, date: '2026-08-14', verified: true, helpful: 11,
      title: 'Stunning place, tough journey',
      text: 'Deosai was unforgettable, but the flight got cancelled twice and the road took 14 hours. Plan buffer days.' },
    { id: 'x4', item: 'bali', name: 'Dewi Anggraini', rating: 3, date: '2026-09-02', verified: false, helpful: 9,
      title: 'Beautiful but very crowded',
      text: 'The temples and terraces are gorgeous, yet traffic in Ubud ate half our days. Stay outside the centre.' },
    { id: 'x5', item: 'petra', name: 'Sam Whitfield', rating: 2, date: '2026-05-09', verified: true, helpful: 17,
      title: 'Amazing site, poor organisation',
      text: 'The Treasury itself is five stars, but queues, pushy sellers and no shade made the day exhausting.' },
    { id: 'x6', item: 'svc-kyoto-pass', name: 'Yuki Tanaka', rating: 4, date: '2026-10-21', verified: true, helpful: 8,
      title: 'Saved us money and time',
      text: 'The transport pass covered almost every bus and train we needed. Just check the excluded lines first.' },
    { id: 'x7', item: 'svc-swat-rafting', name: 'Hamid Ullah', rating: 5, date: '2026-06-27', verified: true, helpful: 12,
      title: 'Best hour of our Swat trip',
      text: 'Guides were professional, gear was clean and the river was perfect. Kids loved every minute.' },
    { id: 'x8', item: 'svc-oia-sunset', name: 'Elena Papas', rating: 2, date: '2026-08-19', verified: false, helpful: 13,
      title: 'Overpriced for what you get',
      text: 'The sunset is free from the castle walls. The food was average and the table was not where promised.' },
    { id: 'x9', item: 'svc-cave-suite', name: 'Jonas Weber', rating: 3, date: '2026-05-16', verified: true, helpful: 7,
      title: 'Unique room, chilly nights',
      text: 'Sleeping in a cave is a story for life, but heating was weak and breakfast started late.' },
    { id: 'x10', item: 'serengeti', name: 'Grace Muthoni', rating: 4, date: '2026-09-08', verified: true, helpful: 10,
      title: 'Incredible wildlife, long drives',
      text: 'Saw the migration crossing. Days in the vehicle are long, so bring snacks and a good camera.' },
    { id: 'x11', item: 'svc-atoll-speedboat', name: 'Ibrahim Naseer', rating: 1, date: '2026-03-19', verified: true, helpful: 21,
      title: 'Cancelled without warning',
      text: 'Boat never showed up and support took two days to reply. We lost our only free day in the Maldives.' },
    { id: 'x12', item: 'kyoto', name: 'Mei Chen', rating: 2, date: '2026-04-11', verified: false, helpful: 15,
      title: 'Too crowded in cherry season',
      text: 'Kyoto is beautiful, but every famous spot had hour-long queues. Visit in winter or very early morning.' }
  ];

  /* ---------- Pure logic (testable) ---------- */

  function itemOf(review) { return DATA.findItem(review.item); }

  function destinationIdOf(review) {
    const item = itemOf(review);
    if (!item) return null;
    return item.kind === 'destination' ? item.id : item.destinationId;
  }

  function helpfulCount(review, votes) {
    return (Number(review.helpful) || 0) + (votes && votes.indexOf(review.id) !== -1 ? 1 : 0);
  }

  function computeStats(reviews) {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    reviews.forEach((r) => {
      const rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 0)));
      distribution[rating] += 1;
      sum += Number(r.rating) || 0;
    });
    const total = reviews.length;
    return {
      total,
      average: total ? Math.round((sum / total) * 10) / 10 : 0,
      distribution,
      verified: reviews.filter((r) => r.verified).length
    };
  }

  function filterReviews(reviews, filters, votes) {
    const f = filters || {};
    const query = String(f.search || '').trim().toLowerCase();
    return reviews.filter((r) => {
      if (f.stars && f.stars !== 'all' && Math.round(r.rating) !== Number(f.stars)) return false;
      if (f.destination && f.destination !== 'all' && destinationIdOf(r) !== f.destination) return false;
      if (query) {
        const item = itemOf(r);
        const haystack = [r.name, r.title || '', r.text, item ? item.name : '', item ? item.location : '']
          .join(' ').toLowerCase();
        if (haystack.indexOf(query) === -1) return false;
      }
      return true;
    });
  }

  function sortReviews(reviews, sortBy, votes) {
    const list = reviews.slice();
    const byDate = (a, b) => String(b.date).localeCompare(String(a.date));
    if (sortBy === 'newest') list.sort(byDate);
    else if (sortBy === 'highest') list.sort((a, b) => b.rating - a.rating || byDate(a, b));
    else if (sortBy === 'lowest') list.sort((a, b) => a.rating - b.rating || byDate(a, b));
    else list.sort((a, b) => helpfulCount(b, votes) - helpfulCount(a, votes) || byDate(a, b));
    return list;
  }

  function validateReview(input) {
    const errors = {};
    const name = String(input.name || '').trim();
    const text = String(input.text || '').trim();
    const rating = Number(input.rating) || 0;
    if (name.length < 2) errors.name = 'Please enter your name.';
    if (!input.item || !DATA.findItem(input.item)) errors.item = 'Please choose a destination or service.';
    if (rating < 1 || rating > 5) errors.rating = 'Please select a star rating (1–5).';
    if (text.length < 10) errors.text = 'Please write a little more (at least 10 characters).';
    if (input.imageUrl && !/^https?:\/\/\S+$/i.test(String(input.imageUrl).trim()) &&
        !/^data:image\//i.test(String(input.imageUrl).trim())) {
      errors.imageUrl = 'Please enter a valid image URL starting with http:// or https://';
    }
    return errors;
  }

  function leaderboard(reviews) {
    const byDestination = {};
    reviews.forEach((r) => {
      const id = destinationIdOf(r);
      if (!id) return;
      if (!byDestination[id]) byDestination[id] = { id, sum: 0, count: 0 };
      byDestination[id].sum += Number(r.rating) || 0;
      byDestination[id].count += 1;
    });
    return Object.values(byDestination)
      .map((d) => {
        const dest = DATA.destinations.find((x) => x.id === d.id);
        return { id: d.id, name: dest ? dest.name : d.id, country: dest ? dest.country : '',
                 count: d.count, average: Math.round((d.sum / d.count) * 10) / 10 };
      })
      .sort((a, b) => b.average - a.average || b.count - a.count);
  }

  function topReviewers(reviews, votes) {
    const byName = {};
    reviews.forEach((r) => {
      if (!byName[r.name]) byName[r.name] = { name: r.name, count: 0, helpful: 0, sum: 0 };
      byName[r.name].count += 1;
      byName[r.name].helpful += helpfulCount(r, votes);
      byName[r.name].sum += Number(r.rating) || 0;
    });
    return Object.values(byName)
      .map((p) => ({ name: p.name, count: p.count, helpful: p.helpful,
                     average: Math.round((p.sum / p.count) * 10) / 10 }))
      .sort((a, b) => b.helpful - a.helpful || b.count - a.count);
  }

  function toggleHelpful(votes, reviewId) {
    const next = (votes || []).slice();
    const index = next.indexOf(reviewId);
    if (index === -1) next.push(reviewId); else next.splice(index, 1);
    return { votes: next, voted: index === -1 };
  }

  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase()).join('') || '?';
  }

  window.ReviewsLogic = {
    LABELS, EXTRA_SEED, MAX_IMAGE_BYTES, computeStats, filterReviews, sortReviews,
    validateReview, leaderboard, topReviewers, toggleHelpful, helpfulCount, initials,
    destinationIdOf
  };

  /* ---------- Page behaviour ---------- */
  if (!document.getElementById('review-list')) return;
  W.initNav();

  const state = {
    userReviews: W.store.get('userReviews', []),
    votes: W.store.get('helpfulVotes', []),
    stars: 'all', destination: 'all', search: '', sort: 'helpful',
    rating: 0, imageData: ''
  };

  const allReviews = () => state.userReviews.concat(DATA.reviews, EXTRA_SEED);
  const $ = W.$;

  function avatarColor(name) {
    const colors = ['#5b21b6', '#7c3aed', '#d97706', '#059669', '#db2777', '#2563eb', '#b45309', '#0f766e'];
    let hash = 0;
    String(name).split('').forEach((c) => { hash = (hash * 31 + c.charCodeAt(0)) >>> 0; });
    return colors[hash % colors.length];
  }

  function reviewCard(review, options) {
    const opts = options || {};
    const item = itemOf(review);
    const photo = item && item.photos && item.photos.length
      ? item.photos[(item.photoOffset || 0) % item.photos.length] : '';
    const voted = state.votes.indexOf(review.id) !== -1;
    const title = review.title || LABELS[Math.round(review.rating)] + ' experience';
    return `
    <article class="review-card">
      <div class="review-head">
        <span class="avatar" style="background:${avatarColor(review.name)}" aria-hidden="true">${W.esc(initials(review.name))}</span>
        <div>
          <div class="review-name">${W.esc(review.name)}
            ${review.verified ? '<span class="verified" title="Verified trip">✓ Verified trip</span>' : ''}
            ${review.own ? '<span class="own-badge">Your review</span>' : ''}
          </div>
          <div class="review-date">${W.esc(W.formatDate(review.date))}</div>
        </div>
      </div>
      ${item ? `<div class="review-item">
        ${photo ? `<img src="${W.esc(photo)}" alt="" loading="lazy">` : ''}
        <div><b>${W.esc(item.name)}</b><span>${W.esc(item.kind === 'destination' ? item.location + ', ' + item.country : item.category + ' · ' + item.location)}</span></div>
      </div>` : ''}
      <div class="review-stars">${W.stars(review.rating)}<span class="rating-word">${review.rating}.0 · ${LABELS[Math.round(review.rating)]}</span></div>
      <h3 class="review-title">${W.esc(title)}</h3>
      <p class="review-text">“${W.esc(review.text)}”</p>
      ${review.image ? `<img class="review-photo" src="${W.esc(review.image)}" alt="Photo shared by ${W.esc(review.name)}" loading="lazy">` : ''}
      ${opts.preview ? '' : `<div class="review-foot">
        <button class="helpful-btn${voted ? ' voted' : ''}" type="button" data-helpful="${W.esc(review.id)}"
          aria-pressed="${voted}">${voted ? '✓ Helpful' : '👍 Helpful'} — ${helpfulCount(review, state.votes)}</button>
        ${review.own ? `<button class="delete-btn" type="button" data-delete="${W.esc(review.id)}">Delete</button>` : ''}
      </div>`}
    </article>`;
  }

  function renderSummary() {
    const reviews = allReviews();
    const stats = computeStats(reviews);
    const totalHelpful = reviews.reduce((sum, r) => sum + helpfulCount(r, state.votes), 0);
    $('#avg-score').textContent = stats.average.toFixed(1);
    $('#avg-stars').innerHTML = W.stars(stats.average);
    $('#avg-total').textContent = stats.total + ' community reviews · ' + stats.verified + ' verified trips';
    $('#hero-average').textContent = stats.average.toFixed(1);
    $('#hero-stars').innerHTML = W.stars(stats.average);
    $('#hero-total').textContent = 'from ' + stats.total + ' traveler reviews';
    $('#hero-stats').innerHTML = `
      <div class="hero-stat"><b>${stats.total}</b><span>Reviews shared</span></div>
      <div class="hero-stat"><b>${stats.average.toFixed(1)} ★</b><span>Average rating</span></div>
      <div class="hero-stat"><b>${totalHelpful}</b><span>Helpful votes</span></div>`;

    $('#rating-bars').innerHTML = [5, 4, 3, 2, 1].map((star) => {
      const count = stats.distribution[star];
      const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
      return `<button class="bar-row${String(state.stars) === String(star) ? ' active' : ''}" type="button"
        data-bar-star="${star}" aria-label="Show ${star} star reviews">
        <span class="bar-label">${star} ★</span>
        <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
        <span class="bar-count">${count}</span></button>`;
    }).join('');

    const spotlight = sortReviews(reviews, 'helpful', state.votes)[0];
    $('#spotlight').innerHTML = spotlight ? `
      <span class="spotlight-tag">★ Most helpful review</span>
      <div style="margin-top:.9rem">${reviewCard(spotlight)}</div>` : '';
  }

  function renderFilters() {
    const reviews = allReviews();
    const stats = computeStats(reviews);
    const chips = [{ value: 'all', label: 'All Reviews', count: stats.total }]
      .concat([5, 4, 3, 2, 1].map((s) => ({ value: String(s), label: s + ' ★', count: stats.distribution[s] })));
    $('#star-filters').innerHTML = chips.map((chip) =>
      `<button class="chip${String(state.stars) === chip.value ? ' active' : ''}" type="button"
        data-star-filter="${chip.value}" aria-pressed="${String(state.stars) === chip.value}">
        ${chip.label} <span class="chip-count">(${chip.count})</span></button>`).join('');
  }

  function renderReviews() {
    const filtered = sortReviews(
      filterReviews(allReviews(), state, state.votes), state.sort, state.votes);
    $('#review-list').innerHTML = filtered.map((r) => reviewCard(r)).join('');
    $('#review-empty').hidden = filtered.length > 0;
    $('#result-count').textContent = 'Showing ' + filtered.length + ' of ' + allReviews().length + ' reviews' +
      (state.stars !== 'all' ? ' · ' + state.stars + ' stars' : '') +
      (state.destination !== 'all' ? ' · ' + (DATA.destinations.find((d) => d.id === state.destination) || {}).name : '');
  }

  function renderCommunity() {
    const reviews = allReviews();
    const stats = computeStats(reviews);
    $('#destination-leaderboard').innerHTML = leaderboard(reviews).slice(0, 6).map((d) => `
      <li><div class="lb-main"><b>${W.esc(d.name)}</b><span>${W.esc(d.country)} · ${d.count} reviews</span></div>
      <span class="lb-score">${d.average.toFixed(1)} ★</span></li>`).join('');
    $('#reviewer-leaderboard').innerHTML = topReviewers(reviews, state.votes).slice(0, 6).map((p) => `
      <li><span class="avatar" style="background:${avatarColor(p.name)};width:38px;height:38px;font-size:.85rem" aria-hidden="true">${W.esc(initials(p.name))}</span>
      <div class="lb-main"><b>${W.esc(p.name)}</b><span>${p.count} review${p.count === 1 ? '' : 's'} · avg ${p.average.toFixed(1)} ★</span></div>
      <span class="lb-score">👍 ${p.helpful}</span></li>`).join('');
    const fiveStarPct = stats.total ? Math.round((stats.distribution[5] / stats.total) * 100) : 0;
    const verifiedPct = stats.total ? Math.round((stats.verified / stats.total) * 100) : 0;
    $('#community-stats').innerHTML = `
      <div class="stat-row"><span>Total reviews</span><b>${stats.total}</b></div>
      <div class="stat-row"><span>Average rating</span><b>${stats.average.toFixed(1)} / 5 ★</b></div>
      <div class="stat-row"><span>5-star reviews</span><b>${stats.distribution[5]} (${fiveStarPct}%)</b></div>
      <div class="stat-row"><span>Verified trips</span><b>${stats.verified} (${verifiedPct}%)</b></div>
      <div class="stat-row"><span>Destinations reviewed</span><b>${leaderboard(reviews).length} of ${DATA.destinations.length}</b></div>
      <div class="stat-row"><span>Your reviews</span><b>${state.userReviews.length}</b></div>`;
  }

  function renderAll() { renderSummary(); renderFilters(); renderReviews(); renderCommunity(); }

  /* ---------- Filters ---------- */
  const destinationFilter = $('#destination-filter');
  destinationFilter.innerHTML = '<option value="all">All destinations</option>' +
    DATA.destinations.map((d) => `<option value="${d.id}">${W.esc(d.name)}</option>`).join('');
  destinationFilter.addEventListener('change', () => { state.destination = destinationFilter.value; renderReviews(); });
  $('#review-search').addEventListener('input', (e) => { state.search = e.target.value; renderReviews(); });
  $('#review-sort').addEventListener('change', (e) => { state.sort = e.target.value; renderReviews(); });
  $('#clear-filters').addEventListener('click', () => {
    state.stars = 'all'; state.destination = 'all'; state.search = ''; state.sort = 'helpful';
    destinationFilter.value = 'all'; $('#review-search').value = ''; $('#review-sort').value = 'helpful';
    renderAll();
  });
  document.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-star-filter]');
    if (chip) { state.stars = chip.dataset.starFilter; renderAll(); return; }
    const bar = event.target.closest('[data-bar-star]');
    if (bar) {
      state.stars = String(state.stars) === bar.dataset.barStar ? 'all' : bar.dataset.barStar;
      renderAll();
      document.getElementById('reviews').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const helpful = event.target.closest('[data-helpful]');
    if (helpful) {
      const result = toggleHelpful(state.votes, helpful.dataset.helpful);
      state.votes = result.votes;
      W.store.set('helpfulVotes', state.votes);
      renderAll();
      W.toast(result.voted ? 'Thanks! Marked as helpful.' : 'Helpful vote removed.', 'success');
      return;
    }
    const del = event.target.closest('[data-delete]');
    if (del) {
      state.userReviews = state.userReviews.filter((r) => r.id !== del.dataset.delete);
      W.store.set('userReviews', state.userReviews);
      renderAll();
      W.toast('Your review was deleted.', 'info');
    }
  });

  /* ---------- Write-a-review form ---------- */
  const itemSelect = $('#review-item');
  itemSelect.innerHTML = '<option value="">Choose a destination or service…</option>' +
    '<optgroup label="Destinations">' +
    DATA.destinations.map((d) => `<option value="${d.id}">${W.esc(d.name)}, ${W.esc(d.country)}</option>`).join('') +
    '</optgroup><optgroup label="Travel services">' +
    DATA.services.map((s) => `<option value="${s.id}">${W.esc(s.name)} (${W.esc(s.category)})</option>`).join('') +
    '</optgroup>';

  const picker = $('#star-picker');
  picker.innerHTML = [1, 2, 3, 4, 5].map((value) =>
    `<button class="star-btn" type="button" role="radio" aria-checked="false" data-star="${value}"
      aria-label="${value} star${value === 1 ? '' : 's'} — ${LABELS[value]}">★</button>`).join('');

  function paintStars(previewValue) {
    const shown = previewValue || state.rating;
    W.$$('.star-btn', picker).forEach((btn) => {
      const value = Number(btn.dataset.star);
      btn.classList.toggle('filled', value <= shown);
      btn.setAttribute('aria-checked', String(value === state.rating));
    });
    $('#rating-caption').textContent = shown
      ? shown + ' / 5 · ' + LABELS[shown] : 'Select 1 to 5 stars';
  }
  picker.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-star]');
    if (!btn) return;
    state.rating = Number(btn.dataset.star);
    paintStars(); renderPreview();
  });
  picker.addEventListener('mouseover', (event) => {
    const btn = event.target.closest('[data-star]');
    if (btn) paintStars(Number(btn.dataset.star));
  });
  picker.addEventListener('mouseleave', () => paintStars());
  picker.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    state.rating = Math.max(1, Math.min(5, (state.rating || 0) + delta));
    paintStars(); renderPreview();
    const btn = picker.querySelector(`[data-star="${state.rating}"]`);
    if (btn) btn.focus();
  });

  function formValues() {
    return {
      name: $('#review-name').value,
      item: itemSelect.value,
      rating: state.rating,
      title: $('#review-title').value.trim(),
      text: $('#review-text').value,
      imageUrl: $('#review-image-url').value.trim()
    };
  }

  function renderPreview() {
    const v = formValues();
    const draft = {
      id: 'preview', item: v.item || 'hunza', name: v.name.trim() || 'Your name',
      rating: v.rating || 5, date: W.todayISO(), verified: false, helpful: 0, own: true,
      title: v.title, text: v.text.trim() || 'Your review text will appear here as you type…',
      image: state.imageData || v.imageUrl || ''
    };
    $('#review-preview').innerHTML = reviewCard(draft, { preview: true });
  }
  ['review-name', 'review-title', 'review-text', 'review-image-url'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderPreview);
  });
  itemSelect.addEventListener('change', renderPreview);

  /* Optional photo upload: small files only, kept as a data URL. */
  $('#review-image-file').addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    const input = event.target;
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      W.fieldError(input, 'Please choose an image file.');
      input.value = ''; return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      W.fieldError(input, 'That photo is too large (max 400 KB). Please use a smaller image or a photo URL.');
      input.value = ''; return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.imageData = String(reader.result || '');
      W.fieldError(input, '');
      $('#image-preview').hidden = false;
      $('#image-preview-img').src = state.imageData;
      renderPreview();
    };
    reader.readAsDataURL(file);
  });
  $('#image-remove').addEventListener('click', () => {
    state.imageData = '';
    $('#review-image-file').value = '';
    $('#image-preview').hidden = true;
    renderPreview();
  });

  $('#review-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const v = formValues();
    const errors = validateReview(v);
    const fields = [
      ['#review-name', errors.name], ['#review-item', errors.item],
      ['#review-text', errors.text], ['#review-image-url', errors.imageUrl]
    ];
    let firstInvalid = null;
    fields.forEach(([selector, message]) => {
      const input = $(selector);
      W.fieldError(input, message || '');
      if (message && !firstInvalid) firstInvalid = input;
    });
    $('#rating-error').textContent = errors.rating || '';
    if (errors.rating && !firstInvalid) firstInvalid = picker.querySelector('[data-star="1"]');
    if (Object.keys(errors).length) {
      W.toast('Please fix the highlighted fields.', 'error');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const review = {
      id: W.uid('user-review'), item: v.item, name: v.name.trim(), rating: v.rating,
      date: W.todayISO(), verified: false, helpful: 0, own: true,
      title: v.title, text: v.text.trim(), image: state.imageData || v.imageUrl || ''
    };
    state.userReviews = [review].concat(state.userReviews);
    if (!W.store.set('userReviews', state.userReviews)) {
      W.toast('Review added, but the photo was too large to save in this browser.', 'error');
    } else {
      W.toast('★ Review submitted. Thank you for helping other travelers!', 'success');
    }

    /* Reset the form and show the new review at the top. */
    event.target.reset();
    state.rating = 0; state.imageData = '';
    $('#image-preview').hidden = true;
    state.stars = 'all'; state.destination = 'all'; state.search = ''; state.sort = 'newest';
    destinationFilter.value = 'all'; $('#review-search').value = ''; $('#review-sort').value = 'newest';
    paintStars(); renderAll(); renderPreview();
    document.getElementById('reviews').scrollIntoView({ behavior: 'smooth' });
  });

  paintStars();
  renderAll();
  renderPreview();
})();
