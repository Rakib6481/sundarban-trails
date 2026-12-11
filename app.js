/* ==========================================================================
   Sundarban Trails - app.js (single external script)
   Sections: 1 Data | 2 Helpers | 3 Hero slider | 4 Scroll-to-top
             5 Destination cards + filters | 6 Destination detail
             7 Packages price table | 8 Form validation engine
             9 Booking form + cost estimator | 10 Contact form | 11 FAQ accordion
   ========================================================================== */
'use strict';

/* 1. DATA ---------------------------------------------------------------- */
const DESTINATIONS = [
  {
    id: 'cox', name: "Cox's Bazar", region: 'Chattogram', type: 'Beach', price: 8500,
    duration: '3 days / 2 nights', best: 'November to March', image: 'cox-bazar.svg',
    alt: 'Illustration of a sandy beach with a palm tree at sunset',
    summary: 'Walk one of the longest natural sea beaches in the world and watch the sun drop into the Bay of Bengal.',
    highlights: ['Laboni Beach sunset', 'Himchari waterfall', 'Inani Beach rocks', 'Marine Drive road trip'],
    itinerary: [
      { title: 'Arrive and Laboni Beach', text: 'Check in to the hotel, rest, then walk to Laboni Beach for the evening sunset and seafood dinner.' },
      { title: 'Himchari and Inani', text: 'Drive along Marine Drive to Himchari waterfall, then spend the afternoon on the rocky shore at Inani Beach.' },
      { title: 'Morning beach and departure', text: 'Enjoy a final sunrise walk, shop for dried fish and pearls at the market, then travel back.' }
    ]
  },
  {
    id: 'saint-martin', name: "Saint Martin's Island", region: 'Chattogram', type: 'Beach', price: 9500,
    duration: '3 days / 2 nights', best: 'November to February', image: 'saint-martin.svg',
    alt: 'Illustration of a turquoise beach with coconut palms',
    summary: "Bangladesh's only coral island: clear water, coconut palms and quiet evenings away from the crowds.",
    highlights: ['Ship ride from Teknaf', 'Chhera Dwip at low tide', 'Coconut-palm beaches', 'Island sunset'],
    itinerary: [
      { title: 'Travel to the island', text: "Meet at Cox's Bazar, drive to Teknaf and board the ship to the island. Check in and relax on the beach." },
      { title: 'Chhera Dwip and beaches', text: 'Walk to Chhera Dwip at low tide, swim in shallow water and enjoy the sunset from the western shore.' },
      { title: 'Return journey', text: 'Take a sunrise walk, board the morning ship and return to the mainland.' }
    ]
  },
  {
    id: 'sylhet', name: 'Sylhet', region: 'Sylhet', type: 'Nature', price: 7500,
    duration: '3 days / 2 nights', best: 'October to March', image: 'sylhet.svg',
    alt: 'Illustration of green tea garden terraces and hills',
    summary: 'Rolling tea estates, a swamp forest you explore by boat and waterfalls near the Meghalaya border hills.',
    highlights: ['Tea estate walk', 'Ratargul swamp forest boat ride', 'Jaflong stone-collecting river', 'Lalakhal blue water'],
    itinerary: [
      { title: 'Tea gardens', text: 'Arrive in Sylhet, visit a tea estate in the afternoon and taste fresh seven-colour tea.' },
      { title: 'Ratargul swamp forest', text: 'Travel to Gowainghat and take a small boat through the flooded forest, then visit Lalakhal.' },
      { title: 'Jaflong and return', text: 'Visit Jaflong and Tamabil viewpoints, then return to Sylhet city for departure.' }
    ]
  },
  {
    id: 'sundarbans', name: 'The Sundarbans', region: 'Khulna', type: 'Wildlife', price: 12000,
    duration: '3 days / 2 nights', best: 'November to February', image: 'sundarbans.svg',
    alt: 'Illustration of a boat on a river between mangrove trees',
    summary: 'Cruise through the largest mangrove forest in the world, home of the Royal Bengal tiger and spotted deer.',
    highlights: ['Overnight on a river vessel', 'Karamjal wildlife centre', 'Kotka beach and deer', 'Mangrove creek exploration'],
    itinerary: [
      { title: 'Khulna and boarding', text: 'Meet in Khulna, board the vessel and cruise toward the forest. Dinner and overnight on the river.' },
      { title: 'Creeks and wildlife', text: 'Visit Karamjal, walk the forest trail with a ranger and look for deer, monkeys and crocodiles.' },
      { title: 'Kotka and return', text: 'Early morning at Kotka, then sail back to Khulna for onward travel. Entry is subject to forest permits and weather.' }
    ]
  },
  {
    id: 'bandarban', name: 'Bandarban', region: 'Chattogram', type: 'Hill', price: 9000,
    duration: '3 days / 2 nights', best: 'October to March', image: 'bandarban.svg',
    alt: 'Illustration of layered blue hills above a cloud line',
    summary: 'Above-the-cloud viewpoints, hill-community villages and waterfalls in the highest district of Bangladesh.',
    highlights: ['Nilgiri sunrise above the clouds', 'Golden Temple', 'Nafakhum waterfall', 'Chimbuk hill drive'],
    itinerary: [
      { title: 'Town and Golden Temple', text: 'Arrive in Bandarban, visit the Golden Temple and Meghla Tourism Complex, and overnight in town.' },
      { title: 'Nilgiri and Chimbuk', text: 'Wake early for the sunrise over the clouds at Nilgiri, then drive up to Chimbuk for the hill views.' },
      { title: 'Nafakhum waterfall', text: 'Take a boat up the Sangu river to Nafakhum, then travel back to the city.' }
    ]
  },
  {
    id: 'rangamati', name: 'Rangamati', region: 'Chattogram', type: 'Hill', price: 7000,
    duration: '3 days / 2 nights', best: 'October to March', image: 'rangamati.svg',
    alt: 'Illustration of a calm lake surrounded by green hills',
    summary: 'A lake town where you travel by boat between hills, hanging bridges and handloom villages.',
    highlights: ['Kaptai Lake boat cruise', 'Hanging Bridge', 'Shuvolong waterfall', 'Handloom and tribal museum'],
    itinerary: [
      { title: 'Arrive and Hanging Bridge', text: 'Travel to Rangamati, check in and walk across the Hanging Bridge at sunset.' },
      { title: 'Lake cruise', text: 'Spend the day on Kaptai Lake by boat, stopping at Shuvolong waterfall and a handloom village.' },
      { title: 'Museum and departure', text: 'Visit the tribal cultural museum and shop for handloom cloth before returning.' }
    ]
  }
];

