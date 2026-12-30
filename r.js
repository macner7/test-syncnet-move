(()=>{const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ease=calm?'instant':'smooth';
// μενού και σύνδεσμοι μέσα στη σελίδα
const root0=document.documentElement,top=$('.top'),mb=$('.menu'),menu=o=>{top.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Κλείσιμο':'Μενού';root0.classList.toggle('mo',o);$$('main,footer,.sk').forEach(e=>e.inert=o);const g=$$('.gx');g.forEach(x=>x.setAttribute('aria-expanded',false));$$('.g>a').forEach(a=>{a.tabIndex=o?-1:0;a.ariaHidden=o||null})};mb.onclick=()=>menu(!top.classList.contains('open'));matchMedia('(min-width:861px)').onchange=()=>menu(false);if(innerWidth<861)addEventListener('load',()=>setTimeout(()=>['it','web','tel'].forEach(n=>new Image().src=`k/mn-${n}.webp`),1200));
top.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){menu(false);mb.focus()}});document.addEventListener('click',e=>{if(!top.contains(e.target))menu(false)});
$$('.gx').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';$$('.gx').forEach(x=>x.setAttribute('aria-expanded',x===b&&o))});const shut=()=>top.classList.contains('open')||$$('.gx').forEach(x=>x.setAttribute('aria-expanded','false'));document.addEventListener('click',e=>{if(!e.target.closest('.g'))shut()});document.addEventListener('focusin',e=>{if(!e.target.closest('.g'))shut()});addEventListener('keydown',e=>{const o=$('.gx[aria-expanded=true]');if(e.key==='Escape'&&o){shut();o.focus()}});
$$('a[href="#pos"],a[href="#epikoinonia"],a[href="#elegxos"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();$(a.hash).scrollIntoView({behavior:ease});history.replaceState(0,'',a.hash)}));
// έλεγχος: η κάμερα πλησιάζει στο σημείο
const A=$('.audit'),st=$('.stage',A),map=$('.map',A),pts=$$('.pt',A),fd=$$('.fd',A),nx=$('#nx'),al=$('#al');let cur=-1;
const small=()=>innerWidth<=860;
const place=()=>{const W=st.clientWidth,H=st.clientHeight,m=small(),iw=Math.max(W,H*16/9),ih=iw*9/16;map.style.width=iw+'px';
  let s,fx,fy,cx,cy;const on=cur>=0;if(on){const p=pts[cur];fx=p.offsetLeft/iw;fy=p.offsetTop/ih;s=m?Math.max(W/(iw*.3),1.2):2.05;cx=m?W/2:W*.34;cy=H*(m?.44:.52)}else if(m){s=W/(iw*.56);fx=.41;fy=.52;cx=W/2;cy=H*.48}else{s=1;fx=.41;fy=.5;cx=W*.34;cy=H*.5}
  s=Math.max(s,H/ih,W/iw);const c=(v,lo)=>Math.min(0,Math.max(lo,v)),x=c(cx-fx*iw*s,W-iw*s),y=c(cy-fy*ih*s,H-ih*s);map.style.transform=`translate(${x}px,${y}px) scale(${s})`;map.style.setProperty('--u',1/s)};
const pick=i=>{cur=i;A.classList.toggle('zoom',i>=0);pts.forEach((p,j)=>{p.classList.toggle('on',i===j);p.setAttribute('aria-pressed',i===j)});fd.forEach((f,j)=>f.classList.toggle('on',j===i+1));nx.textContent=i<0?'Δείτε τα ένα ένα':i<pts.length-1?'Επόμενο':'Ζητήστε δωρεάν έλεγχο';place()};
pts.forEach((p,i)=>p.onclick=()=>pick(i));$$('.fl button',A).forEach(b=>b.onclick=()=>{pick(+b.dataset.i);nx.focus({preventScroll:true});if(small())A.scrollIntoView({behavior:ease})});nx.onclick=()=>cur<pts.length-1?pick(cur+1):$('#epikoinonia').scrollIntoView({behavior:ease});al.onclick=()=>pick(-1);pick(-1);new ResizeObserver(place).observe(st);
// δείγματα
const S=$('.sites'),tb=$$('[role=tab]',S),show=k=>{S.dataset.k=k;tb.forEach(t=>{const o=t.dataset.k===k;t.setAttribute('aria-selected',o);t.tabIndex=o?0:-1});$$('.pn',S).forEach(p=>p.classList.toggle('on',p.id==='pn-'+k))};
tb.forEach((t,i)=>{t.onclick=()=>show(t.dataset.k);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=tb[(i+d+tb.length)%tb.length];show(n.dataset.k);n.focus()}}});show('etaireia');
new IntersectionObserver(e=>S.classList.toggle('vis',e[0].isIntersecting),{threshold:.25}).observe(S);
// νύχτα: αλλάζουν και οι δύο αίθουσες πιο κάτω
addEventListener('nyx',()=>{const n=document.documentElement.classList.contains('nyx');$$('.tw img').forEach(e=>e.setAttribute('src',e.getAttribute('src').replace(/^e\/(n-)?/,n?'e/n-':'e/')));$$('.how picture,.con picture').forEach(p=>p.querySelectorAll('source,img').forEach(e=>{const a=e.localName==='img'?'src':'srcset';e.setAttribute(a,e.getAttribute(a).replace(/k\/(n-)?/,n?'k/n-':'k/'))}))});
// φόρμα
const f=$('#f'),msg=$('#msg'),ok={name:v=>v?'':'Γράψτε το όνομά σας.',phone:v=>/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v)||(/^[+\d\s().-]+$/.test(v)&&/^\d{10,15}$/.test(v.replace(/\D/g,'')))?'':v?'Ελέγξτε το: χρειάζεται τηλέφωνο με 10 ψηφία ή ένα email.':'Γράψτε ένα τηλέφωνο ή ένα email.'};
const check=n=>{const i=f.elements[n],e=ok[n](i.value.trim());$('#e-'+n).textContent=e;e?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');return!e};
for(const n in ok)f.elements[n].addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid'))check(n)});
f.noValidate=true;f.addEventListener('submit',e=>{const bad=Object.keys(ok).filter(n=>!check(n));if(bad.length){e.preventDefault();msg.textContent='';f.elements[bad[0]].focus()}else if(window.steile){e.preventDefault();window.steile(f,msg)}});
})();
