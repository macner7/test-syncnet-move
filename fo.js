// φόρμα: το κουμπί και το 2ο βήμα ακολουθούν αυτό που διάλεξε ο επισκέπτης
(()=>{const f=document.getElementById('f');if(!f)return;const bx=[...f.querySelectorAll('[name=topic]')],bt=f.querySelector('[type=submit]'),st=document.querySelectorAll('.meta li')[1],where=', στον χώρο σας ή από απόσταση.';
const T={check:['Ζητήστε δωρεάν έλεγχο','Κάνουμε τον έλεγχο'+where],site:['Ζητήστε προσφορά','Συζητάμε τι θέλετε'+where],tel:['Ζητήστε παρουσίαση','Σας δείχνουμε το σύστημα'+where],scr:['Ζητήστε προσφορά','Βλέπουμε τον χώρο και διαλέγουμε οθόνη.'],mix:['Στείλτε το αίτημα','Συζητάμε τι χρειάζεστε'+where]},K={'Υποστήριξη IT':'check','Κυβερνοασφάλεια':'check','Δίκτυο & Wi-Fi':'check','Site ή e-shop':'site','Τηλεφωνία & CRM':'tel','Ψηφιακές οθόνες':'scr'};
const up=()=>{const s=new Set(bx.filter(b=>b.checked).map(b=>K[b.value])),t=T[s.size===1?[...s][0]:'mix'];bt.textContent=t[0];st.textContent=t[1]};bx.forEach(b=>b.addEventListener('change',up));up();
// όποιος έρχεται από το «Ζητήστε δωρεάν έλεγχο» βρίσκει ήδη διαλεγμένη την υποστήριξη
document.addEventListener('click',e=>{const a=e.target.closest('a.btn,#nx');if(a&&a.textContent.trim()===T.check[0]&&!f.contains(a)&&!bx.some(b=>b.checked)){bx[0].checked=true;up()}},true)})();

// κινητό: τα προαιρετικά ανοίγουν μόνο αν τα θέλει ο επισκέπτης
(()=>{const f=document.getElementById('f');if(!f)return;const b=document.createElement('button');b.type='button';b.className='plus';b.textContent='Προσθέστε εταιρεία ή σχόλιο';b.onclick=()=>{f.classList.add('all');b.remove();f.elements.company.focus()};f.querySelector('[type=submit]').before(b)})();

// αποστολή στο info@syncnet.gr, με την ίδια υπηρεσία (Web3Forms) που έχει το σημερινό site
window.steile=async(f,msg)=>{const b=f.querySelector('[type=submit]'),t=b.textContent,v=n=>(f.elements[n]?.value||'').trim(),who=v('phone'),mail=/@/.test(who),stop=new AbortController,tm=setTimeout(()=>stop.abort(),15000);if(b.disabled)return;
  const tell=(x,bad)=>{msg.className=bad?'bad':'';msg.innerHTML=x};b.disabled=true;b.textContent='Στέλνουμε…';tell('');
  const d={access_key:f.dataset.key,subject:'Αίτημα από το site: '+v('name'),from_name:'SyncNet, site','Όνομα':v('name'),'Εταιρεία':v('company')||'Δεν δόθηκε','Τηλέφωνο ή email':who,'Ενδιαφέρεται για':[...f.querySelectorAll('[name=topic]:checked')].map(x=>x.value).join(', ')||'Δεν διάλεξε','Μήνυμα':v('need')||'Χωρίς μήνυμα','Σελίδα':document.title,botcheck:f.elements.botcheck.checked};if(mail)d.email=d.replyto=who;
  try{const r=await(await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d),signal:stop.signal})).json();if(!r.success)throw 0;
    f.classList.add('ok');f.querySelectorAll('input,textarea,button').forEach(e=>e.disabled=true);tell('<b>Το λάβαμε, ευχαριστούμε.</b> '+(mail?'Θα σας γράψουμε':'Θα σας καλέσουμε')+' Δευτέρα έως Παρασκευή, 09:00 με 19:00.');msg.tabIndex=-1;msg.focus()}
  catch(e){b.disabled=false;b.textContent=t;tell((e?.name==='AbortError'?'Δεν ξέρουμε αν στάλθηκε. Για σιγουριά καλέστε μας στο':'Δεν στάλθηκε. Δοκιμάστε ξανά ή καλέστε μας στο')+' <a href="tel:+306946064837">694 606 4837</a>.',1)}finally{clearTimeout(tm)}};
