document.documentElement.classList.add('js','boot');
// μέρα ή νύχτα: πρώτα η επιλογή του επισκέπτη, αλλιώς η ρύθμιση της συσκευής του
{let n=null;try{n=localStorage.getItem('nyx')}catch{}if(n===null?matchMedia('(prefers-color-scheme:dark)').matches:n==='1')document.documentElement.classList.add('nyx')}
// αν η περιήγηση δεν ξεκινήσει, η σελίδα γυρίζει στην απλή μορφή της και δεν μένει κενή
document.addEventListener('DOMContentLoaded',()=>{if(window.__t)return;document.documentElement.classList.remove('js','boot','in','night','nyx');document.querySelectorAll('.film,.pulse').forEach(e=>e.remove());document.querySelectorAll('.tour [data-s]').forEach(e=>e.inert=false)});
