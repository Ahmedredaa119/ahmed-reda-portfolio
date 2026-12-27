/* PHAROX clickable prototype. Plain JavaScript, sample data, nothing is sent anywhere. */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const egp = (n) => Number(n).toLocaleString('en-US');
const ic = (n, c = '', st = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"${st ? ` style="${st}"` : ''}>${ICONS[n] || ''}</svg>`;
const cap = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------- Sample data ---------- */
const SHOPS = {
  elnour: ['El-Nour Auto Parts', 'Tawfikia', 2.1, 4.8, 320, 'shop-1'],
  amal: ['Al-Amal Auto', 'Tawfikia', 2.8, 4.3, 96],
  masr: ['Masr Motors', 'Nasr City', 3.4, 4.6, 180, 'shop-2'],
  city: ['City Car Parts', 'Nasr City', 3.9, 4.2, 74],
  nile: ['Nile Parts', 'Abbasia', 4.2, 4.4, 131],
  brake: ['Cairo Brake Center', 'Heliopolis', 5.1, 4.7, 212],
  fath: ['Al-Fath Auto', 'Shubra', 5.6, 4.1, 58],
  delta: ['Delta Spare Parts', 'Dokki', 6.0, 4.9, 267],
  pyramid: ['Pyramid Spares', 'Giza', 6.7, 4.4, 103],
  horus: ['Horus Motors', 'Maadi', 7.3, 4.5, 149],
  salam: ['El-Salam Parts', 'El-Salam City', 8.0, 4.6, 88],
  orouba: ['Orouba Parts', 'New Cairo', 9.2, 4.7, 164],
};
for (const k in SHOPS) { const [name, area, km, rate, reviews, img] = SHOPS[k]; SHOPS[k] = { id: k, name, area, km, rate, reviews, img }; }
const G = { O: 'original', C: 'commercial', I: 'imported' };
const part = (id, name, cat, icon, img, oem, fits, offers) => ({ id, name, cat, icon, img, oem, fits, offers: offers.map(([shop, price, g, stock]) => ({ shop, price, grade: G[g], stock })) });
const PARTS = [
  part('pads', 'Front brake pads set', 'Brakes', 'disc', 'part-brake-pads', '58101-F2A00', ['elantra'], [['elnour', 1240, 'O', 14], ['masr', 950, 'C', 9], ['delta', 1850, 'O', 2], ['nile', 1080, 'C', 6], ['brake', 1420, 'O', 5], ['amal', 990, 'C', 3], ['horus', 1150, 'I', 7], ['city', 1310, 'I', 4]]),
  part('disc', 'Front brake disc', 'Brakes', 'disc', 'part-brake-disc', '51712-F2000', ['elantra'], [['elnour', 1690, 'O', 3], ['masr', 1150, 'C', 6], ['delta', 2100, 'O', 4], ['nile', 1220, 'C', 8], ['brake', 1780, 'O', 5], ['amal', 1180, 'C', 2], ['horus', 1350, 'I', 7], ['city', 1390, 'I', 3], ['fath', 1260, 'C', 5], ['pyramid', 1440, 'I', 6], ['salam', 1300, 'C', 9], ['orouba', 1990, 'O', 2]]),
  part('caliper', 'Front brake caliper', 'Brakes', 'disc', 'part-caliper', '', ['elantra'], [['masr', 2300, 'C', 3], ['brake', 2750, 'C', 2], ['nile', 2480, 'C', 4], ['delta', 2690, 'C', 5]]),
  part('rear', 'Rear brake disc', 'Brakes', 'disc', 'part-rear-disc', '', ['elantra', 'cerato'], [['masr', 890, 'C', 7], ['elnour', 1120, 'I', 5], ['city', 960, 'C', 4], ['horus', 1080, 'I', 6], ['fath', 910, 'C', 2], ['brake', 1190, 'I', 3]]),
  part('belt', 'Timing belt kit', 'Engine', 'gear', '', '', ['cerato'], [['elnour', 2450, 'O', 2], ['nile', 1780, 'C', 5], ['orouba', 2390, 'O', 3]]),
  part('plugs', 'Spark plugs, set of 4', 'Engine', 'zap', '', '', ['elantra', 'cerato'], [['elnour', 680, 'O', 20], ['masr', 420, 'C', 12], ['city', 510, 'I', 9]]),
  part('oilf', 'Oil filter', 'Filters', 'funnel', '', '', ['elantra', 'cerato'], [['elnour', 210, 'O', 40], ['amal', 120, 'C', 25], ['masr', 135, 'C', 30]]),
  part('airf', 'Air filter', 'Filters', 'funnel', '', '', ['elantra'], [['elnour', 340, 'O', 18], ['nile', 190, 'C', 11]]),
  part('oil', 'Engine oil 5W-30, 4 L', 'Oils', 'drop', '', '', ['elantra', 'cerato'], [['masr', 980, 'I', 16], ['elnour', 1050, 'I', 22], ['salam', 940, 'I', 8]]),
];
const P = (id) => PARTS.find((p) => p.id === id) || PARTS[0];

const fresh = () => ({
  cars: [{ id: 'elantra', name: 'Hyundai Elantra 2019', info: '1.6L, automatic' }, { id: 'cerato', name: 'Kia Cerato 2016', info: '1.6L, manual' }],
  car: 'elantra', role: 'driver', terms: true, code: '482',
  q: '', cat: '', fits: true, near: false, stock: false, grade: 'any',
  offerGrade: 'all', sort: 'best', pick: {}, saved: {},
  cart: [], mode: 'delivery', pay: 'cash', address: '12 Abbas El-Akkad St, Nasr City, Cairo', orders: [],
  draft: { name: '', details: '', grade: 'any', photo: false },
  reqs: [
    { id: 1, name: 'Front brake disc', car: 'Hyundai Elantra 2019, 1.6L', grade: 'any', ago: '12 min ago', where: 'Nasr City, 3.4 km', img: 'part-rear-disc', have: 3, price: 1690, status: 'new', offers: [] },
    { id: 2, name: 'Right side mirror glass', car: 'Kia Cerato 2016', grade: 'any', ago: '40 min ago', where: 'Nasr City, 3.4 km', status: 'new', mine: true, offers: [{ shop: 'masr', price: 620, grade: 'commercial' }, { shop: 'city', price: 1100, grade: 'original' }] },
    { id: 3, name: 'Timing belt kit', car: 'Nissan Sunny 2020', grade: 'original', ago: '1 h ago', where: 'Heliopolis, 5.0 km', status: 'new', offers: [] },
    { id: 4, name: 'Oil filter', car: 'Kia Cerato 2018', grade: 'original', ago: '2 h ago', where: 'Abbasia, 4.1 km', have: 40, price: 210, status: 'new', offers: [] },
    { id: 5, name: 'Rear wiper blade', car: 'Hyundai Accent 2020', grade: 'any', ago: '3 h ago', where: 'Shubra, 5.8 km', status: 'new', offers: [] },
  ],
  sellTab: 'new', open: true,
  products: PARTS.filter((p) => p.offers.some((o) => o.shop === 'elnour')).map((p) => ({ name: p.name, img: p.img, icon: p.icon, ...p.offers.find((o) => o.shop === 'elnour') })),
  add: { step: 1, name: 'Front brake pads set', oem: '58101-F2A00', grade: 'original', fits: ['Elantra 2016–2020', 'Accent 2018–2022'], price: '1240', stock: '14', photo: false },
});
let S = fresh();
let route = [], depth = 0, timers = [];
const done = new Set();

/* ---------- Helpers ---------- */
const car = () => S.cars.find((c) => c.id === S.car);
const fitsCar = (p) => p.fits.includes(S.car);
const low = (p) => Math.min(...p.offers.map((o) => o.price));
const nearest = (p) => Math.min(...p.offers.map((o) => SHOPS[o.shop].km));
// Best value weighs price first, then grade, distance, rating and stock.
const score = (o, max) => o.price / max + SHOPS[o.shop].km / 20 - (SHOPS[o.shop].rate - 4) * 0.3 + { original: 0, imported: 0.15, commercial: 0.25 }[o.grade] + (o.stock < 3 ? 0.1 : 0);
const bestOf = (p) => { const m = Math.max(...p.offers.map((o) => o.price)); return [...p.offers].sort((a, b) => score(a, m) - score(b, m))[0]; };
const cartCount = () => S.cart.reduce((n, l) => n + l.qty, 0);
const cartShops = () => [...new Set(S.cart.map((l) => l.shop))];
const partsTotal = () => S.cart.reduce((n, l) => n + l.qty * l.price, 0);
const delivery = () => (S.mode === 'delivery' ? 45 * cartShops().length : 0);
const myOffers = () => S.reqs.filter((r) => r.mine && !r.taken).reduce((n, r) => n + r.offers.length, 0);
const newReqs = () => S.reqs.filter((r) => r.status === 'new').length;
const pic = (x, cls = 'tile', st = '') => `<span class="${cls}"${st ? ` style="${st}"` : ''}>${x.img ? `<img src="img/${x.img}.jpg" alt="">` : ic(x.icon || 'wrench', 'lg')}</span>`;
const badge = (g) => `<span class="badge ${g}">${cap(g)}</span>`;
const fitBar = (p) => fitsCar(p) ? `<div class="fits">${ic('check', 'sm')}Fits your ${esc(car().name)}</div>` : `<div class="fits no">${ic('info', 'sm')}Not listed for your ${esc(car().name)}</div>`;
const go = (h) => { location.hash = '#' + h; };
const status = () => '<div class="status" aria-hidden="true"><span>9:41</span><span class="sys"><span class="sig"><b style="height:4px"></b><b style="height:7px"></b><b style="height:10px"></b><b style="height:12px"></b></span><span class="bat"></span></span></div>';
const bar = (title, { back = true, icon = 'left', right = '' } = {}) => `<div class="appbar">${back ? `<button class="icon-btn" data-a="back" aria-label="${icon === 'x' ? 'Close' : 'Back'}">${ic(icon)}</button>` : '<span style="width:44px"></span>'}<h1 class="t16 strong" tabindex="-1">${title}</h1>${right || '<span style="width:44px"></span>'}</div>`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const TABS = {
  owner: [['home', 'home', 'Home'], ['search', 'search', 'Search'], ['wrench', 'requests', 'Requests'], ['cart', 'cart', 'Cart'], ['user', 'account', 'Account']],
  seller: [['trend', 'dashboard', 'Dashboard'], ['box', 'products', 'Products'], ['message', 'inbox', 'Requests'], ['list', 'sales', 'Orders'], ['store', 'shop', 'Shop']],
};
const tabs = (kind, on) => {
  const n = { cart: cartCount(), requests: myOffers(), inbox: newReqs() };
  return `<nav class="tabbar" aria-label="Main">${TABS[kind].map(([i, k, l]) => `<button class="tab${k === on ? ' on' : ''}" data-go="${k}"${k === on ? ' aria-current="page"' : ''}>${ic(i)}${l}${n[k] ? `<span class="count">${n[k]}</span>` : ''}</button>`).join('')}</nav>`;
};
const chip = (act, val, label, on) => `<button class="chip${on ? ' on' : ''}" data-a="${act}" data-v="${val}" aria-pressed="${!!on}">${label}</button>`;
const seg = (act, list, cur) => `<div class="seg">${list.map(([v, l]) => `<button data-a="${act}" data-v="${v}" class="${v === cur ? 'on' : ''}" aria-pressed="${v === cur}">${l}</button>`).join('')}</div>`;
const field = (label, inner, extra = '') => `<label class="field"><span class="t14 muted" style="font-weight:500">${label}</span><span class="input">${inner}</span>${extra}</label>`;
const empty = (icon, h, p, btn) => `<div class="empty"><span class="tile">${ic(icon, 'lg')}</span><b class="h3">${h}</b><p class="t14 muted">${p}</p>${btn}</div>`;

/* ---------- Screens ---------- */
const V = {
  splash: () => `<img class="bg" src="img/splash-engine.jpg" alt=""><div class="bg-shade shade-splash"></div>${status()}
    <div class="body center" style="justify-content:center;gap:28px;position:relative"><span class="logo" style="--s:112px">${LOGO}</span><div class="stack g12"><h1 class="wordmark" style="font-size:40px" tabindex="-1">PHAROX</h1><span class="t16 muted">Every spare part, from every shop near you.</span></div></div>
    <div class="body center" style="flex:none;padding-bottom:56px;gap:12px;position:relative"><div class="loader" style="width:120px;height:4px;border-radius:2px;background:var(--navy-800);overflow:hidden"><b style="display:block;height:100%;width:60%;background:var(--blue);border-radius:2px"></b></div><span class="t12 muted">Loading shops near you</span></div>`,

  signin: () => `${status()}<div class="body" style="padding-top:32px;gap:22px"><span class="logo" style="--s:48px">${LOGO}</span>
    <div class="stack g8"><h1 class="h1" tabindex="-1">Welcome back</h1><p class="t16 muted">Sign in to see your saved car, part requests and orders.</p></div>
    ${field('Email or phone', `${ic('mail')}<input value="ahmed.m@example.com" readonly>`)}
    ${field('Password', `${ic('lock')}<input value="••••••••••" readonly>`)}
    <p class="hint">This is a prototype, so the details are filled in for you.</p>
    <button class="btn primary" data-go="home">Sign in</button><div class="spacer"></div>
    <p class="t14 muted" style="text-align:center">New to Pharox? <button class="link" data-go="signup">Create an account</button></p></div>`,

  signup: () => `${status()}${bar('Step 1 of 2')}<div class="body" style="gap:18px"><div class="progress"><b class="on"></b><b></b></div><h2 class="h2">Create your account</h2>
    <div class="two">${[['driver', 'car', 'I own a car', 'Find and buy parts'], ['seller', 'store', 'I sell parts', 'List my shop\'s stock']].map(([r, i, t, d]) => `<button class="card stack g8${S.role === r ? ' sel' : ''}" data-a="role" data-v="${r}" aria-pressed="${S.role === r}"><span class="hrow between">${ic(i, 'lg')}${S.role === r ? `<span class="check">${ic('check', 'sm')}</span>` : '<span class="radio"></span>'}</span><b class="t16">${t}</b><span class="t12 muted">${d}</span></button>`).join('')}</div>
    ${field('Full name', '<input value="Ahmed Mahmoud" readonly>')}${field('Email or phone', '<input value="ahmed.m@example.com" readonly>')}
    <div class="hrow t14 muted"><button class="check" role="checkbox" aria-checked="${S.terms}" aria-label="I agree to the terms and privacy policy" data-a="terms">${ic('check', 'sm')}</button><span>I agree to the terms and privacy policy</span></div>
    <div class="spacer"></div><button class="btn primary" data-go="verify"${S.terms ? '' : ' disabled'}>Continue</button></div>`,

  verify: () => `${status()}${bar('Step 2 of 2')}<div class="body center" style="gap:24px;padding-top:24px"><span style="width:88px;height:88px;border-radius:50%;background:var(--blue-soft);display:grid;place-items:center;color:var(--blue)">${ic('mail', 'xl')}</span>
    <div class="stack g8"><h2 class="h2">Check your email</h2><p class="t16 muted">We sent a 6-digit code to<br><span class="strong" style="color:var(--text)">ahmed.m@example.com</span></p></div>
    <div class="otp" id="otp">${otp()}<input inputmode="numeric" maxlength="6" aria-label="6-digit code" value="${S.code}" data-in="code"></div>
    <p class="t14 muted">Any 6 digits work in this prototype.</p><div class="spacer"></div>
    <button class="btn primary" data-a="verified" id="verify"${S.code.length === 6 ? '' : ' disabled'}>Verify email</button><button class="btn ghost" data-a="back">Use a different email</button></div>`,

  home: () => `${status()}<div class="body" style="gap:18px"><div class="hrow between"><div class="stack"><span class="t14 muted">${greet()},</span><h1 class="h3" tabindex="-1">Ahmed</h1></div><button class="icon-btn filled" data-a="bell" aria-label="Notifications">${ic('bell')}${myOffers() ? '<span class="dot"></span>' : ''}</button></div>
    <button class="card raised hrow" data-a="cars"><span class="tile" style="width:48px;height:48px;color:var(--blue)">${ic('car')}</span><span class="grow stack"><span class="t12 muted">Your car</span><b class="t16">${esc(car().name)}</b></span><span class="t14 link">Change</span></button>
    <div class="search"><button data-a="find">${ic('search')}Part name or OEM number</button><button class="cam" data-go="scan" aria-label="Scan a part">${ic('camera')}</button></div>
    <button class="card hrow" data-go="scan" style="background:linear-gradient(120deg,rgba(226,179,90,.16),rgba(226,179,90,.02));border-color:rgba(226,179,90,.4)"><span class="grow stack g4"><b class="t16 hrow" style="gap:6px">${ic('sparkles', 'sm', 'color:var(--gold)')}Don't know the name?</b><span class="t14 muted">Photograph the old part and we'll identify it.</span></span><span class="btn small gold">Scan</span></button>
    <div class="hrow between"><h2 class="t16 bold">Categories</h2><button class="t14 link" data-a="cat" data-v="">See all</button></div>
    <div class="grid4">${[['disc', 'Brakes'], ['gear', 'Engine'], ['funnel', 'Filters'], ['drop', 'Oils']].map(([i, l]) => `<button class="cat" data-a="cat" data-v="${l}"><span>${ic(i)}</span>${l}</button>`).join('')}</div>
    <div class="hrow between"><h2 class="t16 bold">Shops near you</h2><button class="t14 link" data-a="shops">See all</button></div>
    <div class="hscroll">${['elnour', 'masr', 'amal', 'city'].map((k) => shopCard(SHOPS[k])).join('')}</div></div>${tabs('owner', 'home')}`,

  scan: () => `<img class="bg" src="img/scan-camera.jpg" alt=""><div class="bg-shade shade-camera"></div><div style="position:relative">${status()}<div class="appbar"><button class="icon-btn filled" data-a="back" aria-label="Close">${ic('x')}</button><h1 class="t16 strong" tabindex="-1">Scan a part</h1><button class="icon-btn filled" data-a="toast" data-v="Tip: a clean part number gives the best match." aria-label="Help">${ic('help')}</button></div></div>
    <div class="frame-box" style="width:300px;height:300px"><i></i><i></i><i></i><i></i><span class="scanline" id="line" hidden></span></div><div class="spacer"></div>
    <div style="position:relative;padding:0 20px 36px" class="stack g20"><div class="card hrow" style="background:rgba(12,28,56,.85)" role="status">${ic('sparkles', '', 'color:var(--gold)')}<span class="t14" id="scanmsg">Fit the whole part in the frame, then take the photo.</span></div><div class="hrow" style="justify-content:center"><button class="shutter" data-a="shoot" aria-label="Take the photo"></button></div></div>`,

  result: () => { const p = P('disc'); return `${status()}${bar('Scan result')}<div class="body" style="gap:18px"><div class="card stack g16" style="border-color:rgba(226,179,90,.45)"><div class="hrow" style="gap:16px">${pic(p, 'tile lg')}<div class="stack g4 grow"><span class="t12 gold hrow" style="gap:6px">${ic('sparkles', 'sm')}92% match</span><b class="h3">${p.name}</b><span class="t12 muted">OEM ${p.oem}</span></div></div>${fitBar(p)}</div>
    <div class="stack g8"><h2 class="t16 bold">Available near you</h2><div class="two"><div class="stat"><span class="t12 muted">From</span><span class="v">${egp(low(p))} <span class="t12 muted">EGP</span></span></div><div class="stat"><span class="t12 muted">Shops with stock</span><span class="v">${p.offers.length}</span></div></div></div>
    <div class="stack g8"><h2 class="t16 bold">Not this one? It could also be</h2><button class="card hrow" data-go="part/rear">${pic(P('rear'), 'tile', 'width:48px;height:48px')}<span class="grow stack"><b class="t14">Rear brake disc</b><span class="t12 muted">74% match</span></span>${ic('right')}</button></div>
    <div class="spacer"></div><button class="btn primary" data-go="part/disc">Compare ${p.offers.length} offers</button><button class="btn secondary" data-go="scan">${ic('camera')}Scan again</button></div>`; },

  search: () => `${status()}<div class="body" style="gap:16px"><h1 class="h3" tabindex="-1" style="position:absolute;clip-path:inset(50%)">Search parts</h1><label class="input" style="height:48px">${ic('search')}<input id="q" type="text" enterkeyhint="search" placeholder="Part name or OEM number" aria-label="Part name or OEM number" value="${esc(S.q || S.cat)}" data-in="q" autocomplete="off"><button data-a="clear" aria-label="Clear search" class="icon-btn" style="margin-right:-12px">${ic('x')}</button></label>
    <div class="chips">${chip('flip', 'fits', (S.fits ? ic('check', 'sm') : '') + 'Fits my car', S.fits)}${chip('flip', 'near', 'Nearest', S.near)}${chip('grades', '', S.grade === 'any' ? 'Grade' : cap(S.grade), S.grade !== 'any')}</div>
    <div id="results" class="stack g12" style="flex:1 0 auto">${results()}</div></div>${tabs('owner', 'search')}`,

  part: (id) => { const p = P(id), best = bestOf(p), all = p.offers.filter((o) => S.offerGrade === 'all' || o.grade === S.offerGrade), max = Math.max(...p.offers.map((o) => o.price));
    const list = all.sort(S.sort === 'low' ? (a, b) => a.price - b.price : S.sort === 'near' ? (a, b) => SHOPS[a.shop].km - SHOPS[b.shop].km : (a, b) => score(a, max) - score(b, max));
    const pick = list.find((o) => o.shop === S.pick[p.id]) || list[0], prices = p.offers.map((o) => o.price);
    return `${status()}${bar(p.name, { right: `<button class="icon-btn" data-a="save" data-v="${p.id}" aria-pressed="${!!S.saved[p.id]}" aria-label="Save this part">${ic('heart', '', S.saved[p.id] ? 'fill:var(--blue);color:var(--blue)' : '')}</button>` })}<div class="body" style="gap:14px"><div class="hrow" style="gap:14px">${pic(p)}<div class="stack g4 grow">${p.oem ? `<span class="t12 muted">OEM ${p.oem}</span>` : ''}<span class="t14">${plural(p.offers.length, 'offer')}, <b>${egp(Math.min(...prices))} – ${egp(max)} EGP</b></span></div></div>${fitBar(p)}
    ${seg('ograde', [['all', 'All'], ['original', 'Original'], ['commercial', 'Commercial'], ['imported', 'Imported']], S.offerGrade)}
    <div class="hrow between t14"><span class="muted">Sorted by</span><button class="link hrow" style="gap:4px" data-a="sorts">${{ best: 'Best value', low: 'Lowest price', near: 'Nearest shop' }[S.sort]}${ic('down', 'sm')}</button></div>
    <div class="stack g12">${list.map((o) => { const s = SHOPS[o.shop]; return `<button class="offer${o === best ? ' best' : ''}${o === pick ? ' pick' : ''}" data-a="pick" data-v="${o.shop}" data-p="${p.id}" aria-pressed="${o === pick}"><span class="stack g4"><b class="t16">${s.name}</b><span class="meta"><span>${ic('pin', 'sm')}${s.km.toFixed(1)} km</span><span class="gold">${ic('star', 'sm')}${s.rate}</span><span class="${o.stock < 3 ? 'amber' : 'green'}">${o.stock < 3 ? o.stock + ' left' : 'In stock'}</span></span>${o === best ? '<span class="tag-best">Best value</span>' : ''}</span><span class="stack g4" style="align-items:flex-end"><span class="price">${egp(o.price)} <small>EGP</small></span>${badge(o.grade)}</span><span class="ladder"><b style="width:${Math.round(o.price / max * 100)}%"></b></span></button>`; }).join('') || `<p class="t14 muted" style="padding:20px 0;text-align:center">No ${S.offerGrade} offers for this part yet.</p>`}</div></div>
    ${pick ? `<div class="sheet stack g8" style="padding-bottom:24px"><div class="hrow between t14"><span class="muted">${SHOPS[pick.shop].name}</span><b>${egp(pick.price)} EGP</b></div><div class="two"><button class="btn secondary" data-a="reserve" data-p="${p.id}" data-v="${pick.shop}">Reserve</button><button class="btn primary" data-a="add" data-p="${p.id}" data-v="${pick.shop}">Add to cart</button></div></div>` : ''}`; },

  request: () => `${status()}${bar('Request a part')}<div class="body" style="gap:18px"><div class="stack g8"><h2 class="h2">Can't find it? Ask the shops.</h2><p class="t14 muted">Shops near you see your request and reply with a price.</p></div>
    <div class="field"><span class="t14 muted" style="font-weight:500">For</span><button class="input" data-a="cars">${ic('car')}<span class="val">${esc(car().name)}</span>${ic('down')}</button></div>
    ${field('Part name', `<input id="rname" data-in="draft.name" placeholder="Left headlight" value="${esc(S.draft.name)}" maxlength="60">`, '<span class="err" id="rerr" role="alert"></span>')}
    <label class="field"><span class="t14 muted" style="font-weight:500">Details (optional)</span><span class="input textarea"><textarea data-in="draft.details" maxlength="200" placeholder="Heated, with blind-spot light">${esc(S.draft.details)}</textarea></span></label>
    <div class="field"><span class="t14 muted" style="font-weight:500">Grade</span><div class="chips">${['any', 'original', 'commercial', 'imported'].map((g) => chip('rgrade', g, cap(g), S.draft.grade === g)).join('')}</div></div>
    <button class="card hrow dash" data-a="rphoto" aria-pressed="${S.draft.photo}">${S.draft.photo ? `${ic('check')}<span class="t14">Sample photo added. Tap to remove</span>` : `${ic('camera')}<span class="t14">Add a photo of the part</span>`}</button>
    <div class="spacer"></div><button class="btn primary" data-a="send">Send to ${Object.keys(SHOPS).length} shops</button></div>`,

  requests: () => { const l = S.reqs.filter((r) => r.mine); return `${status()}<div class="body" style="gap:14px"><div class="hrow between"><h1 class="h3" tabindex="-1">My requests</h1><button class="btn small primary" data-go="request">New request</button></div>${l.map((r) => `<div class="card stack g12"><div class="hrow between"><span class="badge ${r.taken ? 'stock' : r.offers.length ? 'new' : 'commercial'}">${r.taken ? 'Offer accepted' : r.offers.length ? plural(r.offers.length, 'offer') : 'Waiting for shops'}</span><span class="t12 muted">${r.ago}</span></div><div class="stack g4"><b class="t16">${esc(r.name)}</b><span class="t14 muted">${esc(r.car)}, ${r.grade === 'any' ? 'any grade' : r.grade}</span></div>${r.taken ? '' : r.offers.map((o, i) => `<div class="hrow between" style="border-top:1px solid var(--line);padding-top:12px"><span class="stack g4 grow"><b class="t14">${SHOPS[o.shop].name}</b><span class="hrow" style="gap:8px"><b class="t14">${egp(o.price)} EGP</b>${badge(o.grade)}</span></span><button class="btn small secondary" data-a="accept" data-v="${r.id}" data-i="${i}">Accept</button></div>`).join('')}${!r.offers.length ? `<button class="btn secondary" style="height:44px" data-a="toseller">${ic('store')}See it as a shop</button>` : ''}</div>`).join('')}</div>${tabs('owner', 'requests')}`; },

  cart: () => `${status()}${bar('Cart', { back: false })}<div class="body" style="gap:14px">${S.cart.length ? `${cartShops().map((k) => `<div class="card stack g12"><div class="hrow t14">${ic('store', 'sm')}<b>${SHOPS[k].name}</b><span class="muted">${SHOPS[k].km.toFixed(1)} km</span></div><div class="divider"></div>${S.cart.map((l, i) => l.shop !== k ? '' : `<div class="hrow">${pic(l, 'tile', 'width:56px;height:56px')}<div class="grow stack g4"><b class="t14">${esc(l.name)}</b><span style="display:flex">${badge(l.grade)}</span><b class="t16">${egp(l.price)} EGP</b></div><div class="qty"><button data-a="qty" data-i="${i}" data-v="-1" aria-label="${l.qty === 1 ? 'Remove' : 'One less'}">${ic(l.qty === 1 ? 'x' : 'minus', 'sm')}</button><b aria-label="Quantity">${l.qty}</b><button data-a="qty" data-i="${i}" data-v="1" aria-label="One more"${l.qty >= (l.stock || 9) ? ' disabled style="opacity:.35"' : ''}>${ic('plus', 'sm')}</button></div></div>`).join('')}</div>`).join('')}<div class="spacer"></div>${totals()}<button class="btn primary" data-go="checkout">Checkout</button>` : empty('cart', 'Your cart is empty', 'Compare shops for a part and add the offer you like.', '<button class="btn primary small" data-a="cat" data-v="">Find a part</button>')}</div>${tabs('owner', 'cart')}`,

  checkout: () => { if (!S.cart.length) return V.cart(); const d = S.mode === 'delivery'; return `${status()}${bar('Checkout')}<div class="body" style="gap:18px">${seg('mode', [['delivery', ic('truck', 'sm') + 'Delivery'], ['pickup', ic('store', 'sm') + 'Pick up']], S.mode)}
    ${d ? `<div class="stack g8"><h2 class="t16 bold">Deliver to</h2><button class="card hrow" data-a="address">${ic('pin', '', 'color:var(--blue)')}<span class="grow stack"><b class="t14">Home</b><span class="t12 muted">${esc(S.address)}</span></span><span class="t14 link">Edit</span></button><span class="t12 muted hrow" style="gap:6px">${ic('clock', 'sm')}Arrives today, 6 – 9 pm</span></div>` : `<div class="stack g8"><h2 class="t16 bold">Pick up from</h2>${cartShops().map((k) => `<div class="card hrow">${ic('store', '', 'color:var(--blue)')}<span class="grow stack"><b class="t14">${SHOPS[k].name}</b><span class="t12 muted">${SHOPS[k].area}, ${SHOPS[k].km.toFixed(1)} km</span></span></div>`).join('')}</div>`}
    <div class="stack g8" role="radiogroup" aria-label="Pay with"><h2 class="t16 bold">Pay with</h2>${[['cash', 'cash', d ? 'Cash on delivery' : 'Cash at the shop', d ? 'Pay when the parts arrive' : 'Pay when you collect the parts'], ['card', 'card', 'Debit or credit card', 'Visa, Mastercard, Meeza'], ['wallet', 'wallet', 'Mobile wallet', 'Pay from your phone wallet']].map(([k, i, t, s]) => `<button role="radio" aria-checked="${S.pay === k}" class="card hrow${S.pay === k ? ' sel' : ''}" data-a="pay" data-v="${k}">${ic(i)}<span class="grow stack"><b class="t14">${t}</b><span class="t12 muted">${s}</span></span><span class="radio${S.pay === k ? ' on' : ''}"></span></button>`).join('')}</div>
    <div class="spacer"></div>${totals()}<button class="btn primary" data-a="place">Place order</button></div>`; },

  placed: () => { const o = S.orders[0]; if (!o) return V.cart(); return `${status()}<div class="body" style="gap:22px;padding-top:40px"><div class="stack g16" style="align-items:center;text-align:center"><span style="width:88px;height:88px;border-radius:50%;background:var(--green);display:grid;place-items:center;color:#06281A;box-shadow:0 0 0 12px var(--green-soft)">${ic('check', 'xl', 'stroke-width:2.6')}</span><h1 class="h2" tabindex="-1">Order placed</h1><p class="t16 muted">${plural(new Set(o.items.map((l) => l.shop)).size, 'shop')} received your order. You'll get a message when it's ready.</p></div><div class="card stack g16"><div class="hrow between t14"><span class="muted">Order</span><b>${o.id}</b></div><div class="hrow between t14"><span class="muted">Total, ${{ cash: 'cash', card: 'card', wallet: 'wallet' }[o.pay]}</span><b>${egp(o.total)} EGP</b></div><div class="divider"></div>${timeline(o)}</div><div class="spacer"></div><button class="btn primary" data-go="order/${o.id}">Track order</button><button class="btn ghost" data-go="home">Back to home</button></div>`; },

  order: (id) => { const o = S.orders.find((x) => x.id === id); if (!o) return V.orders(); return `${status()}${bar(o.id)}<div class="body" style="gap:18px"><div class="card">${timeline(o)}</div><div class="card stack g12">${o.items.map((l) => `<div class="hrow">${pic(l, 'tile', 'width:48px;height:48px')}<span class="grow stack"><b class="t14">${esc(l.name)}${l.qty > 1 ? ` × ${l.qty}` : ''}</b><span class="t12 muted">${SHOPS[l.shop].name}</span></span><b class="t14">${egp(l.price * l.qty)}</b></div>`).join('')}<div class="divider"></div><div class="hrow between t14"><span class="muted">${o.mode === 'delivery' ? 'Delivery included' : 'Pick up'}</span><b>${egp(o.total)} EGP</b></div></div><div class="spacer"></div>${o.step < 3 ? `<button class="btn secondary" data-a="advance" data-v="${o.id}">${ic('clock')}Skip to the next step</button>` : '<button class="btn primary" data-go="home">Back to home</button>'}</div>`; },

  orders: () => `${status()}${bar('Orders')}<div class="body" style="gap:14px">${S.orders.map((o) => `<button class="card hrow" data-go="order/${o.id}">${pic(o.items[0], 'tile', 'width:48px;height:48px')}<span class="grow stack g4"><b class="t14">${o.id}</b><span class="t12 muted">${plural(o.items.length, 'part')}, ${egp(o.total)} EGP</span><span class="t12 ${o.step > 2 ? 'green' : 'blue'}">${steps(o)[o.step]}</span></span>${ic('right')}</button>`).join('') || empty('list', 'No orders yet', 'Your orders and their progress will show here.', '<button class="btn primary small" data-go="home">Go to home</button>')}</div>${tabs('owner', 'account')}`,

  account: () => `${status()}<div class="body" style="gap:18px"><div class="hrow" style="gap:16px;padding-top:8px"><span class="avatar" aria-hidden="true">AM</span><div class="stack g4"><h1 class="h3" tabindex="-1">Ahmed Mahmoud</h1><span class="t14 muted">ahmed.m@example.com</span></div></div>
    <div class="stack g8"><div class="hrow between"><h2 class="t16 bold">My garage</h2><button class="t14 link" data-a="addcar">Add car</button></div>${S.cars.map((c) => `<button class="card hrow${c.id === S.car ? ' sel' : ''}" data-a="setcar" data-v="${c.id}" aria-pressed="${c.id === S.car}">${ic('car', '', c.id === S.car ? 'color:var(--blue)' : '')}<span class="grow stack"><b class="t14">${esc(c.name)}</b><span class="t12 muted">${c.info}</span></span>${c.id === S.car ? '<span class="badge new plain">Active</span>' : ''}</button>`).join('')}</div>
    <div class="list">${li('list', 'Orders', 'go', 'orders', S.orders.length ? `<span class="t14 muted">${S.orders.length}</span>` : '')}${li('wrench', 'Part requests', 'go', 'requests', myOffers() ? `<span class="badge new plain">${plural(myOffers(), 'offer')}</span>` : '')}${li('pin', 'Address', 'a', 'address')}${li('store', 'Sell on Pharox', 'a', 'toseller')}${li('info', 'About this prototype', 'a', 'about')}${li('logout', 'Sign out', 'a', 'signout')}</div></div>${tabs('owner', 'account')}`,

  dashboard: () => `${status()}<div class="body" style="gap:16px"><div class="hrow between"><div class="stack"><span class="t14 muted">El-Nour Auto Parts</span><h1 class="h3" tabindex="-1">Dashboard</h1></div>${openToggle()}</div>
    <div class="two"><div class="stat"><span class="t12 muted">Sales this month</span><span class="v">45,200</span><span class="t12 green hrow" style="gap:4px">${ic('trend', 'sm')}22% vs last month</span></div><button class="stat" data-go="sales"><span class="t12 muted">Orders</span><span class="v">${128 + elnourOrders().length}</span><span class="t12 green hrow" style="gap:4px">${ic('trend', 'sm')}8%</span></button><button class="stat" data-go="products"><span class="t12 muted">Parts listed</span><span class="v">${S.products.length}</span><span class="t12 amber">${S.products.filter((p) => p.stock < 4).length} low on stock</span></button><div class="stat"><span class="t12 muted">Rating</span><span class="v">4.8</span><span class="t12 muted">320 reviews</span></div></div>
    <div class="card stack g12"><div class="hrow between"><h2 class="t16 bold">Sales, last 8 weeks</h2><span class="t12 muted">EGP</span></div><svg viewBox="0 0 320 120" style="width:100%;height:120px" role="img" aria-label="Sales rising over the last eight weeks"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D8BFF" stop-opacity=".35"/><stop offset="1" stop-color="#3D8BFF" stop-opacity="0"/></linearGradient></defs><path d="M0 96 L45 84 L90 88 L135 66 L180 72 L225 48 L270 40 L314 18 L314 120 L0 120Z" fill="url(#ga)"/><path d="M0 96 L45 84 L90 88 L135 66 L180 72 L225 48 L270 40 L314 18" fill="none" stroke="#3D8BFF" stroke-width="2.5" stroke-linejoin="round"/><circle cx="314" cy="18" r="5" fill="#3D8BFF" stroke="#0C1C38" stroke-width="3"/></svg></div>
    <button class="card hrow" data-go="inbox"><span class="tile" style="width:44px;height:44px;color:var(--blue)">${ic('message')}</span><span class="grow stack"><b class="t14">${newReqs() ? plural(newReqs(), 'new part request') : 'No new part requests'}</b><span class="t12 muted">Customers within 10 km</span></span>${newReqs() ? '<span class="btn small primary">Reply</span>' : ic('right')}</button></div>${tabs('seller', 'dashboard')}`,

  products: () => `${status()}<div class="body" style="gap:14px"><div class="hrow between"><h1 class="h3" tabindex="-1">Products</h1><button class="btn small primary" data-a="newpart">Add a part</button></div>${S.products.map((p) => `<div class="card hrow">${pic(p, 'tile', 'width:56px;height:56px')}<span class="grow stack g4"><b class="t14">${esc(p.name)}</b><span style="display:flex">${badge(p.grade)}</span></span><span class="stack g4" style="align-items:flex-end"><b class="t14">${egp(p.price)} EGP</b><span class="t12 ${p.stock < 4 ? 'amber' : 'muted'}">${p.stock} in stock</span></span></div>`).join('')}</div>${tabs('seller', 'products')}`,

  add: () => { const a = S.add, st = (n, l) => `<span class="s${a.step >= n ? ' on' : ''}"${a.step === n ? ' aria-current="step"' : ''}><i>${n}</i>${l}</span>`;
    const inner = a.step === 1 ? `${field('Part name', `<input data-in="add.name" value="${esc(a.name)}" maxlength="60">`)}${field('OEM number', `<input data-in="add.oem" value="${esc(a.oem)}" maxlength="20">`, '<span class="hint">Buyers can search by this number.</span>')}<div class="field"><span class="t14 muted" style="font-weight:500">Grade</span>${seg('agrade', [['original', 'Original'], ['commercial', 'Commercial'], ['imported', 'Imported']], a.grade)}</div>
      ${a.fits.length ? `<div class="field"><span class="t14 muted" style="font-weight:500">Fits</span><div class="chips" style="flex-wrap:wrap">${a.fits.map((f, i) => `<button class="chip" data-a="unfit" data-i="${i}" aria-label="Remove ${f}">${f} ${ic('x', 'sm')}</button>`).join('')}</div></div>` : ''}<div class="two">${field('Price (EGP)', `<input data-in="add.price" inputmode="numeric" value="${esc(a.price)}" maxlength="6">`)}${field('In stock', `<input data-in="add.stock" inputmode="numeric" value="${esc(a.stock)}" maxlength="4">`)}</div><span class="err" id="aerr" role="alert"></span>`
      : a.step === 2 ? `<div class="stack g8"><h2 class="h3">Show buyers the real part</h2><p class="t14 muted">A photo of your own stock helps people trust the grade.</p></div>${a.photo ? `<span class="tile" style="width:100%;height:240px"><img src="img/part-brake-pads.jpg" alt="Sample photo of brake pads"></span>` : ''}<button class="card hrow dash" data-a="aphoto">${ic(a.photo ? 'x' : 'camera')}<span class="t14">${a.photo ? 'Remove the photo' : 'Add a sample photo'}</span></button>`
      : `<h2 class="h3">Check it, then publish</h2><div class="card hrow">${pic({ img: a.photo && 'part-brake-pads', icon: 'box' })}<span class="grow stack g4"><b class="t16">${esc(a.name)}</b><span style="display:flex">${badge(a.grade)}</span></span></div><div class="stack g8 t14">${[['OEM number', a.oem || 'None'], ['Price', egp(a.price) + ' EGP'], ['In stock', a.stock], ['Fits', a.fits.join(', ') || 'Not set']].map(([k, v]) => `<div class="hrow between"><span class="muted">${k}</span><span style="text-align:right">${esc(v)}</span></div>`).join('')}</div>`;
    return `${status()}${bar('Add a part', { icon: a.step > 1 ? 'left' : 'x' }).replace('data-a="back"', 'data-a="addback"')}<div class="body" style="gap:16px"><div class="stepper">${st(1, 'Details')}<span class="bar"></span>${st(2, 'Photos')}<span class="bar"></span>${st(3, 'Review')}</div>${inner}<div class="spacer"></div><button class="btn primary" data-a="addnext">${['Next: photos', a.photo ? 'Next: review' : 'Skip photos', 'Publish part'][a.step - 1]}</button></div>`; },

  inbox: () => { const l = S.reqs.filter((r) => r.status === S.sellTab); return `${status()}<div class="body" style="gap:14px"><h1 class="h3" tabindex="-1">Part requests</h1>${seg('selltab', [['new', `New (${newReqs()})`], ['offered', 'Offered'], ['won', 'Won']], S.sellTab)}${l.map((r) => `<div class="card stack g12"${r.mine && r.fresh ? ' style="border-color:var(--blue)"' : ''}><div class="hrow between"><span class="badge ${r.status === 'won' ? 'stock' : 'new'}">${r.mine && r.fresh ? 'Your request' : cap(r.status)}</span><span class="t12 muted">${r.ago}</span></div><div class="hrow">${r.img ? pic(r, 'thumb', 'width:56px;height:56px') : ''}<span class="stack g4 grow"><b class="t16">${esc(r.name)}</b><span class="t14 muted">${esc(r.car)}, ${r.grade === 'any' ? 'any grade' : r.grade}</span>${r.details ? `<span class="t14">${esc(r.details)}</span>` : ''}</span></div><span class="t12 muted hrow" style="gap:4px">${ic('pin', 'sm')}${r.where}</span>${r.have ? `<span class="t14 green hrow" style="gap:6px">${ic('check', 'sm')}You have ${r.have} matching in stock</span>` : ''}${r.status === 'new' ? `<button class="btn ${r.have || r.fresh ? 'primary' : 'secondary'}" style="height:44px" data-a="offer" data-v="${r.id}">Send offer</button>` : `<b class="t14">Your offer: ${egp(r.sent)} EGP</b>`}</div>`).join('') || empty('message', S.sellTab === 'won' ? 'No accepted offers yet' : S.sellTab === 'offered' ? 'No open offers' : 'No new requests', S.sellTab === 'won' ? 'When a customer accepts your offer it moves here.' : 'Requests you answer will show here.', '')}</div>${tabs('seller', 'inbox')}`; },

  sales: () => `${status()}<div class="body" style="gap:14px"><h1 class="h3" tabindex="-1">Orders</h1>${[...elnourOrders().map((o) => [o.id, o.items.filter((l) => l.shop === 'elnour').map((l) => l.name).join(', '), steps(o)[o.step], 'blue']), ['PX-20466', 'Oil filter', 'On the way', 'blue'], ['PX-20451', 'Front brake pads set', 'Delivered', 'green'], ['PX-20438', 'Air filter', 'Delivered', 'green']].map(([id, n, st, c]) => `<div class="card hrow"><span class="grow stack g4"><b class="t14">${id}</b><span class="t14 muted">${esc(n)}</span></span><span class="t12 strong ${c}">${st}</span></div>`).join('')}</div>${tabs('seller', 'sales')}`,

  shop: () => `${status()}<div class="body" style="gap:18px"><span class="tile" style="width:100%;height:160px"><img src="img/shop-1.jpg" alt="Shelves of parts at the shop"></span><div class="hrow between"><div class="stack g4"><h1 class="h3" tabindex="-1">El-Nour Auto Parts</h1><span class="t14 muted">Tawfikia, Cairo</span><span class="t14 gold hrow" style="gap:4px">${ic('star', 'sm')}4.8 (320)</span></div>${openToggle()}</div><p class="t14 muted">${S.open ? 'Customers can see your offers now.' : 'Your offers are hidden until you open again.'}</p><div class="spacer"></div><button class="btn secondary" data-a="todriver">${ic('car')}Switch to the driver side</button></div>${tabs('seller', 'shop')}`,
};

const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
const otp = () => [0, 1, 2, 3, 4, 5].map((i) => `<span class="${i === S.code.length ? 'active' : ''}">${S.code[i] || ''}</span>`).join('');
const li = (i, l, kind, v, extra = '') => `<button class="li" data-${kind}="${v}"><span class="ic">${ic(i)}</span><span class="grow">${l}</span>${extra}${ic('right')}</button>`;
const openToggle = () => `<div class="hrow" style="gap:8px"><span class="t12 strong ${S.open ? 'green' : 'muted'}">${S.open ? 'Open' : 'Closed'}</span><button class="toggle" role="switch" aria-checked="${S.open}" aria-label="Shop is open" data-a="open"></button></div>`;
const shopCard = (s) => `<button class="card shop-card hrow" style="padding:10px;gap:10px" data-a="shop" data-v="${s.id}"><span class="thumb" style="width:56px;height:56px;display:grid;place-items:center;color:var(--text-2)">${s.img ? `<img src="img/${s.img}.jpg" alt="">` : ic('store')}</span><span class="stack g4 grow"><b class="t14">${s.name}</b><span class="t12 muted hrow" style="gap:4px">${ic('pin', 'sm')}${s.area}, ${s.km.toFixed(1)} km</span><span class="t12 gold hrow" style="gap:4px">${ic('star', 'sm')}${s.rate} (${s.reviews})</span></span></button>`;
const elnourOrders = () => S.orders.filter((o) => o.items.some((l) => l.shop === 'elnour'));
const steps = (o) => ['Order placed', 'Shops confirming', ...(o.mode === 'delivery' ? ['On the way', 'Delivered'] : ['Ready to collect', 'Collected'])];
const timeline = (o) => `<div class="timeline">${steps(o).map((s, i) => { const d = i < o.step || o.step === 3, n = i === o.step && !d; return `<div class="tl ${d ? 'done' : n ? 'now' : ''}"><span class="dot">${d ? ic('check', 'sm') : ''}</span><div class="stack"><b class="t14${d || n ? '' : ' muted'}">${s}</b>${i === 0 ? `<span class="t12 muted">${o.time}</span>` : ''}</div></div>`; }).join('')}</div>`;
const totals = () => `<div class="stack g8 t14"><div class="hrow between"><span class="muted">Parts (${cartCount()})</span><span>${egp(partsTotal())} EGP</span></div><div class="hrow between"><span class="muted">${S.mode === 'delivery' ? `Delivery from ${plural(cartShops().length, 'shop')}` : 'Pick up'}</span><span>${delivery() ? egp(delivery()) + ' EGP' : 'Free'}</span></div><div class="divider"></div><div class="hrow between t16"><b>Total</b><b>${egp(partsTotal() + delivery())} EGP</b></div></div>`;
function results() {
  const q = S.q.trim().toLowerCase().replace(/\s+/g, ' ');
  const match = PARTS.filter((p) => (!S.cat || p.cat === S.cat) && (!q || `${p.name} ${p.cat} ${p.oem} ${p.oem.replace('-', '')}`.toLowerCase().includes(q)) && (S.grade === 'any' || p.offers.some((o) => o.grade === S.grade)));
  let l = S.fits ? match.filter(fitsCar) : match;
  if (S.near) l = [...l].sort((a, b) => nearest(a) - nearest(b));
  if (!l.length) {
    const other = match.length, name = S.q || S.cat;
    return other ? empty('car', `Nothing listed for your ${esc(car().name)}`, `${plural(other, 'part')} matched for other cars.`, '<button class="btn small primary" data-a="flip" data-v="fits">Show all cars</button><button class="btn ghost" data-a="ask">Ask the shops instead</button>') : empty('search', `No parts match “${esc(name)}”`, 'Ask the shops near you and they\'ll reply with a price.', '<button class="btn small primary" data-a="ask">Ask the shops</button>');
  }
  const shops = new Set(l.flatMap((p) => p.offers.map((o) => o.shop))).size;
  return `<span class="t14 muted" role="status">${plural(l.length, 'part')} from ${plural(shops, 'shop')}${S.fits ? `, for ${esc(car().name)}` : ''}</span>` + l.map((p) => { const g = [...new Set(p.offers.map((o) => o.grade))]; return `<button class="card hrow" data-go="part/${p.id}">${pic(p)}<span class="grow stack g4"><b class="t16">${p.name}</b><span class="hrow" style="gap:6px">${badge(g[0])}${g.length > 1 ? `<span class="badge commercial plain">+${g.length - 1}</span>` : ''}</span><span class="t14">from <b>${egp(low(p))} EGP</b> <span class="muted">at ${plural(p.offers.length, 'shop')}</span></span></span>${ic('right')}</button>`; }).join('');
}

/* ---------- Render, sheet, toast ---------- */
function render(keep) {
  const [name, arg] = route, top = keep && $('.body', app)?.scrollTop, act = keep && document.activeElement, sel = act?.dataset?.a && `[data-a="${act.dataset.a}"]${act.dataset.v !== undefined ? `[data-v="${act.dataset.v}"]` : ''}${act.dataset.i !== undefined ? `[data-i="${act.dataset.i}"]` : ''}`;
  timers.forEach(clearTimeout); timers = [];
  app.innerHTML = (V[name] || V.home)(arg);
  if (keep) { const b = $('.body', app); if (b) b.scrollTop = top; if (sel) $(sel, app)?.focus({ preventScroll: true }); }
  else $('h1', app)?.focus({ preventScroll: true });
  if (name === 'splash') timers.push(setTimeout(() => location.replace('#signin'), 1600));
}
let back = null;
function sheet(title, html) {
  closeSheet(); back = document.activeElement?.dataset?.a;
  app.insertAdjacentHTML('beforeend', `<div class="veil" data-veil><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="hrow between"><h2 class="h3" tabindex="-1">${title}</h2><button class="icon-btn" data-a="close" aria-label="Close">${ic('x')}</button></div>${html}</div></div>`);
  [...app.children].forEach((c) => { if (!c.matches('.veil,.toast')) c.inert = true; });
  $('.veil h2', app).focus();
}
function closeSheet() { const v = $('.veil', app); if (!v) return; v.remove(); [...app.children].forEach((c) => { c.inert = false; }); if (back) $(`[data-a="${back}"]`, app)?.focus({ preventScroll: true }); }
let tt;
function toast(m) { clearTimeout(tt); $('.toast', app)?.remove(); app.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${esc(m)}</div>`); tt = setTimeout(() => $('.toast', app)?.remove(), 2800); }
const finish = (t) => { done.add(t); $(`[data-task="${t}"]`)?.classList.add('done'); };
function addLine(l) { const x = S.cart.find((c) => c.name === l.name && c.shop === l.shop); if (x) x.qty = Math.min(x.qty + 1, l.stock || 9); else S.cart.push({ ...l, qty: 1 }); }
const line = (p, shop) => { const o = p.offers.find((x) => x.shop === shop); return { name: p.name, img: p.img, icon: p.icon, shop, price: o.price, grade: o.grade, stock: o.stock }; };

/* ---------- Actions ---------- */
const A = {
  back: () => (depth > 1 ? history.back() : go('home')),
  close: closeSheet,
  toast: (d) => toast(d.v),
  role: (d) => { S.role = d.v; render(1); },
  terms: () => { S.terms = !S.terms; render(1); },
  verified: () => go(S.role === 'seller' ? 'dashboard' : 'home'),
  about: () => sheet('About this prototype', '<p class="t14 muted">PHAROX is a concept by Ahmed Reda. Shops, prices and orders are sample data, the scan always recognises the same photo, and nothing you type leaves this page.</p><div class="tag-links"><a class="btn secondary" href="https://www.behance.net/gallery/260515155/PHAROX-car-spare-parts-app-UXUI-case-study" target="_blank" rel="noopener">Read the case study</a><a class="btn secondary" href="https://ahmed-reda-portfolio-zeta.vercel.app/en" target="_blank" rel="noopener">Ahmed Reda\'s portfolio</a></div>'),
  signout: () => { S = fresh(); go('signin'); },
  bell: () => sheet('Notifications', myOffers() ? `<button class="card hrow" data-go="requests"><span class="tile" style="width:44px;height:44px;color:var(--blue)">${ic('message')}</span><span class="grow stack"><b class="t14">${plural(myOffers(), 'offer')} on your part requests</b><span class="t12 muted">Compare them and accept one</span></span>${ic('right')}</button>` : '<p class="t14 muted">You\'re up to date.</p>'),
  cars: () => sheet('Which car is it for?', S.cars.map((c) => `<button class="card hrow${c.id === S.car ? ' sel' : ''}" data-a="setcar" data-v="${c.id}">${ic('car')}<span class="grow stack"><b class="t14">${esc(c.name)}</b><span class="t12 muted">${c.info}</span></span><span class="radio${c.id === S.car ? ' on' : ''}"></span></button>`).join('') + '<button class="btn ghost" data-a="addcar">Add another car</button>'),
  setcar: (d) => { const ch = S.car !== d.v; S.car = d.v; closeSheet(); render(1); if (ch) toast(`Now showing parts for your ${car().name}`); },
  addcar: () => { sheet('Add a car', `${field('Make, model and year', '<input id="newcar" placeholder="Toyota Corolla 2018" maxlength="40">', '<span class="err" id="cerr" role="alert"></span>')}<button class="btn primary" data-a="savecar">Save car</button>`); $('#newcar').focus(); },
  savecar: () => { const n = $('#newcar').value.trim(); if (n.length < 3) { $('#cerr').textContent = 'Enter the make, model and year.'; return; } const id = 'c' + S.cars.length; S.cars.push({ id, name: n, info: 'Added by you' }); A.setcar({ v: id }); },
  find: () => { S.q = ''; S.cat = ''; go('search'); setTimeout(() => $("#q")?.focus(), 80); },
  cat: (d) => { S.cat = d.v; S.q = ''; S.grade = 'any'; go('search'); },
  clear: () => { S.q = S.cat = ''; $('#q').value = ''; $('#results').innerHTML = results(); $('#q').focus(); },
  flip: (d) => { S[d.v] = !S[d.v]; render(1); },
  grades: () => sheet('Part grade', [['any', 'Any grade', 'Show everything'], ['original', 'Original', 'Made by the car maker'], ['commercial', 'Commercial', 'Local or generic brand'], ['imported', 'Imported', 'Brand from abroad']].map(([v, t, s]) => `<button class="card hrow${S.grade === v ? ' sel' : ''}" data-a="setgrade" data-v="${v}"><span class="grow stack"><b class="t14">${t}</b><span class="t12 muted">${s}</span></span><span class="radio${S.grade === v ? ' on' : ''}"></span></button>`).join('')),
  setgrade: (d) => { S.grade = d.v; closeSheet(); render(1); },
  ask: () => { S.draft.name = S.q; go('request'); },
  shops: () => sheet('Shops near you', Object.values(SHOPS).map(shopCard).join('').replaceAll('card shop-card', 'card')),
  shop: (d) => { const s = SHOPS[d.v]; sheet(s.name, `<span class="t14 muted">${s.area}, ${s.km.toFixed(1)} km away. Rated ${s.rate} by ${s.reviews} people.</span>` + PARTS.filter((p) => p.offers.some((o) => o.shop === s.id)).map((p) => `<button class="card hrow" data-a="fromshop" data-p="${p.id}" data-v="${s.id}">${pic(p, 'tile', 'width:48px;height:48px')}<span class="grow stack"><b class="t14">${p.name}</b><span class="t12 ${fitsCar(p) ? 'green' : 'amber'}">${fitsCar(p) ? 'Fits your car' : 'Not listed for your car'}</span></span><b class="t14">${egp(p.offers.find((o) => o.shop === s.id).price)} EGP</b></button>`).join('')); },
  fromshop: (d) => { S.pick[d.p] = d.v; S.offerGrade = 'all'; go('part/' + d.p); },
  shoot: (d, el) => { el.disabled = true; $('#line').hidden = false; $('#scanmsg').textContent = 'Looking for a match…'; timers.push(setTimeout(() => { S.scanned = true; location.replace('#result'); }, 1900)); },
  ograde: (d) => { S.offerGrade = d.v; render(1); },
  sorts: () => sheet('Sort offers', [['best', 'Best value', 'Price, grade, distance, rating and stock together'], ['low', 'Lowest price', 'Cheapest first'], ['near', 'Nearest shop', 'Closest first']].map(([v, t, s]) => `<button class="card hrow${S.sort === v ? ' sel' : ''}" data-a="setsort" data-v="${v}"><span class="grow stack"><b class="t14">${t}</b><span class="t12 muted">${s}</span></span><span class="radio${S.sort === v ? ' on' : ''}"></span></button>`).join('')),
  setsort: (d) => { S.sort = d.v; S.pick = {}; closeSheet(); render(1); if ($('.body', app)) $('.body', app).scrollTop = 0; if (d.v === 'low') finish('compare'); },
  pick: (d) => { S.pick[d.p] = d.v; render(1); },
  save: (d) => { S.saved[d.v] = !S.saved[d.v]; render(1); toast(S.saved[d.v] ? 'Part saved' : 'Removed from saved parts'); },
  add: (d) => { const p = P(d.p); addLine(line(p, d.v)); render(1); sheet('Added to cart', `<div class="hrow">${pic(p, 'tile', 'width:56px;height:56px')}<span class="grow stack"><b class="t16">${p.name}</b><span class="t14 muted">${SHOPS[d.v].name}</span></span></div>${fitsCar(p) ? '' : fitBar(p)}<button class="btn primary" data-go="cart">Go to cart</button><button class="btn ghost" data-a="close">Keep comparing</button>`); },
  reserve: (d) => { addLine(line(P(d.p), d.v)); S.mode = 'pickup'; go('checkout'); },
  qty: (d) => { const l = S.cart[d.i]; l.qty += +d.v; if (l.qty < 1) { S.cart.splice(d.i, 1); render(1); toast(`${l.name} removed`); } else render(1); },
  mode: (d) => { S.mode = d.v; render(1); },
  pay: (d) => { S.pay = d.v; render(1); },
  address: () => sheet('Delivery address', `${field('Street, area and city', `<input id="addr" value="${esc(S.address)}" maxlength="90">`)}<button class="btn primary" data-a="saveaddr">Save address</button>`),
  saveaddr: () => { const v = $('#addr').value.trim(); if (v) S.address = v; closeSheet(); render(1); toast('Address saved'); },
  place: () => { S.orders.unshift({ id: 'PX-' + (20481 + S.orders.length), items: S.cart, mode: S.mode, pay: S.pay, total: partsTotal() + delivery(), step: 1, time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }); if (S.scanned && S.cart.some((l) => l.name.includes('disc'))) finish('scan'); S.cart = []; S.mode = 'delivery'; location.replace('#placed'); },
  advance: (d) => { S.orders.find((o) => o.id === d.v).step++; render(1); },
  rgrade: (d) => { S.draft.grade = d.v; render(1); },
  rphoto: () => { S.draft.photo = !S.draft.photo; render(1); },
  send: () => { const r = S.draft, n = r.name.trim(); if (n.length < 3) { $('#rerr').textContent = 'Enter the part name so shops know what to look for.'; $('#rname').focus(); return; } S.reqs.unshift({ id: Date.now(), name: n, details: r.details.trim(), car: car().name, grade: r.grade, ago: 'Just now', where: 'Nasr City, 3.4 km', img: r.photo ? 'part-rear-disc' : '', status: 'new', mine: true, fresh: true, offers: [] }); S.draft = fresh().draft; location.replace('#requests'); setTimeout(() => toast('Sent. Open it as a shop to send yourself an offer.'), 120); },
  accept: (d) => { const r = S.reqs.find((x) => x.id === +d.v), o = r.offers[d.i]; r.taken = true; if (o.shop === 'elnour') r.status = 'won'; addLine({ name: r.name, img: r.img, icon: 'wrench', ...o }); go('cart'); },
  toseller: () => { S.sellTab = 'new'; go(S.reqs.some((r) => r.fresh && r.status === 'new') ? 'inbox' : 'dashboard'); },
  todriver: () => go('home'),
  open: () => { S.open = !S.open; render(1); },
  selltab: (d) => { S.sellTab = d.v; render(1); },
  offer: (d) => { const r = S.reqs.find((x) => x.id === +d.v); S.og = r.grade === 'any' ? 'original' : r.grade; sheet('Send an offer', `<span class="t14 muted">${esc(r.name)} for ${esc(r.car)}</span>${field('Your price (EGP)', `<input id="oprice" inputmode="numeric" maxlength="6" placeholder="850" value="${r.price || ''}">`, '<span class="err" id="oerr" role="alert"></span>')}<div class="field"><span class="t14 muted" style="font-weight:500">Grade</span>${seg('og', ['original', 'commercial', 'imported'].map((g) => [g, cap(g)]), S.og)}</div><button class="btn primary" data-a="sendoffer" data-v="${r.id}">Send offer</button>`); $('#oprice').focus(); },
  og: (d, el) => { S.og = d.v; el.parentElement.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b === el); b.setAttribute('aria-pressed', b === el); }); },
  sendoffer: (d) => { const n = parseInt($('#oprice').value.replace(/\D/g, ''), 10), r = S.reqs.find((x) => x.id === +d.v); if (!n) { $('#oerr').textContent = 'Enter a price in EGP.'; return; } r.status = 'offered'; r.sent = n; r.offers.push({ shop: 'elnour', price: n, grade: S.og }); closeSheet(); S.sellTab = 'offered'; render(); if (r.mine) { finish('request'); sheet('Offer sent', `<p class="t14 muted">The driver can see your price now. Switch sides to accept it.</p><button class="btn primary" data-go="requests">See it as the driver</button><button class="btn ghost" data-a="close">Stay in the shop</button>`); } else toast('Offer sent'); },
  newpart: () => { S.add = fresh().add; go('add'); },
  addback: () => { if (S.add.step > 1) { S.add.step--; render(); } else A.back(); },
  agrade: (d) => { S.add.grade = d.v; render(1); },
  unfit: (d) => { S.add.fits.splice(d.i, 1); render(1); },
  aphoto: () => { S.add.photo = !S.add.photo; render(1); },
  addnext: () => { const a = S.add; if (a.step === 1) { a.price = a.price.replace(/\D/g, ''); a.stock = a.stock.replace(/\D/g, ''); if (a.name.trim().length < 3 || !+a.price || !+a.stock) { $('#aerr').textContent = 'Add a name, a price and how many you have.'; return; } } if (a.step < 3) { a.step++; render(); return; } S.products.unshift({ name: a.name.trim(), img: a.photo ? 'part-brake-pads' : '', icon: 'box', grade: a.grade, price: +a.price, stock: +a.stock }); location.replace('#products'); setTimeout(() => toast('Part published'), 120); },
};

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-task]');
  if (t) {
    const k = t.dataset.task; S = fresh();
    if (k === 'restart') { done.clear(); document.querySelectorAll('.done').forEach((x) => x.classList.remove('done')); }
    const h = { scan: 'scan', compare: 'part/pads', request: 'request', restart: 'splash' }[k];
    if (location.hash === '#' + h) render(); else go(h);
    return;
  }
  if (e.target.matches('[data-veil]')) return closeSheet();
  const b = e.target.closest('[data-a],[data-go]'); if (!b || !app.contains(b) || b.disabled) return;
  if (b.dataset.go) { const h = b.dataset.go; if (h.startsWith('part/') && !b.dataset.a) { S.offerGrade = 'all'; S.sort = 'best'; } if (location.hash === '#' + h) { closeSheet(); render(); } else go(h); } else A[b.dataset.a]?.(b.dataset, b);
});
document.addEventListener('input', (e) => {
  const k = e.target.dataset?.in; if (!k) return; const v = e.target.value;
  if (k === 'q') { S.q = v; S.cat = ''; $('#results').innerHTML = results(); }
  else if (k === 'code') { S.code = v.replace(/\D/g, ''); e.target.value = S.code; document.querySelectorAll('#otp span').forEach((x) => x.remove()); $('#otp').insertAdjacentHTML('afterbegin', otp()); $('#verify').disabled = S.code.length !== 6; }
  else { const [o, f] = k.split('.'); S[o][f] = v; }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSheet();
  if (e.key === 'Enter' && e.target.matches('#q')) e.target.blur();
});
window.addEventListener('hashchange', () => { depth++; const [n, a] = location.hash.slice(1).split('/'); route = [V[n] ? n : 'home', a && decodeURIComponent(a)]; back = null; render(); });
/* Phones: follow the visible area so the keyboard doesn't cover fields, and let iOS show pressed states. */
const vv = window.visualViewport;
let full = 0;
const phone = matchMedia('(max-width: 860px), (max-height: 560px)');
const fit = () => {
  if (!vv || vv.scale > 1.01 || !phone.matches) return;
  full = Math.max(full, vv.height);
  document.documentElement.style.setProperty('--app', vv.height + 'px');
  app.classList.toggle('typing', full - vv.height > 120);
  window.scrollTo(0, 0);
  const el = document.activeElement;
  if (el?.matches('#app input, #app textarea')) el.scrollIntoView({ block: 'center' });
};
// Safari can report no height while the page loads, so measure again before a keyboard can open.
const measure = () => { if (vv && phone.matches) full = Math.max(full, vv.height); };
window.addEventListener('load', fit);
document.addEventListener('pointerdown', measure);
document.addEventListener('focusin', measure);
vv?.addEventListener('resize', fit);
window.addEventListener('orientationchange', () => { full = 0; setTimeout(fit, 300); });
fit();
document.addEventListener('touchstart', () => {}, { passive: true });

{ const [n, a] = location.hash.slice(1).split('/'); route = V[n] ? [n, a] : ['splash']; render(); }
