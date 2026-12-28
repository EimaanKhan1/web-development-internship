/* Week 4 · Smart Trip Planner
   Create trips, organize activities day by day, live summary + budget.
   Trips persist in localStorage (wayfarer:trips / wayfarer:activeTripId). */
(function () {
  'use strict';

  const W = window.W;
  const D = window.DATA;
  const { $, esc, money, toast, store, uid, todayISO, addDays, daysBetween, formatDate, formatDay, fieldError, clearErrors, initNav } = W;

  const CATEGORIES = D.activityCategories || ['Sightseeing', 'Food', 'Adventure', 'Shopping', 'Culture', 'Entertainment'];
  const MAX_DAYS = 60;

  /* ---------------- pure logic (also used by tests) ---------------- */

  function tripDays(trip) {
    return Math.max(1, daysBetween(trip.startDate, trip.endDate) + 1);
  }

  function tripStatus(trip, today) {
    const t = today || todayISO();
    if (trip.endDate < t) return 'Completed';
    if (trip.startDate <= t && t <= trip.endDate) return 'Ongoing';
    return 'Upcoming';
  }

  function destinationOf(trip) {
    return D.destinations.find((d) => d.id === trip.destinationId) || null;
  }

  function estimatedBudget(trip) {
    const dest = destinationOf(trip);
    if (!dest) return null;
    return dest.dailyCost * tripDays(trip) * trip.travelers;
  }

  function validateTrip(values) {
    const errors = {};
    if (!String(values.name || '').trim()) errors.tripName = 'Please enter a trip name.';
    if (!values.destinationId) errors.destination = 'Please choose a destination.';
    if (values.destinationId === 'custom' && !String(values.customDestination || '').trim()) {
      errors.customDestination = 'Please type your custom destination.';
    }
    if (!values.startDate) errors.startDate = 'Please choose a starting date.';
    if (!values.endDate) errors.endDate = 'Please choose an ending date.';
    if (values.startDate && values.endDate) {
      if (values.endDate < values.startDate) {
        errors.endDate = 'Ending date must be on or after the starting date.';
      } else if (daysBetween(values.startDate, values.endDate) + 1 > MAX_DAYS) {
        errors.endDate = `Trips can be at most ${MAX_DAYS} days in this planner.`;
      }
    }
    const travelers = Number(values.travelers);
    if (!Number.isInteger(travelers) || travelers < 1) {
      errors.travelers = 'Number of travelers must be at least 1.';
    } else if (travelers > 50) {
      errors.travelers = 'Number of travelers can be at most 50.';
    }
    return errors;
  }

  function validateActivity(values, dayCount) {
    const errors = {};
    if (!String(values.name || '').trim()) errors.activityName = 'Please enter an activity name.';
    const day = Number(values.dayIndex);
    if (!Number.isInteger(day) || day < 0 || day >= dayCount) errors.activityDay = 'Please choose a valid day.';
    if (!CATEGORIES.includes(values.category)) errors.activityCategory = 'Please choose a category.';
    if (values.time && !/^\d{2}:\d{2}$/.test(values.time)) errors.activityTime = 'Please enter a valid time.';
    return errors;
  }

  function activitiesForDay(trip, dayIndex) {
    return trip.activities
      .filter((a) => a.dayIndex === dayIndex)
      .sort((a, b) => String(a.time || '99:99').localeCompare(String(b.time || '99:99')));
  }

  function summaryText(trip) {
    const lines = [
      `${trip.name} — ${trip.destinationName}`,
      `Dates: ${formatDate(trip.startDate)} to ${formatDate(trip.endDate)} (${tripDays(trip)} days)`,
      `Travelers: ${trip.travelers} · Activities: ${trip.activities.length} · Status: ${tripStatus(trip)}`
    ];
    const budget = estimatedBudget(trip);
    if (budget !== null) lines.push(`Estimated budget: ${money(budget)}`);
    if (trip.description) lines.push(trip.description);
    for (let i = 0; i < tripDays(trip); i += 1) {
      lines.push('', `Day ${i + 1} — ${formatDay(addDays(trip.startDate, i))}`);
      const acts = activitiesForDay(trip, i);
      if (!acts.length) lines.push('  (no activities yet)');
      acts.forEach((a) => lines.push(`  ${a.time || '--:--'} ${a.name}${a.location ? ' @ ' + a.location : ''} [${a.category}]`));
    }
    return lines.join('\n');
  }

  window.PlannerLogic = { tripDays, tripStatus, estimatedBudget, validateTrip, validateActivity, activitiesForDay, summaryText, CATEGORIES };

  /* ---------------- state ---------------- */

  let trips = store.get('trips', []);
  if (!Array.isArray(trips)) trips = [];
  let activeTripId = store.get('activeTripId', null);
  let editingTripId = null;

  const activeTrip = () => trips.find((t) => t.id === activeTripId) || null;

  function save() {
    store.set('trips', trips);
    store.set('activeTripId', activeTripId);
  }

  /* ---------------- DOM refs ---------------- */

  const form = $('#tripForm');
  const els = {
    tripName: $('#tripName'), destination: $('#destination'),
    customWrap: $('#customDestinationWrap'), customDestination: $('#customDestination'),
    startDate: $('#startDate'), endDate: $('#endDate'), travelers: $('#travelers'),
    description: $('#description'), calc: $('#tripCalc'),
    formTitle: $('#tripFormTitle'), submitBtn: $('#tripSubmitBtn'), cancelEditBtn: $('#tripCancelEditBtn'),
    destPhoto: $('#destPhoto'), destCategory: $('#destCategory'), destName: $('#destName'),
    destMeta: $('#destMeta'), destShort: $('#destShort'), destCost: $('#destCost'),
    destIdeal: $('#destIdeal'), destBest: $('#destBest'), destRating: $('#destRating'),
    tripList: $('#tripList'), tripListEmpty: $('#tripListEmpty'), tripCount: $('#tripCount'),
    plannerEmpty: $('#plannerEmpty'), workspace: $('#tripWorkspace'),
    itinerary: $('#itinerary'),
    activityForm: $('#activityForm'), activityFormTitle: $('#activityFormTitle'),
    activityId: $('#activityId'), activityDay: $('#activityDay'), activityTime: $('#activityTime'),
    activityCategory: $('#activityCategory'), activityName: $('#activityName'),
    activityLocation: $('#activityLocation'), activityDescription: $('#activityDescription'),
    activitySubmitBtn: $('#activitySubmitBtn'),
    summaryEmpty: $('#summaryEmpty'), summaryCard: $('#summaryCard')
  };

  /* ---------------- destination picker ---------------- */

  function fillDestinationSelect() {
    els.destination.innerHTML =
      '<option value="">Choose a destination…</option>' +
      D.destinations.map((d) => `<option value="${esc(d.id)}">${esc(d.name)}, ${esc(d.country)}</option>`).join('') +
      '<option value="custom">Custom destination…</option>';
    els.activityCategory.innerHTML = CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  }

  function selectedDestination() {
    return D.destinations.find((d) => d.id === els.destination.value) || null;
  }

  function renderDestinationPreview() {
    const dest = selectedDestination();
    els.customWrap.hidden = els.destination.value !== 'custom';
    if (!dest) {
      els.destPhoto.removeAttribute('src');
      els.destPhoto.alt = '';
      els.destCategory.textContent = 'Destination';
      els.destName.textContent = els.destination.value === 'custom' ? 'Your custom destination' : 'Pick a destination';
      els.destMeta.textContent = '';
      els.destShort.textContent = els.destination.value === 'custom'
        ? 'Type the place name in the form. Budget estimate is available for the 10 Wayfarer destinations.'
        : 'Choose one of the 10 Wayfarer destinations to preview it here.';
      els.destCost.textContent = els.destIdeal.textContent = els.destBest.textContent = els.destRating.textContent = '—';
      return;
    }
    els.destPhoto.src = dest.photos && dest.photos[0] ? dest.photos[0] : '';
    els.destPhoto.alt = dest.name + ', ' + dest.country;
    els.destCategory.textContent = dest.category;
    els.destName.textContent = dest.name;
    els.destMeta.textContent = `${dest.location} · ${dest.country}`;
    els.destShort.textContent = dest.short;
    els.destCost.textContent = money(dest.dailyCost) + ' / day';
    els.destIdeal.textContent = dest.idealDays + ' days';
    els.destBest.textContent = dest.bestTime;
    els.destRating.textContent = dest.rating.toFixed(1) + ' ★';
  }

  function formValues() {
    return {
      name: els.tripName.value,
      destinationId: els.destination.value,
      customDestination: els.customDestination.value,
      startDate: els.startDate.value,
      endDate: els.endDate.value,
      travelers: els.travelers.value,
      description: els.description.value
    };
  }

  function renderCalcPreview() {
    const v = formValues();
    if (!v.startDate || !v.endDate || v.endDate < v.startDate) {
      els.calc.textContent = 'Pick your dates to see the trip length and estimated budget.';
      return;
    }
    const days = daysBetween(v.startDate, v.endDate) + 1;
    const dest = selectedDestination();
    const travelers = Math.max(1, Number(v.travelers) || 1);
    els.calc.textContent = dest
      ? `${days} day${days === 1 ? '' : 's'} · ${travelers} traveler${travelers === 1 ? '' : 's'} · estimated budget ${money(dest.dailyCost * days * travelers)} (${money(dest.dailyCost)}/day)`
      : `${days} day${days === 1 ? '' : 's'} · ${travelers} traveler${travelers === 1 ? '' : 's'}`;
  }

  /* ---------------- trip CRUD ---------------- */

  function resetForm() {
    editingTripId = null;
    form.reset();
    els.travelers.value = 2;
    els.startDate.value = addDays(todayISO(), 7);
    els.endDate.value = addDays(todayISO(), 9);
    els.formTitle.textContent = 'New trip';
    els.submitBtn.textContent = 'Create trip';
    els.cancelEditBtn.hidden = true;
    clearErrors(form);
    renderDestinationPreview();
    renderCalcPreview();
  }

  function submitTrip(event) {
    event.preventDefault();
    const v = formValues();
    const errors = validateTrip(v);
    clearErrors(form);
    Object.entries(errors).forEach(([id, message]) => {
      const input = document.getElementById(id);
      if (input) fieldError(input, message);
    });
    if (Object.keys(errors).length) {
      toast('Please fix the highlighted fields.', 'error');
      const first = form.querySelector('.is-invalid');
      if (first) first.focus();
      return;
    }
    const dest = selectedDestination();
    const data = {
      name: v.name.trim(),
      destinationId: v.destinationId,
      destinationName: dest ? `${dest.name}, ${dest.country}` : v.customDestination.trim(),
      startDate: v.startDate,
      endDate: v.endDate,
      travelers: Number(v.travelers),
      description: v.description.trim()
    };
    if (editingTripId) {
      const trip = trips.find((t) => t.id === editingTripId);
      if (trip) {
        Object.assign(trip, data);
        const days = tripDays(trip);
        trip.activities = trip.activities.filter((a) => a.dayIndex < days);
        toast(`Trip “${trip.name}” updated.`, 'success');
      }
    } else {
      const trip = Object.assign({ id: uid('trip'), activities: [] }, data);
      trips.unshift(trip);
      activeTripId = trip.id;
      toast(`Trip “${trip.name}” created — now add activities to each day.`, 'success');
    }
    save();
    resetForm();
    renderAll();
    const planner = $('#planner');
    if (planner && planner.scrollIntoView) planner.scrollIntoView({ behavior: 'smooth' });
  }

  function editTrip(trip) {
    editingTripId = trip.id;
    els.tripName.value = trip.name;
    els.destination.value = trip.destinationId;
    els.customDestination.value = trip.destinationId === 'custom' ? trip.destinationName : '';
    els.startDate.value = trip.startDate;
    els.endDate.value = trip.endDate;
    els.travelers.value = trip.travelers;
    els.description.value = trip.description || '';
    els.formTitle.textContent = 'Edit trip';
    els.submitBtn.textContent = 'Save changes';
    els.cancelEditBtn.hidden = false;
    clearErrors(form);
    renderDestinationPreview();
    renderCalcPreview();
    $('#create').scrollIntoView({ behavior: 'smooth' });
    els.tripName.focus();
  }

  function deleteTrip(trip) {
    if (!window.confirm(`Delete trip “${trip.name}” and its itinerary?`)) return;
    trips = trips.filter((t) => t.id !== trip.id);
    if (activeTripId === trip.id) activeTripId = trips.length ? trips[0].id : null;
    save();
    renderAll();
    toast(`Trip “${trip.name}” deleted.`, 'info');
  }

  function addDay() {
    const trip = activeTrip();
    if (!trip) return;
    if (tripDays(trip) >= MAX_DAYS) { toast(`Trips can be at most ${MAX_DAYS} days.`, 'error'); return; }
    trip.endDate = addDays(trip.endDate, 1);
    save();
    renderAll();
    toast(`Day ${tripDays(trip)} added — trip now ends ${formatDate(trip.endDate)}.`, 'success');
  }

  /* ---------------- sample trip ---------------- */

  function loadSample() {
    const start = addDays(todayISO(), 14);
    const sample = {
      id: uid('trip'),
      name: 'Hunza summer escape',
      destinationId: 'hunza',
      destinationName: 'Hunza Valley, Pakistan',
      startDate: start,
      endDate: addDays(start, 2),
      travelers: 2,
      description: 'Three slow days among apricot terraces, turquoise lakes and old forts.',
      activities: [
        { id: uid('act'), dayIndex: 0, time: '09:00', name: 'Arrive in Karimabad & check in', location: 'Karimabad', category: 'Sightseeing', description: 'Settle in, then walk the old town lanes.' },
        { id: uid('act'), dayIndex: 0, time: '13:00', name: 'Visit Baltit Fort', location: 'Baltit Fort, Karimabad', category: 'Culture', description: 'Guided tour of the 700-year-old fort.' },
        { id: uid('act'), dayIndex: 0, time: '19:30', name: 'Dinner with mountain views', location: 'Karimabad bazaar', category: 'Food', description: 'Try chapshuro and apricot soup.' },
        { id: uid('act'), dayIndex: 1, time: '08:30', name: 'Boat ride on Attabad Lake', location: 'Attabad Lake', category: 'Adventure', description: 'Turquoise water, tunnels and shoreline tea.' },
        { id: uid('act'), dayIndex: 1, time: '15:00', name: 'Passu Cones viewpoint', location: 'Passu, Gojal', category: 'Sightseeing', description: 'Sunrise/sunset photography spot.' },
        { id: uid('act'), dayIndex: 1, time: '18:00', name: 'Souvenir shopping', location: 'Karimabad bazaar', category: 'Shopping', description: 'Dry fruits, shawls and gemstones.' },
        { id: uid('act'), dayIndex: 2, time: '07:00', name: 'Sunrise over Rakaposhi', location: 'Duikar viewpoint', category: 'Entertainment', description: 'Golden light on the peaks, then breakfast.' },
        { id: uid('act'), dayIndex: 2, time: '11:00', name: 'Apricot orchard walk', location: 'Altit village', category: 'Culture', description: 'Village homestay tea before departure.' }
      ]
    };
    trips.unshift(sample);
    activeTripId = sample.id;
    save();
    renderAll();
    toast('Sample Hunza trip loaded — edit anything you like.', 'success');
    $('#planner').scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------------- activities ---------------- */

  function openActivityForm(dayIndex, activity) {
    const trip = activeTrip();
    if (!trip) return;
    els.activityDay.innerHTML = Array.from({ length: tripDays(trip) }, (_, i) =>
      `<option value="${i}">Day ${i + 1} — ${esc(formatDay(addDays(trip.startDate, i)))}</option>`).join('');
    els.activityForm.hidden = false;
    clearErrors(els.activityForm);
    if (activity) {
      els.activityFormTitle.textContent = 'Edit activity';
      els.activitySubmitBtn.textContent = 'Save changes';
      els.activityId.value = activity.id;
      els.activityDay.value = activity.dayIndex;
      els.activityTime.value = activity.time || '09:00';
      els.activityCategory.value = activity.category;
      els.activityName.value = activity.name;
      els.activityLocation.value = activity.location || '';
      els.activityDescription.value = activity.description || '';
    } else {
      els.activityFormTitle.textContent = 'Add activity';
      els.activitySubmitBtn.textContent = 'Save activity';
      els.activityId.value = '';
      els.activityDay.value = dayIndex;
      els.activityTime.value = '09:00';
      els.activityName.value = '';
      els.activityLocation.value = '';
      els.activityDescription.value = '';
    }
    els.activityForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    els.activityName.focus();
  }

  function submitActivity(event) {
    event.preventDefault();
    const trip = activeTrip();
    if (!trip) return;
    const values = {
      name: els.activityName.value,
      dayIndex: els.activityDay.value,
      category: els.activityCategory.value,
      time: els.activityTime.value
    };
    const errors = validateActivity(values, tripDays(trip));
    clearErrors(els.activityForm);
    Object.entries(errors).forEach(([id, message]) => {
      const input = document.getElementById(id);
      if (input) fieldError(input, message);
    });
    if (Object.keys(errors).length) { toast('Please fix the highlighted fields.', 'error'); return; }

    const data = {
      dayIndex: Number(values.dayIndex),
      time: values.time,
      category: values.category,
      name: values.name.trim(),
      location: els.activityLocation.value.trim(),
      description: els.activityDescription.value.trim()
    };
    if (els.activityId.value) {
      const act = trip.activities.find((a) => a.id === els.activityId.value);
      if (act) Object.assign(act, data);
      toast(`Activity “${data.name}” updated.`, 'success');
    } else {
      trip.activities.push(Object.assign({ id: uid('act') }, data));
      toast(`Activity “${data.name}” added to Day ${data.dayIndex + 1}.`, 'success');
    }
    els.activityForm.hidden = true;
    save();
    renderAll();
  }

  function deleteActivity(activity) {
    const trip = activeTrip();
    if (!trip) return;
    if (!window.confirm(`Remove “${activity.name}” from Day ${activity.dayIndex + 1}?`)) return;
    trip.activities = trip.activities.filter((a) => a.id !== activity.id);
    save();
    renderAll();
    toast(`Activity “${activity.name}” removed.`, 'info');
  }

  /* ---------------- rendering ---------------- */

  function photoFor(trip) {
    const dest = destinationOf(trip);
    return dest && dest.photos && dest.photos[0] ? dest.photos[0] : '';
  }

  function renderTripList() {
    els.tripCount.textContent = trips.length ? `${trips.length} saved trip${trips.length === 1 ? '' : 's'}` : '';
    els.tripListEmpty.hidden = trips.length > 0;
    els.tripList.innerHTML = trips.map((trip) => `
      <button type="button" class="trip-card${trip.id === activeTripId ? ' is-active' : ''}" data-trip="${esc(trip.id)}" aria-pressed="${trip.id === activeTripId}">
        ${photoFor(trip) ? `<img src="${esc(photoFor(trip))}" alt="${esc(trip.destinationName)}" loading="lazy">` : ''}
        <span class="trip-card-body">
          <span class="status-pill ${tripStatus(trip).toLowerCase()}">${tripStatus(trip)}</span>
          <h3>${esc(trip.name)}</h3>
          <span class="meta">${esc(trip.destinationName)}<br>
          ${esc(formatDate(trip.startDate))} → ${esc(formatDate(trip.endDate))} · ${tripDays(trip)} days · ${trip.travelers} travelers · ${trip.activities.length} activities</span>
        </span>
      </button>`).join('');
  }

  function activityCardHTML(a) {
    return `
      <article class="activity-card">
        <div class="activity-time">${esc(a.time || '--:--')}</div>
        <div>
          <span class="cat-chip cat-${esc(a.category.toLowerCase())}">${esc(a.category)}</span>
          <h4>${esc(a.name)}</h4>
          ${a.location ? `<p class="meta">📍 ${esc(a.location)}</p>` : ''}
          ${a.description ? `<p>${esc(a.description)}</p>` : ''}
        </div>
        <div class="activity-actions">
          <button type="button" class="icon-btn" data-edit-activity="${esc(a.id)}" aria-label="Edit ${esc(a.name)}">Edit</button>
          <button type="button" class="icon-btn" data-delete-activity="${esc(a.id)}" aria-label="Remove ${esc(a.name)}">Remove</button>
        </div>
      </article>`;
  }

  function renderWorkspace() {
    const trip = activeTrip();
    els.plannerEmpty.hidden = Boolean(trip);
    els.workspace.hidden = !trip;
    if (!trip) return;

    const budget = estimatedBudget(trip);
    $('#overviewPhoto').src = photoFor(trip);
    $('#overviewPhoto').alt = trip.destinationName;
    const status = $('#overviewStatus');
    status.textContent = tripStatus(trip);
    status.className = 'status-pill ' + tripStatus(trip).toLowerCase();
    $('#overviewName').textContent = trip.name;
    $('#overviewDestination').textContent = trip.destinationName;
    $('#overviewDescription').textContent = trip.description || '';
    $('#overviewDates').textContent = `${formatDate(trip.startDate)} → ${formatDate(trip.endDate)}`;
    $('#overviewDays').textContent = tripDays(trip);
    $('#overviewTravelers').textContent = trip.travelers;
    $('#overviewActivities').textContent = trip.activities.length;
    $('#overviewBudget').textContent = budget === null ? '—' : money(budget);

    els.itinerary.innerHTML = Array.from({ length: tripDays(trip) }, (_, i) => {
      const acts = activitiesForDay(trip, i);
      return `
        <article class="day-card" style="animation-delay:${i * 60}ms">
          <div class="day-head">
            <div><span class="day-badge">Day ${i + 1}</span>
            <strong> ${esc(formatDay(addDays(trip.startDate, i)))}</strong>
            <span class="meta"> · ${acts.length} activit${acts.length === 1 ? 'y' : 'ies'}</span></div>
            <button type="button" class="btn btn-small btn-primary" data-add-activity="${i}">+ Add activity</button>
          </div>
          <div class="activity-list">
            ${acts.length ? acts.map(activityCardHTML).join('') : '<p class="day-empty">No activities yet for this day. Add your first one.</p>'}
          </div>
        </article>`;
    }).join('');
  }

  function renderSummary() {
    const trip = activeTrip();
    els.summaryEmpty.hidden = Boolean(trip);
    els.summaryCard.hidden = !trip;
    if (!trip) return;
    const budget = estimatedBudget(trip);
    $('#summaryName').textContent = trip.name;
    $('#summaryDestination').textContent = trip.destinationName;
    $('#summaryDays').textContent = tripDays(trip);
    $('#summaryActivities').textContent = trip.activities.length;
    $('#summaryTravelers').textContent = trip.travelers;
    $('#summaryBudget').textContent = budget === null ? '—' : money(budget);
    $('#summaryStatus').textContent = tripStatus(trip);
    $('#summaryItinerary').innerHTML = Array.from({ length: tripDays(trip) }, (_, i) => {
      const acts = activitiesForDay(trip, i);
      return `<div class="summary-day"><strong>Day ${i + 1} — ${esc(formatDay(addDays(trip.startDate, i)))}</strong>
        ${acts.length
          ? `<ul>${acts.map((a) => `<li>${esc(a.time || '--:--')} · <strong>${esc(a.name)}</strong>${a.location ? ' @ ' + esc(a.location) : ''} <span class="cat-chip cat-${esc(a.category.toLowerCase())}">${esc(a.category)}</span></li>`).join('')}</ul>`
          : '<p class="meta">No activities planned.</p>'}
      </div>`;
    }).join('');
  }

  function renderAll() {
    renderTripList();
    renderWorkspace();
    renderSummary();
  }

  /* ---------------- events ---------------- */

  form.addEventListener('submit', submitTrip);
  els.cancelEditBtn.addEventListener('click', resetForm);
  ['change', 'input'].forEach((evt) => {
    els.destination.addEventListener(evt, () => { renderDestinationPreview(); renderCalcPreview(); });
    [els.startDate, els.endDate, els.travelers].forEach((input) => input.addEventListener(evt, renderCalcPreview));
  });
  ['sampleBtn', 'sampleBtn2', 'sampleBtn3'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', loadSample);
  });

  els.tripList.addEventListener('click', (event) => {
    const card = event.target.closest('[data-trip]');
    if (!card) return;
    activeTripId = card.dataset.trip;
    els.activityForm.hidden = true;
    save();
    renderAll();
    $('#planner').scrollIntoView({ behavior: 'smooth' });
  });

  $('#editTripBtn').addEventListener('click', () => { const t = activeTrip(); if (t) editTrip(t); });
  $('#deleteTripBtn').addEventListener('click', () => { const t = activeTrip(); if (t) deleteTrip(t); });
  $('#addDayBtn').addEventListener('click', addDay);

  els.itinerary.addEventListener('click', (event) => {
    const trip = activeTrip();
    if (!trip) return;
    const add = event.target.closest('[data-add-activity]');
    if (add) { openActivityForm(Number(add.dataset.addActivity), null); return; }
    const edit = event.target.closest('[data-edit-activity]');
    if (edit) {
      const act = trip.activities.find((a) => a.id === edit.dataset.editActivity);
      if (act) openActivityForm(act.dayIndex, act);
      return;
    }
    const del = event.target.closest('[data-delete-activity]');
    if (del) {
      const act = trip.activities.find((a) => a.id === del.dataset.deleteActivity);
      if (act) deleteActivity(act);
    }
  });

  els.activityForm.addEventListener('submit', submitActivity);
  $('#activityCancelBtn').addEventListener('click', () => { els.activityForm.hidden = true; });

  $('#copySummaryBtn').addEventListener('click', async () => {
    const trip = activeTrip();
    if (!trip) { toast('Create a trip first.', 'error'); return; }
    const text = summaryText(trip);
    try {
      await navigator.clipboard.writeText(text);
      toast('Trip summary copied to clipboard.', 'success');
    } catch (err) {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      toast('Trip summary copied to clipboard.', 'success');
    }
  });
  $('#printSummaryBtn').addEventListener('click', () => window.print());

  /* ---------------- start ---------------- */

  initNav();
  fillDestinationSelect();
  if (!activeTrip() && trips.length) activeTripId = trips[0].id;
  resetForm();
  renderAll();
})();
