/* Wayfarer shared helpers — plain browser JavaScript, no build step.
   Exposes a single global object: window.W */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* Escape text before placing it inside innerHTML templates. */
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* localStorage wrapper that never throws and always stores JSON. */
  const PREFIX = 'wayfarer:';
  const store = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (err) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
      } catch (err) {
        return false;
      }
    }
  };

  /* Interactive notifications (toasts). type: info | success | error */
  function toast(message, type = 'info') {
    let stack = $('#toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toast-stack';
      stack.className = 'toast-stack';
      stack.setAttribute('role', 'status');
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const item = document.createElement('div');
    item.className = 'toast toast--' + type;
    item.textContent = message;
    stack.appendChild(item);
    setTimeout(() => {
      item.classList.add('leaving');
      setTimeout(() => item.remove(), 320);
    }, 3200);
  }

  /* Star glyphs with an accessible label. */
  function stars(rating) {
    const value = Number(rating) || 0;
    const full = Math.max(0, Math.min(5, Math.round(value)));
    return `<span class="stars" aria-label="${value.toFixed(1)} out of 5 stars">${'★'.repeat(full)}${'☆'.repeat(5 - full)}</span>`;
  }

  const money = (amount) => '$' + Math.round(Number(amount) || 0).toLocaleString('en-US');

  /* Dates: always local time, never UTC conversions that shift the day. */
  const pad = (n) => String(n).padStart(2, '0');
  const toISO = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const parseISO = (iso) => new Date(iso + 'T00:00:00');
  const todayISO = () => toISO(new Date());
  const addDays = (iso, n) => {
    const d = parseISO(iso);
    d.setDate(d.getDate() + n);
    return toISO(d);
  };
  const daysBetween = (fromISO, toISOString) => Math.round((parseISO(toISOString) - parseISO(fromISO)) / 86400000);
  const formatDate = (iso) => parseISO(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const formatDay = (iso) => parseISO(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  /* Validation helpers */
  const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
  const isPhone = (value) => {
    const text = String(value).trim();
    const digits = text.replace(/\D/g, '');
    return /^[+\d\s()-]+$/.test(text) && digits.length >= 10 && digits.length <= 15;
  };

  /* Show or clear the message for one field. Expects <p id="{input.id}-error">. */
  function fieldError(input, message) {
    const msg = document.getElementById(input.id + '-error');
    const text = message || '';
    if (msg) msg.textContent = text;
    input.classList.toggle('is-invalid', Boolean(text));
    input.setAttribute('aria-invalid', text ? 'true' : 'false');
    return !text;
  }

  function clearErrors(root) {
    $$('.field-error', root).forEach((el) => { el.textContent = ''; });
    $$('.is-invalid', root).forEach((el) => {
      el.classList.remove('is-invalid');
      el.setAttribute('aria-invalid', 'false');
    });
  }

  /* Mobile navigation toggle */
  function initNav() {
    const toggle = $('.nav-toggle');
    const nav = $('#site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (event) => {
      if (event.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Clicking the backdrop or a [data-close] button closes a <dialog>. */
  function bindDialog(dialog) {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
  }

  const uid = (prefix) => prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  window.W = {
    $, $$, esc, store, toast, stars, money,
    pad, toISO, parseISO, todayISO, addDays, daysBetween, formatDate, formatDay,
    isEmail, isPhone, fieldError, clearErrors, initNav, bindDialog, uid,
    art: null // set by art.js
  };
})();
