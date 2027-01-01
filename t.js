// Ταξίδι κάμερας: μία κίνηση ροδέλας, δακτύλου ή πλήκτρου = ένας χώρος.
// Η διαδρομή παίζει ως βίντεο 60 fps, πάντα στην ίδια ταχύτητα.
(()=>{
const mq=matchMedia('(max-width:760px) and (min-height:501px),(max-width:860px) and (min-height:501px) and (max-aspect-ratio:799/1000),(max-width:860px) and (min-height:501px) and (max-height:599px),(max-width:760px) and (orientation:portrait),(max-width:860px) and (orientation:portrait) and (max-aspect-ratio:799/1000),(max-width:860px) and (orientation:portrait) and (max-height:599px)');let small=mq.matches,set=small?'m':'d';const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,light=!!navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType)),NAMES=['000','036','072','108'],END=3;
const root=document.documentElement,$=(s,e=document)=>e.querySelector(s),tour=$('#tour'),view=$('.view',tour),secs=[...tour.querySelectorAll('[data-s]')],nav=[...document.querySelectorAll('.top nav .g>a')],dots=[...tour.querySelectorAll('.stops button')],card=$('#card'),lamp=$('.lamp',tour);
root.classList.add('js');
const EXT=document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"')?'mp4':'webm';
const film=document.createElement('div');film.className='film';film.setAttribute('aria-hidden','true');view.prepend(film);
const layer=(tag,c)=>{const e=document.createElement(tag);e.className=c;film.append(e);return e};
// μεγάλα βίντεο (2560, κινητό 900) μόνο όπου η οθόνη τα δείχνει και η συσκευή τα παίζει άνετα· αλλιώς τα ελαφριά
let hq=false;const HQ=(async()=>{try{if(EXT!=='mp4'||light||!navigator.mediaCapabilities)return;const W=small?900:2560,H=small?1800:1920,need=Math.max(innerWidth,innerHeight*W/H)*devicePixelRatio;if(need<(small?700:1700))return;
  const r=await navigator.mediaCapabilities.decodingInfo({type:'file',video:{contentType:`video/mp4; codecs="avc1.${small?'640033':'640034'}"`,width:W,height:H,bitrate:16e6,framerate:60}});hq=r.supported&&r.smooth&&r.powerEfficient;film.classList.toggle('hq',hq)}catch{}})();
const V='?17',mk=night=>{const id=(night?'n':'')+set,S={id,loaded:{},want:false,stills:NAMES.map(()=>{const m=layer('img','fr');m.alt='';m.decoding='async';return m})};
  S.src=i=>S.stills[i].getAttribute('src')||(S.stills[i].src=`k/s${id}${NAMES[i]}.webp${V}`);return S};
let day=mk(false),eve=mk(true),cur=root.classList.contains('nyx')?eve:day,stills=cur.stills,loaded=cur.loaded;cur.src(0);if(cur===eve){lamp.setAttribute('aria-pressed',true);root.classList.add('night')}stills[0].classList.add('on');
let at=0,goal=0,next=0,play=null,fails=0,landed=-1e4,ringT;
// η πρώτη διαδρομή ξεκινάει σχεδόν ακίνητη και η ροδέλα έμοιαζε να κολλάει: μπαίνουμε 5 καρέ πιο μέσα
const from=k=>k==='1f'&&!FF?1/12:0,cue=(v,k)=>{if(Math.abs(v.currentTime-from(k))>.01)v.currentTime=from(k)};
// φόρτωση: πρώτα οι διαδρομές προς τα κάτω, ποτέ όσο παίζει κάποια
const FF=/Firefox\//.test(navigator.userAgent);root.classList.toggle('ff',FF);
const get=async n=>{let r,big=false;if(hq){r=await fetch(`k/h${n}.mp4?2`);big=r.ok}if(!r?.ok)r=await fetch(`k/${n}.${EXT}?18`);if(!r.ok)throw 0;const b=await r.blob();b.big=big;return b};
const clip=(S,k)=>new Promise((ok,no)=>get(S.id+k).then(b=>{if(FF)return ok({src:URL.createObjectURL(b),big:b.big});const v=layer('video','fr');v.muted=v.playsInline=true;v.preload='auto';v.disablePictureInPicture=true;v.src=URL.createObjectURL(b);v.onloadeddata=()=>{v.onloadeddata=null;if(!from(k))return ok(v);v.onseeked=()=>{v.onseeked=null;ok(v)};cue(v,k)};v.onerror=no;v.load()}).catch(no));
const NEAR=[['1f','2f','3f','1b'],['2f','1b','3f','2b'],['3f','2b','3b','1b'],['3b','2b','1b']];
const load=async S=>{if(S.want)return S.wake?.();S.want=true;await HQ;if(calm||light)return NAMES.forEach((n,i)=>S.src(i));S.src(1);const had=new Set;
  for(;;){while(play||S!==cur){if(S.dead)return;await new Promise(r=>setTimeout(r,120))}if(S.dead||had.size===6)return;const k=NEAR[at].find(k=>!had.has(k));if(!k){await new Promise(r=>S.wake=r);continue}
    had.add(k);try{const v=await clip(S,k);if(S.dead){URL.revokeObjectURL(v.src);v.remove?.();return}S.loaded[k]=v;if(S===cur)warm()}catch{}NAMES.forEach((n,i)=>S.src(i))}};
