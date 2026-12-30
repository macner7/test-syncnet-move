document.documentElement.classList.add('js','boot');
// το site ανοίγει με νύχτα, εκτός αν ο επισκέπτης έχει διαλέξει μέρα
{let n=null;try{n=localStorage.getItem('nyx')}catch{}document.documentElement.classList.toggle('nyx',n!=='0');document.documentElement.classList.toggle('night',n!=='0')}
// αν η περιήγηση δεν ξεκινήσει, η σελίδα γυρίζει στην απλή μορφή της και δεν μένει κενή
document.addEventListener('DOMContentLoaded',()=>{if(window.__t)return;document.documentElement.classList.remove('js','boot','in','night');document.querySelectorAll('.film,.pulse').forEach(e=>e.remove());document.querySelectorAll('.tour [data-s]').forEach(e=>e.inert=false)});