/* Package tiers: upgrade charged per person on top of the destination price. */
const TIERS = {
  economy:  { label: 'Economy',  upgrade: 0 },
  standard: { label: 'Standard', upgrade: 2500 },
  premium:  { label: 'Premium',  upgrade: 6000 }
};
/* Optional add-ons. perPerson=false means a flat fee for the whole group. */
const ADDONS = {
  hotel:  { label: 'Hotel upgrade',      price: 2000, perPerson: true },
  guide:  { label: 'Private guide',      price: 3000, perPerson: false },
  pickup: { label: 'Station pickup',     price: 1500, perPerson: false }
};
const DISCOUNT_MIN_TRAVELERS = 5;   // group discount starts at 5 travelers
const DISCOUNT_RATE = 0.10;         // 10%

/* 2. HELPERS ------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const fmt = n => '\u09F3' + Math.round(n).toLocaleString('en-IN');
const findDest = id => DESTINATIONS.find(d => d.id === id);
function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

/* 3. HERO SLIDER (Home page) -------------------------------------------- */
function initSlider() {
  const root = $('#heroSlider');
  if (!root) return;
  const slides = $$('.slide', root);
  const dotsWrap = $('.slider-dots', root);
  const toggle = $('.slider-toggle', root);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0, timer = null, playing = !reduceMotion;

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dot';
    b.setAttribute('aria-label', 'Show slide ' + (i + 1) + ' of ' + slides.length);
    b.addEventListener('click', () => { show(i); restart(); });
    dotsWrap.appendChild(b);
  });
  const dots = $$('.dot', dotsWrap);

  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
    dots.forEach((d, i) => d.setAttribute('aria-current', i === current ? 'true' : 'false'));
  }
  function start() { stop(); if (playing) timer = setInterval(() => show(current + 1), 5000); }
  function stop() { clearInterval(timer); }
  function restart() { start(); }

  $('.prev', root).addEventListener('click', () => { show(current - 1); restart(); });
  $('.next', root).addEventListener('click', () => { show(current + 1); restart(); });
  toggle.addEventListener('click', () => {
    playing = !playing;
    toggle.textContent = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    start();
  });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  if (!playing) { toggle.textContent = 'Play'; toggle.setAttribute('aria-label', 'Play slideshow'); }
  show(0); start();
}