// το πρώτο βίντεο ξεκινάει μόλις φανεί το κτίριο, δεν περιμένει όλη τη σελίδα
stills[0].decode().catch(()=>{}).then(()=>load(cur));
const show=e=>{for(const f of film.children)f.classList.toggle('on',f===e)};
const ring=()=>{card.classList.remove('ring');void card.offsetWidth;card.classList.add('ring')};
const HASH=['#arxi','#it','#web','#tel'];
const panel=i=>{if(i>=0&&(i||HASH.includes(location.hash)))history.replaceState(0,'',HASH[i]);secs.forEach((e,j)=>{e.classList.toggle('on',i===j);e.inert=i!==j});clearTimeout(ringT);card.classList.remove('ring');if(i===3)ringT=setTimeout(ring,700)};
const mark=i=>nav.forEach((e,j)=>j+1===i?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));const spot=i=>dots.forEach((e,j)=>j===i?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));dots.forEach((e,i)=>e.onclick=()=>{if(i!==goal)go(i)});
const clamp=i=>Math.max(0,Math.min(END,i));
function land(i){at=i;play=null;film.classList.add('arr');cur.wake?.();landed=performance.now();const m=stills[i];if(m.complete)show(m);else{const S=cur,k=()=>{if(S===cur&&at===i&&!play){show(m);if(FF)setTimeout(warm,700)}};m.decode().then(k,k)} // αργή σύνδεση: μένει το τελευταίο καρέ ώσπου να έρθει η εικόνα
  if(FF)setTimeout(warm,700);
  if(goal===i&&next){const g=clamp(i+next);next=0;if(g!==i)return aim(g)}
  goal===i?panel(i):step()}
function step(){ // ένα βήμα προς τη στάση-στόχο
  if(play||goal===at)return;film.classList.remove('arr');const dir=goal>at?1:-1,k=(dir>0?at+1:at)+(dir>0?'f':'b');let v=loaded[k];panel(-1);
  const cut=!v||calm||fails>1||Math.abs(goal-at)>1;film.classList.toggle('soft',cut&&!calm);if(cut){const g=goal;cur.src(g);return land(g)} // το βίντεο δεν ήρθε ακόμα: μαλακό πέρασμα
  v=fresh(k);const to=at+dir,run=play={v,dir,to};if(!FF)cue(v,k);
  cur.src(to);stills[to].decode().catch(()=>{}); // η εικόνα του χώρου ετοιμάζεται όσο παίζει το βίντεο
  guard(run);const first=()=>{if(play===run){run.seen=true;show(v);if(to)soon()}};
  // το κείμενο μπαίνει όσο η κάμερα φρενάρει, όχι αφού σταματήσει
  const soon=()=>{if(play!==run||goal!==to||next)return;const left=v.duration-v.currentTime;left<.4?panel(to):setTimeout(soon,left*1000-370)};v.requestVideoFrameCallback?v.requestVideoFrameCallback(first):v.addEventListener('playing',first,{once:true});
  v.onended=()=>{if(play===run)land(to);if(!FF)setTimeout(()=>{if(play?.v!==v)cue(v,k)},700)};v.play().catch(()=>{if(play===run)land(to)})}
