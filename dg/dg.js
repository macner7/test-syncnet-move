const VER = new URL(document.currentScript.src).search;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' });
$$('[data-r]').forEach(e => io.observe(e));
const press = (bs, b) => bs.forEach(x => x.setAttribute('aria-pressed', x === b));

/* τεχνική εταιρεία: έργα */
{
  const bs = $$('.idx button'), fs = $$('.stage figure');
  bs.forEach((b, i) => b.onclick = () => { press(bs, b); fs.forEach((f, j) => { f.classList.toggle('on', i === j); f.setAttribute('aria-hidden', i !== j) }) });
}
/* φόρμα δείγματος, δεν στέλνει */
$$('form[data-ok]').forEach(f => f.onsubmit = e => { e.preventDefault(); const p = document.createElement('p'); p.className = 'ok'; p.tabIndex = -1; p.textContent = f.dataset.ok; f.replaceWith(p); p.focus() });

/* e-shop: καλάθι με απόθεμα, κουπόνι και μεταφορικά, ταμείο, αναζήτηση, αγαπημένα, φίλτρα. Τίποτα δεν στέλνεται πουθενά. */
const bag = $('#bag');
if (bag) {
  const get = (k, d) => { try { return JSON.parse(sessionStorage[k]) } catch { return d } }, put = (k, v) => { try { sessionStorage[k] = JSON.stringify(v) } catch {} };
  const C = new Map(get('pilos', [])), stock = JSON.parse(bag.dataset.st), base = k => k.split(',')[0], left = k => stock[base(k)] - [...C].reduce((a, [x, v]) => a + (base(x) === base(k) ? v.q : 0), 0);
  for (const k of C.keys()) if (!stock[base(k)]) C.delete(k);
  const n = $('[data-n]'), l = $('.v1 ul', bag), h = $('#bagh'), cup = $('.cup', bag), free = $('.free', bag), pay = $('.pay', bag), nx = $('.nx', bag), v2 = $('.v2', bag), LIM = 100;
  const eur = x => (x % 1 ? x.toFixed(2).replace('.', ',') : x) + ' €';
  let step = 1, off = get('pilosc', 0), tot = 0;
  const draw = () => {
    let q = 0, t = 0; const rows = [];
    for (const [k, v] of C) {
      q += v.q; t += v.q * v.p; const r = left(k);
      rows.push(`<li><img src="${v.i}" alt=""><div><b>${k}</b><span>${eur(v.p)}</span>${r ? '' : '<small>Δεν υπάρχει άλλο</small>'}</div><div class="q"><button data-d="-1" data-k="${k}" aria-label="Ένα λιγότερο: ${k}">−</button><i>${v.q}</i><button data-d="1" data-k="${k}" ${r ? '' : 'disabled '}aria-label="Ένα ακόμα: ${k}">+</button></div></li>`);
    }
    if (!q && step === 2) step = 1;
    const cut = off ? Math.round(t * 10) / 100 : 0, net = t - cut, d = +v2.elements.d.value, ship = net >= LIM ? 0 : d, cod = step === 2 && v2.elements.m.value === 'Αντικαταβολή' ? 2 : 0;
    tot = net + ship + cod; l.innerHTML = rows.join(''); n.textContent = q;
    $('.v1', bag).hidden = step !== 1; v2.hidden = step !== 2; $('.v3', bag).hidden = step !== 3; $('.bk', bag).hidden = step !== 2;
    h.textContent = ['', 'Καλάθι', 'Ταμείο', 'Ευχαριστούμε!'][step];
    $('.none', bag).hidden = q > 0; cup.hidden = free.hidden = !q; pay.hidden = !q || step === 3; $('small', pay).hidden = step !== 2;
    $('p', free).textContent = net >= LIM ? 'Τα μεταφορικά είναι δωρεάν.' : `Ακόμα ${eur(LIM - net)} για δωρεάν μεταφορικά`; free.classList.toggle('ok', net >= LIM); $('i', free).style.transform = `scaleX(${Math.min(1, net / LIM)})`;
    $('dl', pay).innerHTML = [['Προϊόντα', eur(t)], cut && ['ΠΗΛΟΣ10', '−' + eur(cut)], ['Μεταφορικά', ship ? eur(ship) : 'Δωρεάν'], cod && ['Αντικαταβολή', eur(cod)]].filter(Boolean).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $('.sum', bag).textContent = eur(tot); nx.textContent = step === 2 ? 'Ολοκλήρωση παραγγελίας' : 'Συνέχεια στο ταμείο';
    put('pilos', [...C]); put('pilosc', off);
  };
  const go = x => { step = x; draw(); bag.scrollTop = 0; h.focus() };
  $$('[data-add]').forEach(b => b.onclick = () => {
    const [k, p] = b.dataset.add.split('|'), v = C.get(k); step = 1;
    if (left(k) > 0) v ? v.q++ : C.set(k, { q: 1, p: +p, i: b.dataset.img || $('img', b.closest('li')).getAttribute('src') });
    draw(); bag.showModal();
  });
  $$('[data-nt]').forEach(b => b.onclick = () => { b.textContent = 'Θα σας γράψουμε'; b.disabled = true });
  l.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const { k, d } = b.dataset, v = C.get(k); v.q += +d; if (v.q < 1) C.delete(k); draw();
    ($$('[data-k]:not(:disabled)', l).find(x => x.dataset.k === k && x.dataset.d === d) || $$('[data-k]', l).find(x => x.dataset.k === k) || $('.x', bag)).focus();
  };
  const cm = $('p', cup), okc = () => { cm.className = 'ok'; cm.textContent = 'Έκπτωση 10% σε όλο το καλάθι.' }; if (off) okc();
  const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ').trim();
  cup.onsubmit = e => { e.preventDefault(); if (flat(cup.elements.c.value) === flat('ΠΗΛΟΣ10')) { off = 1; okc() } else { off = 0; cm.className = ''; cm.textContent = 'Δεν ισχύει αυτός ο κωδικός. Δοκιμάστε το ΠΗΛΟΣ10' } draw() };
  v2.onchange = e => { $('.tim', v2).hidden = !$('[data-tim]', v2).checked; draw(); if (e.target.checked && e.target.matches('[data-tim]')) bag.scrollTop = 9e4 }; v2.onsubmit = e => e.preventDefault();
  nx.onclick = () => {
    if (step === 1) return go(2);
    const D = v2.elements.d.value, m = v2.elements.m.value, w = eur(tot);
    $('.v3 ol', bag).innerHTML = ['Λάβαμε την παραγγελία', 'Τη συσκευάζουμε', ...(D === '0' ? ['Σας περιμένει στο κατάστημα'] : ['Στον δρόμο', D === '4' ? 'Στην πόρτα σας' : 'Στη θυρίδα'])].map((x, i) => `<li${i ? '' : ' class="on"'}>${x}</li>`).join('');
    $('.dl', bag).textContent = `${w}, ${m}. Είναι δείγμα, δεν έγινε αγορά ούτε στάλθηκε email.`; C.clear(); off = 0; cm.className = ''; cm.textContent = 'Δοκιμάστε το ΠΗΛΟΣ10'; cup.reset(); go(3);
  };
  $('.bk', bag).onclick = () => go(1); $('.end', bag).onclick = () => bag.close();
  $$('[data-open]').forEach(b => b.onclick = () => { step = 1; draw(); bag.showModal() });

  /* αναζήτηση και αγαπημένα: η ίδια λίστα */
  const find = $('#find'), inp = $('input', find), li = $$('li', find), no = $('.no', find), F = new Set(get('pilosf', []));
  const list = (ok, none) => { let c = 0; li.forEach(x => { const y = ok(x); x.hidden = !y; c += y }); no.hidden = !!c; no.textContent = none; $('.res', find).textContent = c === 1 ? '1 προϊόν' : c + ' προϊόντα' };
  const look = () => { const w = flat(inp.value).split(/\s+/); list(x => w.every(y => flat(x.dataset.w).split(/[\s,]+/).some(z => z.startsWith(y))), `Δεν βρήκαμε «${inp.value.trim()}». Δοκιμάστε «βάζο» ή «δώρο».`) };
  const show = f => { $('h2', find).textContent = f ? 'Αγαπημένα' : 'Αναζήτηση'; $('.q1', find).hidden = $('.sug', find).hidden = f; if (f) list(x => F.has(x.dataset.k), 'Πατήστε την καρδιά σε όποιο προϊόν σας αρέσει και θα το βρείτε εδώ.'); else { inp.value = ''; look() } find.showModal(); f || inp.focus() };
  inp.oninput = look; $$('.sug button', find).forEach(b => b.onclick = () => { inp.value = b.textContent; look() });
  $('[data-find]').onclick = () => show(false); $('[data-favs]').onclick = () => show(true);
  const hearts = () => { $$('[data-fav]').forEach(b => b.setAttribute('aria-pressed', F.has(b.dataset.fav))); const c = $('[data-fn]'); c.textContent = F.size; c.hidden = !F.size; put('pilosf', [...F]) };
  $$('[data-fav]').forEach(b => b.onclick = () => { const k = b.dataset.fav; F.has(k) ? F.delete(k) : F.add(k); hearts() });
  [bag, find].forEach(d => { $('.x', d).onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close() } });

  /* κατηγορία, διαθέσιμα, ταξινόμηση */
  const grid = $('#syllogi .prod');
  if (grid) {
    const fs = $$('.fil button'), all = $$('li', grid), av = $('[data-av]'), so = $('[data-sort]'); let f = '';
    const sift = () => {
      let c = 0; all.forEach(p => { const y = (!f || p.dataset.c === f) && (!av.checked || p.dataset.st !== '0'); p.hidden = !y; c += y; p.classList.add('in') });
      [...all].sort((a, b) => so.value * (a.dataset.p - b.dataset.p)).forEach(p => grid.append(p)); $('.noth').hidden = c > 0;
    };
    fs.forEach(b => b.onclick = () => { press(fs, b); f = b.dataset.f; sift() }); av.onchange = so.onchange = sift;
    if (av.checked || so.value) sift();
  }
  hearts(); draw();
}

