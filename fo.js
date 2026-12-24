// φόρμα: το κουμπί και το 2ο βήμα ακολουθούν αυτό που διάλεξε ο επισκέπτης
(()=>{const f=document.getElementById('f');if(!f)return;const bx=[...f.querySelectorAll('[name=topic]')],bt=f.querySelector('[type=submit]'),st=document.querySelectorAll('.meta li')[1],where=', στον χώρο σας ή από απόσταση.';
const T={check:['Ζητήστε δωρεάν έλεγχο','Κάνουμε τον έλεγχο'+where],site:['Ζητήστε προσφορά','Συζητάμε τι θέλετε'+where],tel:['Ζητήστε παρουσίαση','Σας δείχνουμε το σύστημα'+where],scr:['Ζητήστε προσφορά','Βλέπουμε τον χώρο και διαλέγουμε οθόνη.'],mix:['Στείλτε το αίτημα','Συζητάμε τι χρειάζεστε'+where]},K={'Υποστήριξη IT':'check','Κυβερνοπροστασία':'check','Δίκτυο & Wi-Fi':'check','Site ή e-shop':'site','Τηλεφωνία & CRM':'tel','Ψηφιακές οθόνες':'scr'};
const up=()=>{const s=new Set(bx.filter(b=>b.checked).map(b=>K[b.value])),t=T[s.size===1?[...s][0]:'mix'];bt.textContent=t[0];st.textContent=t[1]};bx.forEach(b=>b.addEventListener('change',up));up();
// όποιος έρχεται από το «Ζητήστε δωρεάν έλεγχο» βρίσκει ήδη διαλεγμένη την υποστήριξη
document.addEventListener('click',e=>{const a=e.target.closest('a.btn,#nx');if(a&&a.textContent.trim()===T.check[0]&&!f.contains(a)&&!bx.some(b=>b.checked)){bx[0].checked=true;up()}},true)})();

// κινητό: τα προαιρετικά ανοίγουν μόνο αν τα θέλει ο επισκέπτης
(()=>{const f=document.getElementById('f');if(!f)return;const b=document.createElement('button');b.type='button';b.className='plus';b.textContent='Προσθέστε εταιρεία ή σχόλιο';b.onclick=()=>{f.classList.add('all');b.remove();f.elements.company.focus()};f.querySelector('[type=submit]').before(b)})();