// στον Firefox ένα βίντεο που περίμενε ακίνητο πάνω από 5 δευτερόλεπτα δεν ξεκινάει. Κρατάμε μόνο τα αρχεία στη μνήμη
// και φτιάχνουμε το βίντεο μόλις φτάσουμε σε χώρο· μετά το κρατάει ξύπνιο η beat
const drop=o=>{if(!o.el)return;o.el.onended=o.el.onseeked=null;o.el.removeAttribute('src');o.el.load();o.el.remove();o.el=null};
const isNew=o=>o.el&&performance.now()-o.t<4000&&o.el.paused&&!o.el.ended&&!o.el.played.length;
function fresh(k){const o=loaded[k];if(!o||!FF)return o;if(isNew(o))return o.el;drop(o);const v=o.el=layer('video','fr');v.muted=v.playsInline=true;v.preload='auto';v.disablePictureInPicture=true;v.src=o.src;if(from(k))v.currentTime=from(k);o.t=performance.now();return v}
function warm(){if(!FF||play||$('video.on',film)||document.hidden||scrollY>1||performance.now()-landed<650)return;const need=[at<END&&at+1+'f',at>0&&at+'b'];
  for(const S of [day,eve])for(const k in S.loaded)if(S!==cur||!need.includes(k))drop(S.loaded[k]);need.forEach(k=>k&&fresh(k));if(at<END)ahead(at+1+'f')}
// ο Firefox σταματάει για λίγο όταν πρωτοεμφανίζεται βίντεο: δείχνουμε από πριν το πρώτο καρέ, που είναι ίδιο με την εικόνα
function ahead(k){const o=loaded[k],v=o?.el,i=at;if(!v||!o.big)return;const ok=()=>!play&&at===i&&goal===i&&o.el===v&&loaded[k]===o;
  const go=()=>{if(!ok()||scrollY>1||performance.now()-o.t>2500)return;show(v)};
  v.readyState>1?go():v.addEventListener('loadeddata',()=>requestAnimationFrame(go),{once:true})}
// όσο κοιτάμε έναν χώρο, κάθε 2 δευτερόλεπτα ξαναζητάμε το ίδιο πρώτο καρέ: έτσι το βίντεο δεν κοιμάται και ξεκινάει αμέσως,
// ακόμα κι όταν κάποιος κυλάει με δύο δάχτυλα χωρίς να κουνήσει το ποντίκι
function beat(){if(play||document.hidden||scrollY>1||performance.now()-landed<650)return;let old=false;
  for(const k of [at<END&&at+1+'f',at>0&&at+'b']){const o=k&&loaded[k];if(!o)continue;if(!isNew(o))old=true;else if(o.el.readyState>1&&!o.el.seeking){o.t=performance.now();o.el.currentTime=0}}
  if(!old)return;if($('video.on',film)){show(stills[at]);setTimeout(warm,300)}else warm()}
if(FF){addEventListener('pointermove',warm,{passive:true});document.addEventListener('visibilitychange',beat);setInterval(beat,2000)}
// αν το βίντεο δεν δείξει εικόνα ή σταματήσει, περνάμε μαλακά στον χώρο: η ροδέλα δεν μένει ποτέ δεσμευμένη
function guard(run){let last=-1,still=0;const tick=()=>{if(play!==run){if(run.seen&&run.v.ended)fails=0;return}const t=run.v.currentTime;if(!document.hidden)still=run.seen&&t!==last?0:still+1;last=t;
    if(still<6)return setTimeout(tick,120);
    fails++;run.v.pause();film.classList.toggle('soft',!calm);cur.src(run.to);land(run.to)};setTimeout(tick,120)}
function turn(){ // άλλαξε γνώμη στη μέση: από το ίδιο σημείο, ανάποδα
  const p=play,home=at;if((goal-home)*p.dir>0)return;
  const v=fresh((p.dir>0?p.to:home)+(p.dir>0?'b':'f'));if(!v)return;const run=play={v,dir:-p.dir,to:home};panel(-1);guard(run);at=p.to;p.v.pause();
  v.onseeked=()=>{v.onseeked=null;if(play!==run)return;v.play().catch(()=>{if(play===run)land(home)});run.seen=true;show(v)};v.onended=()=>{if(play===run)land(home)};const seek=()=>v.currentTime=Math.max(.001,v.duration*(1-p.v.currentTime/p.v.duration));v.readyState?seek():v.addEventListener('loadedmetadata',seek,{once:true})}