/* 4. SCROLL-TO-TOP BUTTON ------------------------------------------------ */
function initScrollTop() {
  const btn = $('#scrollTop');
  if (!btn) return;
  const toggle = () => btn.classList.toggle('show', window.scrollY > 300);
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  toggle();
}

/* 5. DESTINATION CARDS + REGION / TYPE / PRICE FILTERS ------------------ */
function cardHTML(d) {
  return `<div class="col-md-6 col-lg-4"><article class="card dest-card h-100">
    <img src="images/${d.image}" class="card-img-top" alt="${d.alt}" width="600" height="300" loading="lazy">
    <div class="card-body d-flex flex-column">
      <div class="mb-2"><span class="badge-soft">${d.region}</span> <span class="badge-soft badge-type">${d.type}</span></div>
      <h3 class="h5 card-title">${d.name}</h3>
      <p class="card-text">${d.summary}</p>
      <p class="price-tag mt-auto mb-3">From ${fmt(d.price)} <small>per person, ${d.duration}</small></p>
      <div class="d-flex flex-wrap gap-2">
        <a class="btn btn-brand btn-sm" href="destination-detail.html?id=${d.id}">View details<span class="visually-hidden"> for ${d.name}</span></a>
        <a class="btn btn-outline-brand btn-sm" href="booking.html?dest=${d.id}">Book this trip</a>
      </div>
    </div></article></div>`;
}

function initDestinations() {
  const grid = $('#destGrid');
  if (!grid) return;
  const region = $('#filterRegion'), type = $('#filterType'), price = $('#filterPrice');
  const priceOut = $('#priceOut'), count = $('#resultCount'), reset = $('#filterReset');
  const uniq = key => [...new Set(DESTINATIONS.map(d => d[key]))].sort();
  uniq('region').forEach(r => region.insertAdjacentHTML('beforeend', `<option value="${r}">${r}</option>`));
  uniq('type').forEach(t => type.insertAdjacentHTML('beforeend', `<option value="${t}">${t}</option>`));
  const prices = DESTINATIONS.map(d => d.price);
  price.min = Math.floor(Math.min(...prices) / 500) * 500;
  price.max = Math.ceil(Math.max(...prices) / 500) * 500;
  price.value = price.max;

  function apply() {
    const max = Number(price.value);
    priceOut.textContent = fmt(max);
    const list = DESTINATIONS.filter(d =>
      (!region.value || d.region === region.value) &&
      (!type.value || d.type === type.value) &&
      d.price <= max);
    grid.innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<div class="col-12"><p class="alert alert-warning mb-0">No destinations match these filters. Try a higher price or choose "All regions".</p></div>';
    count.textContent = `Showing ${list.length} of ${DESTINATIONS.length} destinations`;
  }
  [region, type, price].forEach(el => el.addEventListener('input', apply));
  reset.addEventListener('click', () => { region.value = ''; type.value = ''; price.value = price.max; apply(); });
  apply();
}

