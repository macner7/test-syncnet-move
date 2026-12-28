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

/* e-shop */
const bag = $('#bag');
if (bag) {
  let C; try { C = new Map(JSON.parse(sessionStorage.pilos || '[]')) } catch { C = new Map }
  const n = $('[data-n]'), l = $('ul', bag), eur = x => x.toFixed(2).replace('.', ',') + ' €';
  const draw = () => {
    let q = 0, t = 0; const rows = [];
    for (const [k, v] of C) {
      q += v.q; t += v.q * v.p;
      rows.push(`<li><img src="${v.i}" alt=""><div><b>${k}</b><span>${eur(v.p)}</span></div><div class="q"><button data-d="-1" data-k="${k}" aria-label="Ένα λιγότερο: ${k}">−</button><i>${v.q}</i><button data-d="1" data-k="${k}" aria-label="Ένα ακόμα: ${k}">+</button></div></li>`);
    }
    l.innerHTML = rows.join(''); n.textContent = q; $('.none', bag).hidden = q > 0; $('.pay', bag).hidden = !q; $('.sum', bag).textContent = eur(t);
    try { sessionStorage.pilos = JSON.stringify([...C]) } catch {}
  };
  $$('[data-add]').forEach(b => b.onclick = () => {
    const [k, p] = b.dataset.add.split('|'), v = C.get(k);
    v ? v.q++ : C.set(k, { q: 1, p: +p, i: b.dataset.img || $('img', b.closest('li')).getAttribute('src') }); draw(); bag.showModal();
  });
  l.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const { k, d } = b.dataset, v = C.get(k); v.q += +d; if (v.q < 1) C.delete(k); draw();
    ($$('[data-k]', l).find(x => x.dataset.k === k && x.dataset.d === d) || $('.x', bag)).focus();
  };
  $$('[data-open]').forEach(b => b.onclick = () => bag.showModal());
  $('.x', bag).onclick = () => bag.close(); bag.onclick = e => e.target === bag && bag.close();
  $('.pay button', bag).onclick = () => { $('.pay small', bag).textContent = 'Εδώ θα συνέχιζε η πληρωμή. Αυτό είναι δείγμα.' };
  const fs = $$('.fil button');
  fs.forEach(b => b.onclick = () => { press(fs, b); $$('.prod li').forEach(p => p.hidden = !!b.dataset.f && p.dataset.c !== b.dataset.f) });
  draw();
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
  go.onclick = () => { done.textContent = `${D[day.getDay()]} ${day.getDate()} ${M[day.getMonth()]}, ${tm}. Σε κανονικό site, εδώ θα παίρνατε επιβεβαίωση στο κινητό.`; done.hidden = false };
}

/* καφέ: κατάλογος πάνω στη φωτογραφία, ώρες */
const spots = $$('.spot');
spots.forEach(b => b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true'; spots.forEach(x => x.setAttribute('aria-expanded', x === b && o)) });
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
  bs.forEach((b, i) => b.onclick = () => { press(bs, b); turn(vaf, i); vaf.dataset.i = i; const t = b.dataset.t; $('p', vaf).textContent = t + ', 64 €'; bt.dataset.add = `Βάζο Αυλή, ${t.toLowerCase()}|64`; bt.dataset.img = `dg/vaz-${i}-m.webp` });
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
  bs2.forEach((b, i) => b.onclick = () => { press(bs2, b); const t = b.dataset.t; im.src = i ? `dg/vaz-${i}-m.webp` : o; im.alt = 'Βάζο Αυλή, ' + t.toLowerCase(); $('.gal').scrollTo({ left: 0 }); bt.dataset.add = `Βάζο Αυλή, ${t.toLowerCase()}|64`; bt.dataset.img = i ? `dg/vaz-${i}-m.webp` : 'dg/ker-1.webp' });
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
