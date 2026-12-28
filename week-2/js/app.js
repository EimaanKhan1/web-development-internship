/* Week 2 · Destination Exploration
   Search, category filter, sorting, card grid and a detail dialog with an image gallery. */
(function () {
  'use strict';

  const W = window.W;
  const { $, $$, esc, money, stars, bindDialog, initNav, toast } = W;
  const D = window.DATA;

  const state = { category: 'All', query: '', sort: 'popular' };

  const grid = $('#destGrid');
  const chipsBox = $('#categoryChips');
  const countLabel = $('#resultCount');
  const emptyState = $('#emptyState');
  const searchInput = $('#searchInput');
  const sortSelect = $('#sortSelect');
  const dialog = $('#detailDialog');
  const track = $('#galleryTrack');
  const dots = $('#galleryDots');
  const content = $('#detailContent');

  let current = null;
  let slideIndex = 0;
  const VIEWS = 3;

  /* ---------- filtering and sorting ---------- */

  function matches(item, query) {
    if (!query) return true;
    const haystack = [item.name, item.country, item.location, item.category, item.short, item.styles.join(' ')]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  }

  function visibleItems() {
    const query = state.query.trim().toLowerCase();
    const list = D.destinations.filter((item) =>
      (state.category === 'All' || item.category === state.category) && matches(item, query)
    );
    const sorters = {
      popular: (a, b) => b.popularity - a.popularity,
      rating: (a, b) => b.rating - a.rating,
      price: (a, b) => a.dailyCost - b.dailyCost,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    return list.sort(sorters[state.sort] || sorters.popular);
  }

  /* ---------- rendering ---------- */

  function renderChips() {
    const all = ['All', ...D.categories];
    chipsBox.innerHTML = all.map((name) => {
      const count = name === 'All'
        ? D.destinations.length
        : D.destinations.filter((d) => d.category === name).length;
      const active = name === state.category;
      return `<button type="button" class="chip${active ? ' is-active' : ''}" data-category="${esc(name)}" aria-pressed="${active}">`
        + `${esc(name)}<span class="count">${count}</span></button>`;
    }).join('');
  }

  function cardHTML(item) {
    return `
      <article class="card">
        <div class="card-media">
          <img src="${W.art(item, 0)}" alt="Illustration of ${esc(item.name)}" loading="lazy" width="800" height="600">
          <span class="tag">${esc(item.category)}</span>
        </div>
        <div class="card-body">
          <h3>${esc(item.name)}</h3>
          <p class="meta">${esc(item.location)} · ${esc(item.country)}</p>
          <p class="desc">${esc(item.short)}</p>
          <p class="rating">${stars(item.rating)} <strong>${item.rating.toFixed(1)}</strong></p>
          <div class="card-foot">
            <span class="price">${money(item.dailyCost)} <small>per day</small></span>
            <div class="card-actions">
              <button class="btn btn-small btn-primary" type="button" data-open="${esc(item.id)}">View details</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    const items = visibleItems();
    grid.innerHTML = items.map(cardHTML).join('');
    emptyState.hidden = items.length > 0;
    const total = D.destinations.length;
    countLabel.textContent = items.length === total
      ? `Showing all ${total} destinations`
      : `Showing ${items.length} of ${total} destinations`;
    renderChips();
  }

  /* ---------- detail dialog ---------- */

  function renderGallery(item) {
    track.innerHTML = Array.from({ length: VIEWS }, (_, i) => `
      <figure class="slide${i === 0 ? ' is-current' : ''}" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <img src="${W.art(item, i)}" alt="${esc(item.name)}, view ${i + 1} of ${VIEWS}">
      </figure>`).join('');
    dots.innerHTML = Array.from({ length: VIEWS }, (_, i) =>
      `<button class="dot${i === 0 ? ' is-current' : ''}" type="button" data-dot="${i}" aria-label="Show view ${i + 1}"></button>`
    ).join('');
    slideIndex = 0;
  }

  function showSlide(index) {
    slideIndex = (index + VIEWS) % VIEWS;
    $$('.slide', track).forEach((slide, i) => {
      slide.classList.toggle('is-current', i === slideIndex);
      slide.setAttribute('aria-hidden', String(i !== slideIndex));
    });
    $$('.dot', dots).forEach((dot, i) => {
      dot.classList.toggle('is-current', i === slideIndex);
      dot.setAttribute('aria-current', i === slideIndex ? 'true' : 'false');
    });
  }

  function renderDetail(item) {
    const facts = [
      ['Category', item.category],
      ['Best time', item.bestTime],
      ['Ideal stay', `${item.idealDays} days`],
      ['Typical trip', item.duration],
      ['Budget level', item.budget],
      ['Daily cost', `${money(item.dailyCost)} per person`]
    ];
    content.innerHTML = `
      <p class="eyebrow">${esc(item.category)} · ${esc(item.country)}</p>
      <h2 id="detailTitle">${esc(item.name)}</h2>
      <p class="meta">${esc(item.location)} · ${stars(item.rating)} <strong>${item.rating.toFixed(1)}</strong> rating</p>
      <p class="lead">${esc(item.description)}</p>

      <h4>Highlights</h4>
      <ul class="ticks">${item.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>

      <dl class="facts">
        ${facts.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
      </dl>

      <h4>Things to do</h4>
      <p class="meta">${item.activities.map(esc).join(' · ')}</p>

      <div class="btn-row" style="margin-top:1.6rem">
        <button class="btn btn-primary" type="button" id="ctaBtn">Add to my shortlist</button>
        <button class="btn btn-ghost" type="button" data-close>Keep browsing</button>
      </div>`;
  }

  function openDetail(id) {
    const item = D.findItem(id);
    if (!item) return;
    current = item;
    renderGallery(item);
    renderDetail(item);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    $('#ctaBtn', content).addEventListener('click', () => {
      toast(`${item.name} added to your shortlist.`, 'success');
    });
  }

  /* ---------- events ---------- */

  chipsBox.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-category]');
    if (!chip) return;
    state.category = chip.dataset.category;
    renderGrid();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderGrid();
  });

  $('#searchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    renderGrid();
    $('#explore').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderGrid();
  });

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-open]');
    if (button) openDetail(button.dataset.open);
  });

  $('#resetBtn').addEventListener('click', () => {
    state.category = 'All';
    state.query = '';
    searchInput.value = '';
    renderGrid();
  });

  $('#surpriseBtn').addEventListener('click', () => {
    const pool = visibleItems();
    const list = pool.length ? pool : D.destinations;
    const pick = list[Math.floor(Math.random() * list.length)];
    openDetail(pick.id);
  });

  $('#prevSlide').addEventListener('click', () => showSlide(slideIndex - 1));
  $('#nextSlide').addEventListener('click', () => showSlide(slideIndex + 1));
  dots.addEventListener('click', (event) => {
    const dot = event.target.closest('[data-dot]');
    if (dot) showSlide(Number(dot.dataset.dot));
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showSlide(slideIndex - 1);
    if (event.key === 'ArrowRight') showSlide(slideIndex + 1);
  });

  dialog.addEventListener('close', () => { current = null; });

  /* ---------- start ---------- */

  initNav();
  bindDialog(dialog);
  renderGrid();
})();