/* ιατρείο: ραντεβού */
const book = $('.book');
if (book) {
  const D = ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'], M = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'];
  const T = [['09:30', '11:00', '12:30', '17:00'], ['10:00', '11:30', '17:30', '19:00'], ['09:00', '12:00', '18:00', '19:30'], ['10:30', '13:00', '16:30', '18:30']];
  const days = [], dd = $('.days', book), tt = $('.times', book), go = $('.go', book), done = $('.done', book); let day, tm;
  for (let i = 1; days.length < 4; i++) { const t = new Date; t.setDate(t.getDate() + i); const arg = [[24, 11], [25, 11], [26, 11], [31, 11], [1, 0], [6, 0]].some(([a, b]) => t.getDate() === a && t.getMonth() === b); if (t.getDay() % 6 && !arg) days.push(t) }
  const lab = () => { go.textContent = `Κλείστε ${D[day.getDay()]}, ${tm}`; done.hidden = true };
  const times = i => {
    day = days[i]; tm = T[i][1]; tt.innerHTML = T[i].map((x, j) => `<button type="button" aria-pressed="${j === 1}">${x}</button>`).join('');
    const b = $$('button', tt); b.forEach(x => x.onclick = () => { press(b, x); tm = x.textContent; lab() }); lab();
  };
  dd.innerHTML = days.map((d, i) => `<button type="button" aria-pressed="${!i}"><small>${D[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('');
  const b = $$('button', dd); b.forEach((x, i) => x.onclick = () => { press(b, x); times(i) }); times(0);
  go.onclick = () => { done.innerHTML = `${D[day.getDay()]} ${day.getDate()} ${M[day.getMonth()]}, ${tm}. Είναι δείγμα, δεν κλείστηκε ραντεβού. Σε κανονικό site, μία μέρα πριν θα παίρνατε αυτό το μήνυμα:<b>Γαλήνη: Σας περιμένουμε αύριο στις ${tm}. Δεν μπορείτε; Αλλάξτε ώρα.</b>`; done.hidden = false };
}

/* καφέ: κατάλογος πάνω στη φωτογραφία, ώρες */
const spots = $$('.spot');
spots.forEach(b => b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true'; spots.forEach(x => x.setAttribute('aria-expanded', x === b && o)) });
/* καφέ: το QR ανοίγει τον κατάλογο· με σκανάρισμα (#menou) ανοίγει μόνος του */
const mn = $('#menou');
if (mn) {
  const op = () => { mn.open || mn.showModal(); mn.scrollTop = 0; $('h2', mn).focus() };
  $('.qrc').onclick = op; $('.x', mn).onclick = () => mn.close(); mn.onclick = e => { if (e.target === mn) mn.close() };
  mn.onclose = () => { if (location.hash === '#menou') history.replaceState(null, '', location.pathname) };
  const h = () => { if (location.hash === '#menou') op() }; h(); addEventListener('hashchange', h);
}
const now = $('[data-now]');
if (now) {
  const t = new Date, we = d => d % 6 === 0, x = t.getHours() + t.getMinutes() / 60, [a, z] = we(t.getDay()) ? [9, 19] : [7.5, 18], op = d => we(d) ? '9:00' : '7:30';
  now.textContent = x >= a && x < z ? `Είμαστε ανοιχτά, ως τις ${z}:00.` : x < a ? `Ανοίγουμε στις ${op(t.getDay())}.` : `Ανοίγουμε αύριο στις ${op((t.getDay() + 1) % 7)}.`;
}

/* σχέδιο και έργο: σύρσιμο με δάχτυλο, ποντίκι ή βελάκια */
const sx = $('.sx');
if (sx) { const g = $('input', sx), f = () => sx.style.setProperty('--v', g.value + '%'); g.oninput = f; f() }
/* εικόνες που αλλάζουν με ένα κουμπί: χρώμα βάζου, ώρα στο καφέ */
const turn = (box, i) => $$(':scope > .cover', box).forEach((c, j) => c.classList.toggle('on', i === j));
const vaf = $('.vaf');
if (vaf) {
  const bs = $$('.sw button', vaf), bt = $('.bt', vaf);
  bs.forEach((b, i) => b.onclick = () => { press(bs, b); turn(vaf, i); vaf.dataset.i = i; const t = b.dataset.t; $('p', vaf).textContent = t + ', 64 €'; bt.dataset.add = `Βάζο για λουλούδια, ${t.toLowerCase()}|64`; bt.dataset.img = `dg/vaz-${i}-m.webp${VER}` });
}
const hr = $('.hr');
if (hr) { const bs = $$('button', hr), h = hr.parentElement; bs.forEach(b => b.onclick = () => { press(bs, b); turn(h, +b.dataset.i); $('p', h).textContent = b.dataset.t }) }
/* ιατρείο: η εικόνα ακολουθεί τη θεραπεία */
const arc = $('.arc');
if (arc) $$('.fro details').forEach((d, i) => d.addEventListener('toggle', () => { if (d.open) turn(arc, i) }));

/* σελίδα προϊόντος: το χρώμα αλλάζει την πρώτη φωτογραφία */
const bs2 = $$('.buy .sw button');
if (bs2.length) {
  const im = $('.gal img'), bt = $('.buy .bt'), o = im.getAttribute('src');
  bs2.forEach((b, i) => b.onclick = () => { press(bs2, b); const t = b.dataset.t; im.src = i ? `dg/vaz-${i}-m.webp${VER}` : o; im.alt = 'Βάζο για λουλούδια, ' + t.toLowerCase(); $('.gal').scrollTo({ left: 0 }); bt.dataset.add = `Βάζο για λουλούδια, ${t.toLowerCase()}|64`; bt.dataset.img = i ? `dg/vaz-${i}-m.webp${VER}` : 'dg/ker-1.webp' + VER });
}

/* καφέ: η αυλή νυχτώνει όταν τη φτάσεις */
const av = $('.avli');
if (av) { let t; new IntersectionObserver(([e]) => { clearTimeout(t); if (e.isIntersecting) t = setTimeout(() => av.classList.add('in'), 900); else if (!e.intersectionRatio) av.classList.remove('in') }, { threshold: [0, .55] }).observe(av) }

/* ήρεμη κίνηση: παίζει μόνο όσο φαίνεται, σταματά με το κουμπί, δεν φορτώνει σε οικονομία δεδομένων */
const cn = navigator.connection, calm = matchMedia('(prefers-reduced-motion:reduce)').matches || cn && (cn.saveData || /2g/.test(cn.effectiveType || ''));
if (!calm) $$('video[data-mv]').forEach(v => {
  const box = v.closest('section'), pz = $('.pz', box); let off = false, see = false;
  const run = () => { if (off || !see) return v.pause(); if (!v.src) v.src = v.dataset.mv + (innerWidth <= 760 ? '-m' : '') + '.mp4?12'; v.play().then(() => { v.classList.add('go'); if (pz) pz.hidden = false }).catch(() => {}) };
  const watch = () => new IntersectionObserver(([e]) => { see = e.isIntersecting; run() }, { threshold: .15 }).observe(v);
  document.readyState === 'complete' ? watch() : addEventListener('load', watch);
  if (pz) pz.onclick = () => { off = !off; pz.setAttribute('aria-pressed', off); pz.setAttribute('aria-label', off ? 'Συνέχεια κίνησης' : 'Παύση κίνησης'); run() };
});