/* 6. SINGLE DESTINATION DETAIL PAGE (?id=...) --------------------------- */
function initDetail() {
  const root = $('#detailRoot');
  if (!root) return;
  const d = findDest(new URLSearchParams(location.search).get('id'));
  if (!d) {
    root.innerHTML = '<h1>Destination not found</h1><p>We could not find that destination. <a href="destinations.html">Browse all destinations</a>.</p>';
    return;
  }
  document.title = d.name + ' | Sundarban Trails';
  $('#crumbName').textContent = d.name;
  root.innerHTML = `
    <div class="row g-4">
      <div class="col-lg-7">
        <img src="images/${d.image}" alt="${d.alt}" width="1200" height="600" class="img-fluid rounded mb-3">
        <h1>${d.name}</h1>
        <p><span class="badge-soft">${d.region}</span> <span class="badge-soft badge-type">${d.type}</span></p>
        <p class="lead-narrow">${d.summary}</p>
        <h2 class="h4">Highlights</h2>
        <ul>${d.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
      </div>
      <div class="col-lg-5">
        <ul class="facts">
          <li><span>Price per person</span><strong>From ${fmt(d.price)}</strong></li>
          <li><span>Duration</span><strong>${d.duration}</strong></li>
          <li><span>Best time</span><strong>${d.best}</strong></li>
          <li><span>Region</span><strong>${d.region}</strong></li>
        </ul>
        <a class="btn btn-accent btn-lg mb-4" href="booking.html?dest=${d.id}">Book ${d.name}</a>
        <h2 class="h4">Itinerary</h2>
        <ol class="itinerary">${d.itinerary.map((s, i) =>
          `<li><h3>Day ${i + 1}: ${s.title}</h3><p class="mb-0">${s.text}</p></li>`).join('')}</ol>
      </div>
    </div>`;
}

/* 7. PACKAGES PAGE: per-person price table ------------------------------ */
function initPriceTable() {
  const body = $('#priceBody');
  if (!body) return;
  body.innerHTML = DESTINATIONS.map(d => `<tr>
    <th scope="row"><a href="destination-detail.html?id=${d.id}">${d.name}</a></th>
    <td>${fmt(d.price + TIERS.economy.upgrade)}</td>
    <td class="featured-col">${fmt(d.price + TIERS.standard.upgrade)}</td>
    <td>${fmt(d.price + TIERS.premium.upgrade)}</td></tr>`).join('');
}

/* 8. FORM VALIDATION ENGINE --------------------------------------------- */
/* rules = { fieldName: form => 'error message' or '' }. Each field has a
   matching <div id="fieldNameError"> that receives the message. */
function showError(form, name, msg) {
  const el = form.elements[name];
  const inputs = el instanceof RadioNodeList ? Array.from(el) : [el];
  inputs.forEach(i => {
    i.classList.toggle('is-invalid', !!msg);
    i.setAttribute('aria-invalid', msg ? 'true' : 'false');
  });
  const err = document.getElementById(name + 'Error');
  if (err) { err.textContent = msg; err.hidden = !msg; }
}

