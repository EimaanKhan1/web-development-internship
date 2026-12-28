/* Wayfarer illustrated landscapes.
   Each destination/service gets a hand-tuned SVG scene built from its own palette.
   Three variants (0, 1, 2) give the gallery different compositions of the same place.
   Replace any item's `image` with a real photo URL later if you have one. */
(function () {
  'use strict';

  const W = window.W;

  function seedFrom(text) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1;
  }

  function random(seed) {
    let s = seed;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* palette: [skyTop, skyBottom, sun, far layer, near layer] */
  const scenes = {
    peaks(p, r, W_, H) {
      let out = '';
      [{ base: H * 0.6, color: p[3], amp: 170, n: 6, op: 0.9 },
        { base: H * 0.78, color: p[4], amp: 110, n: 9, op: 1 }].forEach((layer) => {
        const step = W_ / layer.n;
        let d = `M0 ${H} L0 ${layer.base}`;
        for (let i = 0; i < layer.n; i += 1) {
          const x = i * step;
          const px = x + step * (0.25 + r() * 0.5);
          const py = layer.base - layer.amp * (0.4 + r() * 0.6);
          d += ` L${px.toFixed(1)} ${py.toFixed(1)} L${(x + step).toFixed(1)} ${(layer.base + r() * 36).toFixed(1)}`;
        }
        d += ` L${W_} ${H} Z`;
        out += `<path d="${d}" fill="${layer.color}" opacity="${layer.op}"/>`;
      });
      return out;
    },

    sea(p, r, W_, H) {
      const horizon = H * 0.6;
      let out = `<rect y="${horizon}" width="${W_}" height="${H - horizon}" fill="${p[3]}"/>`;
      for (let i = 0; i < 7; i += 1) {
        const y = horizon + 14 + i * ((H - horizon) / 8);
        const dip = i % 2 ? 5 : -5;
        let d = `M0 ${y.toFixed(1)}`;
        for (let x = 0; x < W_; x += 40) d += ` q20 ${dip} 40 0`;
        out += `<path d="${d}" fill="none" stroke="${p[4]}" stroke-width="2" opacity="${(0.25 + i * 0.09).toFixed(2)}"/>`;
      }
      const ix = W_ * (0.55 + r() * 0.2);
      out += `<path d="M${ix.toFixed(0)} ${horizon} q60 -46 140 -10 q34 6 58 10 Z" fill="${p[4]}" opacity="0.9"/>`;
      return out;
    },

    hills(p, r, W_, H) {
      let out = '';
      [{ base: H * 0.56, color: p[3], amp: 46, op: 0.92 },
        { base: H * 0.72, color: p[4], amp: 60, op: 1 }].forEach((layer) => {
        const phase = r() * 6;
        let d = `M0 ${H} L0 ${layer.base}`;
        for (let x = 0; x <= W_; x += 20) {
          const y = layer.base - layer.amp * Math.sin(x / 120 + phase) - layer.amp * 0.4 * Math.sin(x / 47 + phase * 2);
          d += ` L${x} ${y.toFixed(1)}`;
        }
        d += ` L${W_} ${H} Z`;
        out += `<path d="${d}" fill="${layer.color}" opacity="${layer.op}"/>`;
      });
      for (let i = 0; i < 10; i += 1) {
        const x = r() * W_;
        const y = H * 0.7 + r() * 70;
        out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(9 + r() * 12).toFixed(0)}" fill="${p[4]}" opacity="0.88"/>`;
      }
      return out;
    },

    cones(p, r, W_, H) {
      const baseY = H * 0.74;
      let out = `<rect y="${baseY}" width="${W_}" height="${H - baseY}" fill="${p[3]}"/>`;
      const n = 6;
      for (let i = 0; i < n; i += 1) {
        const x = 70 + i * ((W_ - 140) / (n - 1)) + (r() * 30 - 15);
        const h = 170 + r() * 170;
        const w = 70 + r() * 60;
        const b = baseY;
        out += `<path d="M${(x - w / 2).toFixed(1)} ${b} Q${(x - w / 6).toFixed(1)} ${(b - h * 0.6).toFixed(1)} ${(x - w * 0.1).toFixed(1)} ${(b - h * 0.85).toFixed(1)} Q${x.toFixed(1)} ${(b - h).toFixed(1)} ${(x + w * 0.1).toFixed(1)} ${(b - h * 0.85).toFixed(1)} Q${(x + w / 6).toFixed(1)} ${(b - h * 0.6).toFixed(1)} ${(x + w / 2).toFixed(1)} ${b} Z" fill="${i % 2 ? p[4] : p[3]}" opacity="${i % 2 ? 0.95 : 0.8}"/>`;
      }
      return out;
    },

    ruins(p, r, W_, H) {
      let out = `<path d="M0 ${H * 0.7} Q200 ${H * 0.6} 400 ${H * 0.7} T800 ${H * 0.68} L800 ${H} L0 ${H} Z" fill="${p[3]}"/>`;
      const baseY = H * 0.76;
      for (let i = 0; i < 4; i += 1) {
        const x = 70 + i * 170 + r() * 24;
        const w = 92;
        const h = 190 + r() * 90;
        out += `<path d="M${x.toFixed(1)} ${baseY} V${(baseY - h).toFixed(1)} A${w / 2} ${w / 2} 0 0 1 ${(x + w).toFixed(1)} ${(baseY - h).toFixed(1)} V${baseY} Z" fill="${p[4]}" opacity="0.92"/>`;
      }
      out += `<rect y="${baseY}" width="${W_}" height="${H - baseY}" fill="${p[4]}"/>`;
      return out;
    },

    plains(p, r, W_, H) {
      let out = `<rect y="${H * 0.62}" width="${W_}" height="${H * 0.38}" fill="${p[3]}"/>`;
      out += `<path d="M0 ${H * 0.68} Q300 ${H * 0.6} 600 ${H * 0.7} T800 ${H * 0.66} L800 ${H} L0 ${H} Z" fill="${p[4]}" opacity="0.5"/>`;
      for (let i = 0; i < 4; i += 1) {
        const x = 90 + r() * (W_ - 180);
        const base = H * 0.72 + r() * 40;
        const s = 0.7 + r() * 0.6;
        out += `<rect x="${(x - 3 * s).toFixed(1)}" y="${(base - 70 * s).toFixed(1)}" width="${(6 * s).toFixed(1)}" height="${(70 * s).toFixed(1)}" fill="${p[4]}"/>`;
        out += `<ellipse cx="${x.toFixed(1)}" cy="${(base - 80 * s).toFixed(1)}" rx="${(55 * s).toFixed(1)}" ry="${(14 * s).toFixed(1)}" fill="${p[4]}"/>`;
      }
      return out;
    }
  };

  function svgFor(item, variant) {
    const width = 800;
    const height = 600;
    const p = item.palette || ['#F4EEE3', '#D9C7A8', '#E7B37E', '#8A7A67', '#2E4A41'];
    const r = random(seedFrom(item.id + '-' + variant));
    const sunX = 170 + r() * 460;
    const sunY = 90 + r() * 110;
    const sunR = 44 + r() * 40;
    const draw = scenes[item.scene] || scenes.hills;
    const body = draw(p, r, width, height);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice">`
      + `<defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs>`
      + `<rect width="${width}" height="${height}" fill="url(#sky)"/>`
      + `<circle cx="${sunX.toFixed(0)}" cy="${sunY.toFixed(0)}" r="${sunR.toFixed(0)}" fill="${p[2]}" opacity="0.92"/>`
      + body
      + `</svg>`;
  }

  /* Returns an image URL for <img src>: a real photo when the item has one, otherwise an illustration. */
  W.art = function (item, variant) {
    const v = variant || 0;
    if (item.photos && item.photos.length) {
      return item.photos[(v + (item.photoOffset || 0)) % item.photos.length];
    }
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgFor(item, v));
  };
})();
