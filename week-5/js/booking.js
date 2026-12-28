/* Week 5 · Travel Services & Booking Experience
   Browse/filter/search services, view details, validated booking form,
   dynamic price summary, confirmation with booking ID, localStorage bookings. */
(function () {
  'use strict';

  const W = window.W;
  const D = window.DATA;
  const SERVICE_FEE_RATE = 0.05;

  /* Extra services so every category is well represented (data.js ships 17). */
  const EXTRA_SERVICES = [
    { id: 'svc-kachura-resort', name: 'Kachura Lakeside Resort', category: 'Hotels', destinationId: 'skardu', location: 'Lower Kachura Lake, Skardu', rating: 4.6, price: 95,
      description: 'Garden rooms a short stroll from the lake shore, with mountain views, a trout restaurant and boat hire at the jetty.',
      facilities: ['Lake-view rooms', 'Trout restaurant', 'Boat hire', 'Garden seating', 'Free parking'],
      terms: 'Free cancellation up to 72 hours before arrival. Lake activities depend on weather.' },
    { id: 'svc-caldera-catamaran', name: 'Caldera Catamaran Transfer & Cruise', category: 'Transportation', destinationId: 'santorini', location: 'Athinios Port, Santorini', rating: 4.7, price: 68,
      description: 'A comfortable catamaran that doubles as island transfer and sunset cruise, with swimming stops at the hot springs.',
      facilities: ['Shaded deck seating', 'Swimming stops', 'Snorkel masks', 'Hotel pickup', 'Welcome drink'],
      terms: 'Sailings depend on sea conditions. Bring swimwear and a towel for the hot-spring stop.' },
    { id: 'svc-kyoto-heritage-tour', name: 'Kyoto Heritage Day Tour', category: 'Tour Packages', destinationId: 'kyoto', location: 'Central Kyoto, Japan', rating: 4.8, price: 145,
      description: 'A full day with a licensed guide: Fushimi Inari at opening time, Kinkaku-ji, Arashiyama bamboo grove and Gion at dusk.',
      facilities: ['Licensed local guide', 'All entry fees', 'Private minivan', 'Lunch included', 'Small group (max 8)'],
      terms: 'Meeting point is Kyoto Station. Comfortable walking shoes are essential.' },
    { id: 'svc-bali-temple-tour', name: 'Bali Temples & Terraces Tour', category: 'Tour Packages', destinationId: 'bali', location: 'Ubud, Bali', rating: 4.7, price: 79,
      description: 'Sunrise at the rice terraces, a water temple blessing ceremony and a coffee plantation tasting with a local driver-guide.',
      facilities: ['Driver-guide', 'Temple sarong provided', 'Coffee tasting', 'Bottled water', 'Hotel pickup'],
      terms: 'Modest dress is required inside temples. Sarongs are provided free of charge.' },
    { id: 'svc-kyoto-tea', name: 'Traditional Tea Ceremony', category: 'Activities', destinationId: 'kyoto', location: 'Higashiyama, Kyoto', rating: 4.9, price: 58,
      description: 'Whisk matcha with a tea master in a machiya townhouse and learn the quiet choreography of the ceremony.',
      facilities: ['Tea master host', 'Kimono rental option', 'Seasonal sweets', 'English explanation'],
      terms: 'Please arrive 10 minutes early. Photography is allowed after the ceremony.' },
    { id: 'svc-swat-river-cafe', name: 'Swat Riverbank Café', category: 'Restaurants', destinationId: 'swat', location: 'Kalam, Swat Valley', rating: 4.4, price: 16,
      description: 'Trout, chapli kebab and kehwa tea served on charpoys beside the jade-green Swat River.',
      facilities: ['Riverbank seating', 'Fresh trout', 'Family area', 'Takeaway available'],
      terms: 'Open daily 11 am to 10 pm. Seating is first come, first served.' },
    { id: 'svc-petra-cave-dining', name: 'Cave Restaurant Dinner, Petra', category: 'Restaurants', destinationId: 'petra', location: 'Wadi Musa, Petra', rating: 4.6, price: 64,
      description: 'Jordanian mezze, mansaf and mint tea inside a 2,000-year-old Nabataean tomb turned restaurant.',
      facilities: ['Historic cave setting', 'Traditional mezze', 'Live oud music', 'Vegetarian options'],
      terms: 'Reservations recommended for dinner. Smart-casual dress code.' }
  ];

  function allServices() {
    const base = (D.services || []).slice();
    const known = new Set(base.map((s) => s.id));
    EXTRA_SERVICES.forEach((s) => { if (!known.has(s.id)) base.push(s); });
    const counts = {};
    return base.map((s) => {
      const dest = (D.destinations || []).find((d) => d.id === s.destinationId);
      counts[s.destinationId] = (counts[s.destinationId] || 0) + 1;
      return Object.assign({}, s, {
        destinationName: dest ? dest.name : s.location,
        country: dest ? dest.country : '',
        photos: (s.photos && s.photos.length) ? s.photos : (dest ? dest.photos : []),
        photoOffset: (typeof s.photoOffset === 'number') ? s.photoOffset : counts[s.destinationId] - 1
      });
    });
  }

  const SERVICES = allServices();
  const byId = (id) => SERVICES.find((s) => s.id === id) || null;

  /* ---------- pure logic (tested) ---------- */

  function filterServices(services, filters) {
    const f = filters || {};
    const query = String(f.query || '').trim().toLowerCase();
    let list = services.filter((s) => {
      if (f.category && f.category !== 'All' && s.category !== f.category) return false;
      if (f.destinationId && f.destinationId !== 'All' && s.destinationId !== f.destinationId) return false;
      if (!query) return true;
      const haystack = [s.name, s.category, s.location, s.destinationName, s.country, s.description]
        .join(' ').toLowerCase();
      return haystack.includes(query);
    });
    const sorters = {
      recommended: (a, b) => (b.rating - a.rating) || (a.price - b.price),
      rating: (a, b) => b.rating - a.rating,
      'price-low': (a, b) => a.price - b.price,
      'price-high': (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    if (sorters[f.sort]) list = list.slice().sort(sorters[f.sort]);
    return list;
  }

  function calculatePrice(service, people) {
    const unit = service ? Number(service.price) || 0 : 0;
    const count = Math.max(0, Math.floor(Number(people) || 0));
    const subtotal = unit * count;
    const fee = Math.round(subtotal * SERVICE_FEE_RATE);
    return { unit, people: count, subtotal, fee, total: subtotal + fee };
  }

  function validateBooking(values, today) {
    const v = values || {};
    const errors = {};
    if (!String(v.name || '').trim()) errors.name = 'Please enter your full name.';
    else if (String(v.name).trim().length < 3) errors.name = 'Name looks too short — please enter your full name.';
    if (!String(v.email || '').trim()) errors.email = 'Please enter your email address.';
    else if (!W.isEmail(v.email)) errors.email = 'Please enter a valid email, e.g. you@example.com.';
    if (!String(v.phone || '').trim()) errors.phone = 'Please enter your phone number.';
    else if (!W.isPhone(v.phone)) errors.phone = 'Please enter a valid phone number (10–15 digits).';
    if (!v.serviceId || !byId(v.serviceId)) errors.service = 'Please choose a service to book.';
    if (!v.date) errors.date = 'Please choose a booking date.';
    else if (today && v.date < today) errors.date = 'Booking date cannot be in the past.';
    const people = Number(v.people);
    if (!people || people < 1) errors.people = 'At least 1 person is required.';
    else if (people > 50) errors.people = 'For groups over 50, please contact us directly.';
    return errors;
  }

  function generateBookingId(existingIds) {
    const used = new Set(existingIds || []);
    let max = 124;
    used.forEach((id) => {
      const m = /^TRV-(\d+)$/.exec(String(id));
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    let n = max + 1;
    let id = 'TRV-' + String(n).padStart(5, '0');
    while (used.has(id)) { n += 1; id = 'TRV-' + String(n).padStart(5, '0'); }
    return id;
  }

  window.BookingLogic = {
    SERVICES, EXTRA_SERVICES, allServices, byId,
    filterServices, calculatePrice, validateBooking, generateBookingId,
    SERVICE_FEE_RATE
  };

  /* ---------- page wiring (skipped in tests without a DOM) ---------- */
  if (typeof document === 'undefined' || !document.querySelector || !document.querySelector('#serviceGrid')) return;

  const { $, $$, esc, money, stars, toast, store, fieldError, clearErrors, initNav, bindDialog } = W;

  const state = { category: 'All', query: '', destinationId: 'All', sort: 'recommended' };
  let bookings = store.get('bookings', []);
  if (!Array.isArray(bookings)) bookings = [];
  let current = null;
  let slideIndex = 0;

  const grid = $('#serviceGrid');
  const chipsBox = $('#categoryChips');
  const searchInput = $('#serviceSearch');
  const destFilter = $('#destinationFilter');
  const sortSelect = $('#sortSelect');
  const dialog = $('#detailDialog');
  const form = $('#bookingForm');
  const fields = {
    name: $('#bkName'), email: $('#bkEmail'), phone: $('#bkPhone'),
    service: $('#bkService'), date: $('#bkDate'), people: $('#bkPeople'),
    request: $('#bkRequest')
  };

  function setStep(n) {
    $$('#stepIndicator li').forEach((li) => {
      const step = Number(li.dataset.step);
      li.classList.toggle('is-active', step === n);
      li.classList.toggle('is-done', step < n);
    });
  }

  function photoOf(service, variant) {
    if (!service.photos || !service.photos.length) return '';
    const v = variant || 0;
    return service.photos[(v + (service.photoOffset || 0)) % service.photos.length];
  }

  function renderChips() {
    const cats = ['All'].concat(D.serviceCategories || []);
    chipsBox.innerHTML = cats.map((name) => {
      const count = name === 'All' ? SERVICES.length : SERVICES.filter((s) => s.category === name).length;
      const active = name === state.category;
      return `<button type="button" class="chip${active ? ' is-active' : ''}" data-category="${esc(name)}" aria-pressed="${active}">${esc(name)}<span class="count">${count}</span></button>`;
    }).join('');
  }

  function cardHTML(s) {
    return `
      <article class="card service-card">
        <div class="card-media">
          <img src="${esc(photoOf(s, 0))}" alt="${esc(s.name)}" loading="lazy" width="800" height="600">
          <span class="tag">${esc(s.category)}</span>
          <span class="price-badge">${money(s.price)}<small> / person</small></span>
        </div>
        <div class="card-body">
          <h3>${esc(s.name)}</h3>
          <p class="meta">📍 ${esc(s.location)}</p>
          <p class="rating">${stars(s.rating)} <strong>${s.rating.toFixed(1)}</strong></p>
          <p class="desc">${esc(s.description)}</p>
          <div class="card-actions">
            <button class="btn btn-outline" type="button" data-details="${esc(s.id)}">View Details</button>
            <button class="btn btn-gold" type="button" data-book="${esc(s.id)}">Book Now</button>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    const items = filterServices(SERVICES, state);
    grid.innerHTML = items.map(cardHTML).join('');
    $('#emptyState').hidden = items.length > 0;
    $('#resultCount').textContent = items.length === SERVICES.length
      ? `Showing all ${SERVICES.length} services`
      : `Showing ${items.length} of ${SERVICES.length} services`;
    renderChips();
  }

  /* ---------- details dialog ---------- */

  function renderGallery(service) {
    const track = $('#galleryTrack');
    const dots = $('#galleryDots');
    const views = Math.min(3, service.photos.length || 1);
    track.innerHTML = Array.from({ length: views }, (_, i) => `
      <figure class="slide${i === 0 ? ' is-current' : ''}" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <img src="${esc(photoOf(service, i))}" alt="${esc(service.name)}, view ${i + 1} of ${views}">
      </figure>`).join('');
    dots.innerHTML = Array.from({ length: views }, (_, i) =>
      `<button class="dot${i === 0 ? ' is-current' : ''}" type="button" data-dot="${i}" aria-label="Show view ${i + 1}"></button>`).join('');
    slideIndex = 0;
    dialog.dataset.views = String(views);
  }

  function showSlide(index) {
    const views = Number(dialog.dataset.views || 1);
    slideIndex = ((index % views) + views) % views;
    $$('.slide', $('#galleryTrack')).forEach((slide, i) => {
      slide.classList.toggle('is-current', i === slideIndex);
      slide.setAttribute('aria-hidden', String(i !== slideIndex));
    });
    $$('.dot', $('#galleryDots')).forEach((dot, i) => {
      dot.classList.toggle('is-current', i === slideIndex);
    });
  }

  function openDetails(id) {
    const s = byId(id);
    if (!s) return;
    current = s;
    renderGallery(s);
    $('#detailContent').innerHTML = `
      <p class="eyebrow">${esc(s.category)} · ${esc(s.destinationName)}</p>
      <h2 id="detailTitle">${esc(s.name)}</h2>
      <p class="meta">📍 ${esc(s.location)} · ${stars(s.rating)} <strong>${s.rating.toFixed(1)}</strong> rating</p>
      <p class="lead">${esc(s.description)}</p>
      <h4>Facilities &amp; features</h4>
      <ul class="ticks">${(s.facilities || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <h4>Terms &amp; important information</h4>
      <p class="meta">${esc(s.terms || 'Free cancellation up to 48 hours before the booking date.')}</p>
      <div class="detail-price">
        <span class="price">${money(s.price)} <small>per person</small></span>
        <span class="meta">+ 5% service fee at booking</span>
      </div>
      <div class="btn-row">
        <button class="btn btn-gold btn-large" type="button" data-book="${esc(s.id)}">Book Now</button>
        <button class="btn btn-outline" type="button" data-close>Keep browsing</button>
      </div>`;
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else dialog.setAttribute('open', '');
    setStep(2);
  }

  /* ---------- booking form + summary ---------- */

  function formValues() {
    return {
      name: fields.name.value, email: fields.email.value, phone: fields.phone.value,
      serviceId: fields.service.value, date: fields.date.value,
      people: Number(fields.people.value), request: fields.request.value
    };
  }

  function summaryHTML(values, statusText) {
    const service = byId(values.serviceId);
    const price = calculatePrice(service, values.people || 0);
    const rows = [
      ['Customer', values.name && values.name.trim() ? esc(values.name.trim()) : '<span class="muted">Your name</span>'],
      ['Service', service ? esc(service.name) : '<span class="muted">Choose a service</span>'],
      ['Location', service ? esc(service.location) : '—'],
      ['Date', values.date ? esc(W.formatDate(values.date)) : '<span class="muted">Choose a date</span>'],
      ['People', values.people ? String(values.people) : '—'],
      ['Price per person', service ? money(price.unit) : '—'],
      ['Subtotal', service && values.people ? money(price.subtotal) : '—'],
      ['Service fee (5%)', service && values.people ? money(price.fee) : '—']
    ];
    return `
      <dl class="summary-rows">
        ${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        <div class="summary-total"><dt>Total amount</dt><dd>${service && values.people ? money(price.total) : '—'}</dd></div>
        <div><dt>Booking status</dt><dd><span class="status-pill">${esc(statusText)}</span></dd></div>
      </dl>
      <p class="meta">No payment is taken now. The provider confirms availability first.</p>`;
  }

  function renderSummary() {
    const values = formValues();
    const errors = validateBooking(values, W.todayISO());
    const ready = Object.keys(errors).length === 0;
    $('#summaryBody').innerHTML = summaryHTML(values, ready ? 'Ready to submit' : 'Awaiting details');
  }

  function selectService(id, scroll) {
    if (!byId(id)) return;
    fields.service.value = id;
    renderSummary();
    setStep(3);
    if (scroll) $('#booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderBookings() {
    const list = $('#bookingList');
    const active = bookings.filter((b) => b.status !== 'Cancelled').length;
    const badge = $('#bookingCount');
    badge.hidden = active === 0;
    badge.textContent = String(active);
    if (!bookings.length) {
      list.innerHTML = `<div class="empty-state"><h3>No bookings yet.</h3>
        <p>Browse the services above and tap <strong>Book Now</strong> — your requests will appear here.</p>
        <a class="btn btn-gold" href="#services">Browse services</a></div>`;
      return;
    }
    list.innerHTML = '<div class="booking-grid">' + bookings.map((b) => {
      const s = byId(b.serviceId);
      return `<article class="booking-card${b.status === 'Cancelled' ? ' is-cancelled' : ''}">
        <div class="booking-card-head">
          <strong>${esc(b.id)}</strong>
          <span class="status-pill${b.status === 'Cancelled' ? ' is-cancelled' : ''}">${esc(b.status)}</span>
        </div>
        <h3>${esc(s ? s.name : b.serviceName)}</h3>
        <p class="meta">📍 ${esc(s ? s.location : '')}</p>
        <dl class="summary-rows compact">
          <div><dt>Customer</dt><dd>${esc(b.name)}</dd></div>
          <div><dt>Date</dt><dd>${esc(W.formatDate(b.date))}</dd></div>
          <div><dt>People</dt><dd>${b.people}</dd></div>
          <div><dt>Total</dt><dd>${money(b.total)}</dd></div>
        </dl>
        ${b.status !== 'Cancelled'
          ? `<button class="btn btn-outline danger" type="button" data-cancel="${esc(b.id)}">Cancel booking</button>`
          : '<p class="meta">This request was cancelled.</p>'}
      </article>`;
    }).join('') + '</div>';
  }

  function showConfirmation(booking) {
    const s = byId(booking.serviceId);
    const box = $('#confirmation');
    box.hidden = false;
    box.innerHTML = `
      <div class="confirmation-card" role="status">
        <div class="confirmation-icon" aria-hidden="true">✓</div>
        <p class="eyebrow">Booking confirmed</p>
        <h3>Booking Request Submitted Successfully</h3>
        <p class="booking-id">Booking ID: <strong>${esc(booking.id)}</strong></p>
        <p>Thank you, ${esc(booking.name)}. Your request for <strong>${esc(s ? s.name : booking.serviceName)}</strong>
           on <strong>${esc(W.formatDate(booking.date))}</strong> for <strong>${booking.people}</strong>
           ${booking.people === 1 ? 'person' : 'people'} has been received.
           Total amount: <strong>${money(booking.total)}</strong> — payable after the provider confirms availability.
           A confirmation would normally be sent to ${esc(booking.email)}.</p>
        <div class="btn-row">
          <a class="btn btn-gold" href="#my-bookings">View my bookings</a>
          <button class="btn btn-outline" type="button" id="bookAnother">Book another service</button>
        </div>
      </div>`;
    setStep(4);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const again = $('#bookAnother');
    if (again) again.addEventListener('click', () => {
      box.hidden = true;
      setStep(1);
      $('#services').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- events ---------- */

  chipsBox.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-category]');
    if (!chip) return;
    state.category = chip.dataset.category;
    renderGrid();
  });
  searchInput.addEventListener('input', () => { state.query = searchInput.value; renderGrid(); });
  destFilter.addEventListener('change', () => { state.destinationId = destFilter.value; renderGrid(); });
  sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; renderGrid(); });
  $('#resetFilters').addEventListener('click', () => {
    state.category = 'All'; state.query = ''; state.destinationId = 'All'; state.sort = 'recommended';
    searchInput.value = ''; destFilter.value = 'All'; sortSelect.value = 'recommended';
    renderGrid();
  });

  document.addEventListener('click', (e) => {
    const detailsBtn = e.target.closest('[data-details]');
    if (detailsBtn) { openDetails(detailsBtn.dataset.details); return; }
    const bookBtn = e.target.closest('[data-book]');
    if (bookBtn) {
      if (dialog.open) dialog.close();
      selectService(bookBtn.dataset.book, true);
      toast(`${byId(bookBtn.dataset.book).name} selected — complete the booking form.`, 'info');
      return;
    }
    const cancelBtn = e.target.closest('[data-cancel]');
    if (cancelBtn) {
      const booking = bookings.find((b) => b.id === cancelBtn.dataset.cancel);
      if (booking && window.confirm(`Cancel booking ${booking.id}?`)) {
        booking.status = 'Cancelled';
        store.set('bookings', bookings);
        renderBookings();
        toast(`Booking ${booking.id} cancelled.`, 'info');
      }
    }
  });

  $('#prevSlide').addEventListener('click', () => showSlide(slideIndex - 1));
  $('#nextSlide').addEventListener('click', () => showSlide(slideIndex + 1));
  $('#galleryDots').addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot]');
    if (dot) showSlide(Number(dot.dataset.dot));
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showSlide(slideIndex - 1);
    if (e.key === 'ArrowRight') showSlide(slideIndex + 1);
  });

  ['input', 'change'].forEach((evt) => form.addEventListener(evt, renderSummary));
  $('#peopleMinus').addEventListener('click', () => {
    fields.people.value = Math.max(1, (Number(fields.people.value) || 1) - 1);
    renderSummary();
  });
  $('#peoplePlus').addEventListener('click', () => {
    fields.people.value = Math.min(50, (Number(fields.people.value) || 1) + 1);
    renderSummary();
  });
  $('#clearForm').addEventListener('click', () => {
    form.reset();
    fields.people.value = '2';
    clearErrors(form);
    $('#confirmation').hidden = true;
    setStep(1);
    renderSummary();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const values = formValues();
    const errors = validateBooking(values, W.todayISO());
    fieldError(fields.name, errors.name);
    fieldError(fields.email, errors.email);
    fieldError(fields.phone, errors.phone);
    fieldError(fields.service, errors.service);
    fieldError(fields.date, errors.date);
    fieldError(fields.people, errors.people);
    if (Object.keys(errors).length) {
      const first = form.querySelector('.is-invalid');
      if (first) first.focus();
      toast('Please fix the highlighted fields and try again.', 'error');
      return;
    }
    const service = byId(values.serviceId);
    const price = calculatePrice(service, values.people);
    const booking = {
      id: generateBookingId(bookings.map((b) => b.id)),
      serviceId: service.id, serviceName: service.name,
      name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(),
      date: values.date, people: values.people, request: values.request.trim(),
      unitPrice: price.unit, subtotal: price.subtotal, fee: price.fee, total: price.total,
      status: 'Request submitted', createdAt: new Date().toISOString()
    };
    bookings.unshift(booking);
    store.set('bookings', bookings);
    renderBookings();
    $('#summaryBody').innerHTML = summaryHTML(values, 'Request submitted · ' + booking.id);
    showConfirmation(booking);
    toast(`Booking ${booking.id} submitted successfully.`, 'success');
  });

  /* ---------- start ---------- */

  (D.destinations || []).forEach((d) => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.name}, ${d.country}`;
    destFilter.appendChild(opt);
  });

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Choose a service…';
  fields.service.appendChild(placeholder);
  (D.serviceCategories || []).forEach((cat) => {
    const group = document.createElement('optgroup');
    group.label = cat;
    SERVICES.filter((s) => s.category === cat).forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.name} — ${money(s.price)}/person`;
      group.appendChild(opt);
    });
    fields.service.appendChild(group);
  });

  fields.date.min = W.todayISO();
  $('#statServices').textContent = String(SERVICES.length);
  initNav();
  bindDialog(dialog);
  renderGrid();
  renderSummary();
  renderBookings();
})();