function bindForm(form, rules, onValid) {
  form.noValidate = true;                       // use our own friendly messages
  const check = name => { const msg = rules[name](form); showError(form, name, msg); return !msg; };
  form.addEventListener('focusout', e => { if (rules[e.target.name]) check(e.target.name); });
  form.addEventListener('input', e => {
    if (rules[e.target.name] && e.target.getAttribute('aria-invalid') === 'true') check(e.target.name);
  });
  form.addEventListener('change', e => { if (rules[e.target.name]) check(e.target.name); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    Object.keys(rules).forEach(n => { if (!check(n) && !first) first = n; });
    if (first) {
      const el = form.elements[first];
      (el instanceof RadioNodeList ? el[0] : el).focus();
      return;
    }
    onValid();
  });
  form.addEventListener('reset', () => setTimeout(() => Object.keys(rules).forEach(n => showError(form, n, '')), 0));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[A-Za-z\u0980-\u09FF][A-Za-z\u0980-\u09FF .'-]*$/;
const emailRule = (f, n) => {
  const v = f.elements[n].value.trim();
  if (!v) return 'Please enter your email address.';
  return EMAIL_RE.test(v) ? '' : 'Enter a valid email address, for example name@example.com.';
};
const nameRule = (f, n) => {
  const v = f.elements[n].value.trim();
  if (!v) return 'Please enter your name.';
  return (v.length >= 3 && NAME_RE.test(v)) ? '' : 'Use at least 3 letters. Numbers and symbols are not allowed.';
};

/* 9. BOOKING FORM + LIVE COST ESTIMATOR --------------------------------- */
function calcEstimate(form) {
  const dest = findDest(form.elements.destination.value);
  const tier = TIERS[form.elements.tier.value];
  const n = parseInt(form.elements.travelers.value, 10);
  const valid = dest && tier && Number.isInteger(n) && n >= 1 && n <= 20;
  if (!valid) return null;
  const perPerson = dest.price + tier.upgrade;
  const base = perPerson * n;
  let addons = 0;
  $$('input[name="addons"]:checked', form).forEach(c => {
    const a = ADDONS[c.value];
    addons += a.perPerson ? a.price * n : a.price;
  });
  const total = base + addons;
  const discount = n >= DISCOUNT_MIN_TRAVELERS ? total * DISCOUNT_RATE : 0;
  return { dest, tier, n, perPerson, base, addons, total, discount, final: total - discount };
}

function renderEstimate(form) {
  const e = calcEstimate(form);
  const set = (id, v) => { $('#' + id).textContent = v; };
  const dash = '\u2014';
  if (!e) {
    ['estPerPerson', 'estBase', 'estAddons', 'estTotal', 'estDiscount', 'estFinal'].forEach(id => set(id, dash));
    set('estTravelers', dash);
    $('#estDiscountRow').hidden = true;
    $('#estNote').textContent = 'Choose a destination, package and number of travelers to see your estimate.';
    return;
  }
  set('estPerPerson', fmt(e.perPerson));
  set('estTravelers', e.n);
  set('estBase', fmt(e.base));
  set('estAddons', fmt(e.addons));
  set('estTotal', fmt(e.total));
  set('estDiscount', '-' + fmt(e.discount));
  set('estFinal', fmt(e.final));
  $('#estDiscountRow').hidden = e.discount === 0;
  $('#estNote').textContent = e.discount > 0
    ? 'Group discount of 10% applied for 5 or more travelers.'
    : `Book for ${DISCOUNT_MIN_TRAVELERS} or more travelers to get a 10% group discount.`;
}

function initBooking() {
  const form = $('#bookingForm');
  if (!form) return;
  const destSel = form.elements.destination;
  DESTINATIONS.forEach(d => destSel.insertAdjacentHTML('beforeend',
    `<option value="${d.id}">${d.name} (from ${fmt(d.price)})</option>`));
  form.elements.travelDate.min = todayStr();

  // Pre-select from links such as booking.html?dest=cox&pkg=premium
  const params = new URLSearchParams(location.search);
  if (findDest(params.get('dest'))) destSel.value = params.get('dest');
  if (TIERS[params.get('pkg')]) form.elements.tier.value = params.get('pkg');

  const rules = {
    fullName: f => nameRule(f, 'fullName'),
    email: f => emailRule(f, 'email'),
    phone: f => {
      const v = f.elements.phone.value.replace(/[\s-]/g, '');
      if (!v) return 'Please enter your phone number.';
      return /^(\+?88)?01[3-9]\d{8}$/.test(v) ? '' : 'Enter a Bangladesh mobile number, for example 01712345678 or +8801712345678.';
    },
    travelDate: f => {
      const v = f.elements.travelDate.value;
      if (!v) return 'Please choose your travel date.';
      if (v < todayStr()) return 'Travel date cannot be in the past. Choose today or a later date.';
      if (Number(v.slice(0, 4)) > new Date().getFullYear() + 2) return 'Choose a date within the next two years.';
      return '';
    },
    travelers: f => {
      const raw = f.elements.travelers.value.trim();
      if (!raw) return 'Please enter the number of travelers.';
      const n = Number(raw);
      return (Number.isInteger(n) && n >= 1 && n <= 20) ? '' : 'Enter a whole number from 1 to 20.';
    },
    destination: f => f.elements.destination.value ? '' : 'Please select a destination.',
    tier: f => f.elements.tier.value ? '' : 'Please select a package.',
    tourType: f => f.elements.tourType.value ? '' : 'Please choose a tour type.',
    notes: f => f.elements.notes.value.length <= 300 ? '' : 'Notes must be 300 characters or fewer.'
  };

  bindForm(form, rules, () => {
    const e = calcEstimate(form);
    const box = $('#bookingSuccess');
    const ref = 'ST-' + Date.now().toString(36).toUpperCase();
    box.innerHTML = `<h2 class="h5">Booking inquiry received</h2>
      <p class="mb-1">Thank you, ${form.elements.fullName.value.trim()}. Your reference is <strong>${ref}</strong>.</p>
      <p class="mb-0">${e.dest.name}, ${e.tier.label} package, ${e.n} traveler(s). Estimated total: <strong>${fmt(e.final)}</strong>. Our team will contact you within 24 hours. (Prototype: no data is sent anywhere.)</p>`;
    box.hidden = false;
    form.reset();
    box.focus();
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  form.addEventListener('input', () => renderEstimate(form));
  form.addEventListener('change', () => renderEstimate(form));
  form.addEventListener('reset', () => setTimeout(() => renderEstimate(form), 0));
  const notes = form.elements.notes, counter = $('#notesCount');
  notes.addEventListener('input', () => { counter.textContent = notes.value.length + ' / 300'; });
  form.addEventListener('reset', () => setTimeout(() => { counter.textContent = '0 / 300'; }, 0));
  renderEstimate(form);
}

/* 10. CONTACT FORM ------------------------------------------------------- */
function initContact() {
  const form = $('#contactForm');
  if (!form) return;
  const rules = {
    cName: f => nameRule(f, 'cName'),
    cEmail: f => emailRule(f, 'cEmail'),
    subject: f => f.elements.subject.value.trim().length >= 4 ? '' : 'Please enter a subject (at least 4 characters).',
    message: f => {
      const len = f.elements.message.value.trim().length;
      if (!len) return 'Please write your message.';
      return len >= 15 ? '' : 'Your message is a little short. Please write at least 15 characters.';
    }
  };
  bindForm(form, rules, () => {
    const box = $('#contactSuccess');
    box.innerHTML = `<h2 class="h5">Message sent</h2><p class="mb-0">Thanks, ${form.elements.cName.value.trim()}. We will reply to your email within one working day. (Prototype: no data is sent anywhere.)</p>`;
    box.hidden = false;
    form.reset();
    box.focus();
  });
}

/* 11. FAQ ACCORDION ------------------------------------------------------ */
function initFaq() {
  $$('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      document.getElementById(btn.getAttribute('aria-controls')).hidden = open;
    });
  });
}

/* INIT ------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initSlider(); initScrollTop(); initDestinations(); initDetail();
  initPriceTable(); initBooking(); initContact(); initFaq();
});