new ResizeObserver(([e])=>view.style.setProperty('--tel',Math.round(e.target.offsetHeight)+'px')).observe($('.p.tel>div',tour));
const isNight=()=>lamp.getAttribute('aria-pressed')==='true';
function aim(g){if(g===goal)return;goal=g;mark(g);spot(g);root.classList.toggle('in',g>0||scrollY>8);root.classList.toggle('night',!g&&isNight());play?turn():step()}
// ---- χειρονομίες: όσο είμαστε στο ταξίδι τις κρατάμε εμείς, μετά κυλάει κανονικά η σελίδα
const pinned=()=>scrollY<=1,mine=d=>pinned()&&(!!play||(d>0?goal<END:goal>0)||performance.now()-landed<350);
function nudge(d){
  if(play){if(d!==play.dir){next=0;aim(at)}else if(play.v.currentTime>play.v.duration*.45)next=d<0?-END:d;return} // δεύτερη κίνηση: περιμένει τη σειρά της
  aim(clamp(goal+d))}
let start=0,sum=0,lastW=-1e4,used=false,hold=false;
addEventListener('wheel',e=>{if(e.ctrlKey||!e.deltaY)return;const d=Math.sign(e.deltaY),t=performance.now();
  if(t-lastW>170||d!==Math.sign(sum||d)){sum=0;used=false;hold=mine(d);start=t}lastW=t;
  // συνεχόμενο γύρισμα: φτάσαμε στην κορυφή της σελίδας, ή τελείωσε η διαδρομή και συνεχίζει να γυρίζει
  if(!hold&&d<0&&mine(d)){hold=true;start=t;sum=0;used=false}
  if(!hold)return;if(used&&!play&&t-landed>(d<0?120:450)&&Math.abs(e.deltaY)*(e.deltaMode?33:1)>=12){if(!mine(d)){hold=false;return}used=false;sum=0;if(d<0&&t-start>1300){used=true;e.preventDefault();return aim(0)}}
  e.preventDefault();sum+=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?600:1);if(!used&&Math.abs(sum)>=45){used=true;nudge(d)}},{passive:false});
let y0=0,x0=0,done=false,own=null;
view.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;x0=e.touches[0].clientX;done=false;own=e.touches.length>1?false:null},{passive:true});
view.addEventListener('touchmove',e=>{const dy=y0-e.touches[0].clientY,dx=x0-e.touches[0].clientX;
  if(own===null){if(Math.abs(dy)<3&&Math.abs(dx)<3)return;own=Math.abs(dy)>=Math.abs(dx)&&mine(Math.sign(dy))}
  if(!own)return;if(e.cancelable)e.preventDefault();if(!done&&Math.abs(dy)>34){done=true;nudge(Math.sign(dy))}},{passive:false});
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const sp=e.key===' '&&!e.target.closest('a,button,input,textarea,select'),d=['ArrowDown','PageDown'].includes(e.key)||sp&&!e.shiftKey?1:['ArrowUp','PageUp'].includes(e.key)||sp?-1:0;
  if(d&&mine(d)){e.preventDefault();if(!e.repeat)nudge(d)}});
addEventListener('scroll',()=>{root.classList.toggle('in',goal>0||scrollY>8);const out=scrollY>innerHeight*.6;mark(out?-1:goal);if(out&&HASH.includes(location.hash))history.replaceState(0,'',location.pathname)},{passive:true});
tour.querySelectorAll('.rooms button').forEach(b=>b.onclick=()=>go(+b.dataset.g));
const go=i=>{scrollTo(0,0);next=0;if(play){play.v.pause();play=null}if(i===goal){show(stills[i]);at=i;panel(i)}else aim(i)};
[document.querySelector('.top .logo'),...nav].forEach((e,i)=>e.onclick=v=>{v.preventDefault();if(i!==goal||scrollY)go(i);history.replaceState(0,'',e.hash)});
// ---- νύχτα και παλμοί στην οπτική ίνα
lamp.onclick=()=>{if(play)return;const n=!isNight();lamp.setAttribute('aria-pressed',n);cur=n?eve:day;stills=cur.stills;loaded=cur.loaded;load(cur);root.classList.toggle('nyx',n);try{localStorage.nyx=n?1:0}catch{}dispatchEvent(new Event('nyx'));film.classList.add('dusk');clearTimeout(lamp.t);lamp.t=setTimeout(()=>film.classList.remove('dusk'),1300);
  const g=goal;cur.src(g);stills[g].decode().catch(()=>{}).then(()=>{if(g===goal&&!play&&cur===(n?eve:day)){show(stills[g]);root.classList.toggle('night',n&&!goal)}})};
