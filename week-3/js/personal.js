/* Week 3 · Personalized Travel Experience
   User profile, favorites, planned trips, recently viewed and recommendations.
   All personal state lives in localStorage (via W.store, prefix "wayfarer:"):
     favorites       -> [destinationId, ...]   (most recently saved first)
     plannedTrips    -> [destinationId, ...]   (most recently planned first)
     recentlyViewed  -> [destinationId, ...]   (most recently viewed first, max 8)
     profile         -> { name, tagline, bio }
   Exposes window.Personal for app.js (card hearts, detail dialog, recordView)
   and re-renders the dashboard / favorites / profile on every change.
   Changes are broadcast as a "personal:change" event so app.js can refresh
   the explore grid hearts without a page reload. */
(function () {
  'use strict';

  const W = window.W;
  const { $, esc, money, stars, store, toast } = W;
  const D = window.DATA;

  const DEFAULT_PROFILE = {
    name: 'Eimaan Khan',
    tagline: 'Computer Science student · UET Mardan · Slow traveler',
    bio: 'I collect mountain mornings, old cities and quiet coastlines. Currently building my travel wishlist one destination at a time.'
  };
  const RECENT_MAX = 8;

  /* ---------- state ---------- */

  const validIds = (list) => (Array.isArray(list) ? list : [])
    .filter((id, i, arr) => D.destinations.some((d) => d.id === id) && arr.indexOf(id) === i);

  const state = {
    favorites: validIds(store.get('favorites', [])),
    planned: validIds(store.get('plannedTrips', [])),
    recent: validIds(store.get('recentlyViewed', [])).slice(0, RECENT_MAX),
    profile: Object.assign({}, DEFAULT_PROFILE, store.get('profile', {}) || {})
  };

  const byId = (id) => D.destinations.find((d) => d.id === id) || null;
  const isFavorite = (id) => state.favorites.includes(id);
  const isPlanned = (id) => state.planned.includes(id);

  function save() {
    store.set('favorites', state.favorites);
    store.set('plannedTrips', state.planned);
    store.set('recentlyViewed', state.recent);
    store.set('profile', state.profile);
  }

  function emitChange() {
    document.dispatchEvent(new CustomEvent('personal:change'));
  }

  /* ---------- actions (used by app.js and by the buttons below) ---------- */

  function toggleFavorite(id) {
    const item = byId(id);
    if (!item) return false;
    if (isFavorite(id)) {
      state.favorites = state.favorites.filter((x) => x !== id);
      toast(`${item.name} removed from your favorites.`, 'info');
    } else {
      state.favorites = [id, ...state.favorites];
      toast(`${item.name} saved to your favorites ♥`, 'success');
    }
    save();
    renderAll();
    emitChange();
    return isFavorite(id);
  }

  function togglePlanned(id) {
    const item = byId(id);
    if (!item) return false;
    if (isPlanned(id)) {
      state.planned = state.planned.filter((x) => x !== id);
      toast(`Trip to ${item.name} removed from your plans.`, 'info');
    } else {
      state.planned = [id, ...state.planned];
      toast(`Trip to ${item.name} added to your planned trips.`, 'success');
    }
    save();
    renderAll();
    emitChange();
    return isPlanned(id);
  }

  function recordView(id) {
    if (!byId(id)) return;
    state.recent = [id, ...state.recent.filter((x) => x !== id)].slice(0, RECENT_MAX);
    save();
    renderAll();
    emitChange();
  }

  /* ---------- recommendations ----------
     Score = popularity + rating weight, boosted when the destination shares a
     category or travel style with something the user saved or viewed.
     Favorites are excluded (already saved); the reason is shown on the card. */
  function recommendations(limit) {
    const affinityCats = {};
    const affinityStyles = {};
    [...state.favorites, ...state.recent].forEach((id, index) => {
      const item = byId(id);
      if (!item) return;
      const weight = state.favorites.includes(id) ? 2 : 1;
      affinityCats[item.category] = (affinityCats[item.category] || 0) + weight;
      (item.styles || []).forEach((s) => { affinityStyles[s] = (affinityStyles[s] || 0) + weight; });
      void index;
    });
    const hasAffinity = Object.keys(affinityCats).length > 0;

    return D.destinations
      .filter((item) => !isFavorite(item.id))
      .map((item) => {
        let score = item.popularity + item.rating * 4;
        let reason = `Popular with travelers · ${item.rating.toFixed(1)} rating`;
        if (hasAffinity && affinityCats[item.category]) {
          score += affinityCats[item.category] * 6;
          reason = `Because you like ${item.category} places`;
        } else if (hasAffinity) {
          const shared = (item.styles || []).find((s) => affinityStyles[s]);
          if (shared) {
            score += affinityStyles[shared] * 3;
            reason = `Matches your ${shared.toLowerCase()} travel style`;
          }
        }
        return { item, score, reason };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit || 4);
  }

  /* ---------- card templates ---------- */

  function heartButton(item) {
    const saved = isFavorite(item.id);
    return `<button class="fav-btn${saved ? ' is-saved' : ''}" type="button" data-fav="${esc(item.id)}"
      aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} ${esc(item.name)} ${saved ? 'from' : 'to'} favorites"
      title="${saved ? 'Remove from favorites' : 'Save to favorites'}">${saved ? '♥' : '♡'}</button>`;
  }

  function planButton(item) {
    const planned = isPlanned(item.id);
    return `<button class="btn btn-small ${planned ? 'btn-saved' : 'btn-ghost'}" type="button" data-plan="${esc(item.id)}"
      aria-pressed="${planned}">${planned ? '✓ Trip planned' : 'Plan this trip'}</button>`;
  }

  /* Full card — same look as the explore grid, plus favorite / plan actions. */
  function cardHTML(item, extra) {
    return `
      <article class="card reveal-card">
        <div class="card-media">
          <img src="${W.art(item, 0)}" alt="Photo of ${esc(item.name)}" loading="lazy" width="800" height="600">
          <span class="tag">${esc(item.category)}</span>
          ${heartButton(item)}
        </div>
        <div class="card-body">
          <h3>${esc(item.name)}</h3>
          <p class="meta">${esc(item.location)} · ${esc(item.country)}</p>
          <p class="desc">${esc(item.short)}</p>
          ${extra || ''}
          <p class="rating">${stars(item.rating)} <strong>${item.rating.toFixed(1)}</strong></p>
          <div class="card-foot">
            <span class="price">${money(item.dailyCost)} <small>per day</small></span>
            <div class="card-actions">
              ${planButton(item)}
              <button class="btn btn-small btn-primary" type="button" data-open="${esc(item.id)}">View details</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  /* Compact card for the recently-viewed rail. */
  function miniCardHTML(item) {
    return `
      <article class="mini-card">
        <div class="card-media">
          <img src="${W.art(item, 1)}" alt="Photo of ${esc(item.name)}" loading="lazy" width="800" height="600">
          ${heartButton(item)}
        </div>
        <div class="mini-body">
          <h4>${esc(item.name)}</h4>
          <p class="meta">${esc(item.country)} · ${stars(item.rating)} <strong>${item.rating.toFixed(1)}</strong></p>
          <button class="btn btn-small btn-ghost" type="button" data-open="${esc(item.id)}">View again</button>
        </div>
      </article>`;
  }

  /* ---------- rendering ---------- */

  const initials = (name) => String(name || 'Traveler').trim().split(/\s+/)
    .slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join('') || 'T';
  const firstName = (name) => String(name || 'traveler').trim().split(/\s+/)[0] || 'traveler';

  function setText(selector, text) {
    const el = $(selector);
    if (el) el.textContent = text;
  }

  function renderCounts() {
    const fav = state.favorites.length;
    const planned = state.planned.length;
    const recent = state.recent.length;
    setText('#heroFavCount', fav);
    setText('#heroPlanCount', planned);
    setText('#heroRecentCount', recent);
    setText('#statFavorites', fav);
    setText('#statPlanned', planned);
    setText('#statRecent', recent);
    setText('#statExplored', Math.round((recent / D.destinations.length) * 100) + '%');
    setText('#profileFavCount', fav);
    setText('#profilePlanCount', planned);
    setText('#profileRecentCount', recent);
    const badge = $('#favNavCount');
    if (badge) {
      badge.textContent = fav;
      badge.hidden = fav === 0;
    }
    setText('#quickFavText', fav
      ? `${fav} saved place${fav === 1 ? '' : 's'} waiting for you`
      : 'Places you have saved with the heart');
    setText('#favSummary', fav
      ? `${fav} saved destination${fav === 1 ? '' : 's'} · estimated ${money(state.favorites.reduce((sum, id) => sum + (byId(id) ? byId(id).dailyCost : 0), 0))} per day if you visited them all`
      : '');
  }

  function renderProfile() {
    const p = state.profile;
    setText('#heroName', firstName(p.name) + '.');
    setText('#profileName', p.name);
    setText('#profileTagline', p.tagline);
    setText('#profileBio', p.bio);
    setText('#profileAvatar', initials(p.name));
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    setText('#dashboardGreeting', `${greeting}, ${firstName(p.name)} — here is what Wayfarer remembers about your travels.`);
    const nameInput = $('#profileNameInput');
    const taglineInput = $('#profileTaglineInput');
    const bioInput = $('#profileBioInput');
    if (nameInput && document.activeElement !== nameInput) nameInput.value = p.name;
    if (taglineInput && document.activeElement !== taglineInput) taglineInput.value = p.tagline;
    if (bioInput && document.activeElement !== bioInput) bioInput.value = p.bio;
  }

  function renderRecent() {
    const row = $('#recentRow');
    const empty = $('#recentEmpty');
    const clearBtn = $('#clearRecentBtn');
    if (!row) return;
    const items = state.recent.map(byId).filter(Boolean);
    row.innerHTML = items.map(miniCardHTML).join('');
    row.hidden = items.length === 0;
    if (empty) empty.hidden = items.length > 0;
    if (clearBtn) clearBtn.hidden = items.length === 0;
  }

  function renderFavorites() {
    const items = state.favorites.map(byId).filter(Boolean);
    const favGrid = $('#favGrid');
    const favEmpty = $('#favEmpty');
    if (favGrid) favGrid.innerHTML = items.map((item) => cardHTML(item)).join('');
    if (favEmpty) favEmpty.hidden = items.length > 0;

    const dashGrid = $('#dashFavGrid');
    const dashEmpty = $('#dashFavEmpty');
    if (dashGrid) dashGrid.innerHTML = items.slice(0, 4).map((item) => cardHTML(item)).join('');
    if (dashEmpty) dashEmpty.hidden = items.length > 0;
  }

  function renderRecommendations() {
    const grid = $('#recoGrid');
    if (!grid) return;
    const recos = recommendations(4);
    grid.innerHTML = recos.map(({ item, reason }) =>
      cardHTML(item, `<p class="reco-reason">${esc(reason)}</p>`)).join('');
    const personalized = state.favorites.length > 0 || state.recent.length > 0;
    setText('#recoNote', personalized
      ? 'Picked for you from your favorites and recently viewed places — favorites themselves are not repeated here.'
      : 'Most popular places with travelers right now. Save or view a destination and these picks become personal.');
  }

  function renderPlans() {
    const list = $('#planList');
    const empty = $('#planEmpty');
    if (!list) return;
    const items = state.planned.map(byId).filter(Boolean);
    list.innerHTML = items.map((item) => `
      <li class="plan-item">
        <img src="${W.art(item, 2)}" alt="" loading="lazy" width="800" height="600">
        <div class="plan-info">
          <strong>${esc(item.name)}</strong>
          <span>${esc(item.country)} · ideal ${item.idealDays} days · ${money(item.dailyCost * item.idealDays)} estimated</span>
        </div>
        <div class="plan-actions">
          <button class="btn btn-small btn-ghost" type="button" data-open="${esc(item.id)}">View</button>
          <button class="btn btn-small btn-danger" type="button" data-plan="${esc(item.id)}">Remove</button>
        </div>
      </li>`).join('');
    if (empty) empty.hidden = items.length > 0;
  }

  function renderAll() {
    renderCounts();
    renderProfile();
    renderRecent();
    renderFavorites();
    renderRecommendations();
    renderPlans();
  }

  /* ---------- events ---------- */

  /* One delegated handler for every heart / plan button on the page,
     including cards app.js renders in the explore grid and detail dialog. */
  document.addEventListener('click', (event) => {
    const favBtn = event.target.closest('[data-fav]');
    if (favBtn) {
      toggleFavorite(favBtn.dataset.fav);
      return;
    }
    const planBtn = event.target.closest('[data-plan]');
    if (planBtn) togglePlanned(planBtn.dataset.plan);
  });

  const clearRecentBtn = $('#clearRecentBtn');
  if (clearRecentBtn) {
    clearRecentBtn.addEventListener('click', () => {
      state.recent = [];
      save();
      renderAll();
      emitChange();
      toast('Recently viewed history cleared.', 'info');
    });
  }

  const profileForm = $('#profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = $('#profileNameInput').value.trim();
      const tagline = $('#profileTaglineInput').value.trim();
      const bio = $('#profileBioInput').value.trim();
      if (!name) {
        toast('Please enter a user name for your profile.', 'error');
        $('#profileNameInput').focus();
        return;
      }
      state.profile = {
        name,
        tagline: tagline || DEFAULT_PROFILE.tagline,
        bio: bio || DEFAULT_PROFILE.bio
      };
      save();
      renderAll();
      emitChange();
      toast('Profile saved. Wayfarer will greet you by name now.', 'success');
    });
  }

  const resetBtn = $('#profileResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.profile = Object.assign({}, DEFAULT_PROFILE);
      save();
      renderAll();
      emitChange();
      toast('Profile reset to the default.', 'info');
    });
  }

  /* Fade/slide sections in as they scroll into view (Week 3 UI/UX). */
  function initReveal() {
    const sections = W.$$('.reveal');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((s) => s.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach((s) => observer.observe(s));
  }

  /* Public API for app.js */
  window.Personal = {
    isFavorite,
    isPlanned,
    toggleFavorite,
    togglePlanned,
    recordView,
    heartButton,
    planButton,
    counts: () => ({
      favorites: state.favorites.length,
      planned: state.planned.length,
      recent: state.recent.length
    })
  };

  renderAll();
  initReveal();
})();