// μικρή ζωή στο κτίριο: λαμπάκια στους servers, γράφημα στην αίθουσα (σημεία στην εικόνα των 1920 ή 810 px)
const life=m=>{const k=2/3,r=(x,y,w,h,c,s)=>`<rect class="${c}" x="${(x*k).toFixed(1)}" y="${(y*k).toFixed(1)}" width="${(w*k).toFixed(1)}" height="${(h*k).toFixed(1)}" style="${s}"/>`,P=m?[253,284,317,349,382,414,447,480,512]:[986,1028,1072,1116,1161,1207,1252,1298,1341],top=m?1232:986,step=m?13:16;let o='',n=7;const rnd=()=>(n=n*73%997)/997;
  for(let i=0;i<8;i++)for(let j=0;j<4;j++)o+=r(P[i]+(m?7:10)+rnd()*(m?14:20),top+j*step+(P[i]-P[0])*.05,m?3:3.4,m?2.2:2.4,'led',`fill:${j%4===1&&i%3===0?'#ffa45c':'#7dffb8'};animation-duration:${(1.1+rnd()*2.6).toFixed(2)}s;animation-delay:-${(rnd()*3).toFixed(2)}s`);
  if(m)return o;[[1387,510],[1405.5,504],[1424,507],[1442.5,499],[1461,502],[1480,494],[1498.5,497],[1517,489.5],[1536,492]].forEach(([x,y],i)=>{const g=Math.min(8,y-486.5);o+=r(x,y-g,16.4,g+1,'bar',`fill:${i===7?'#ec8f52':'#1b7f83'};animation-delay:-${(i*.83%4.2).toFixed(2)}s`)});
  return o};
const pulse=()=>{const id=set;fetch(`k/${id}.json`).then(r=>r.json()).then(L=>{if(id!==set)return;$('.pulse',view)?.remove();const w=small?540:1280,h=small?1080:960,s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('preserveAspectRatio','xMidYMid slice');s.setAttribute('class','pulse');s.setAttribute('aria-hidden','true');s.innerHTML=L.map((l,i)=>`<path pathLength="100" style="animation-delay:${-i*.7}s" d="M${l.map(p=>(p[0]*w).toFixed(1)+' '+(p[1]*h).toFixed(1)).join('L')}"/>`).join('')+life(small);film.after(s)}).catch(()=>{})};pulse();
// το παράθυρο έγινε στενό ή φαρδύ: παίρνουμε τις εικόνες της άλλης διάταξης, στον ίδιο χώρο
mq.addEventListener('change',()=>{if(play){play.v.pause();play=null}next=0;at=goal;const old=[...film.children],n=cur===eve;day.dead=eve.dead=true;if(FF)for(const S of [day,eve])for(const k in S.loaded){const o=S.loaded[k];setTimeout(()=>{drop(o);URL.revokeObjectURL(o.src)},900)}small=mq.matches;set=small?'m':'d';day=mk(false);eve=mk(true);cur=n?eve:day;stills=cur.stills;loaded=cur.loaded;const g=goal,S=cur;S.src(g);panel(g);pulse();
  stills[g].decode().catch(()=>{}).then(()=>{if(S===cur&&!play)show(stills[goal]);old.forEach(e=>{if(e.localName==='video'){e.pause();URL.revokeObjectURL(e.src)}e.remove()});load(cur)})});
// ανοίγει με νύχτα: και οι εικόνες πιο κάτω
addEventListener('DOMContentLoaded',()=>{dispatchEvent(new Event('nyx'))});
const h0=HASH.indexOf(location.hash);if(h0>0){at=goal=h0;spot(h0);cur.src(h0);root.classList.remove('night');show(stills[h0]);mark(h0);root.classList.add('in');panel(h0)}else panel(0);
history.scrollRestoration='manual';const deep=h0<0&&location.hash.length>1&&document.getElementById(location.hash.slice(1));deep?deep.scrollIntoView():scrollTo(0,0);
requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('boot')));
window.__t={get set(){return cur.id},get at(){return at},get goal(){return goal},get next(){return next},get playing(){return play&&play.v},get loaded(){return loaded},go}})();
