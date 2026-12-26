document.documentElement.classList.add('js');
// μέρα ή νύχτα: πρώτα η επιλογή του επισκέπτη, αλλιώς η ρύθμιση της συσκευής του
{let n=null;try{n=localStorage.getItem('nyx')}catch{}if(n===null?matchMedia('(prefers-color-scheme:dark)').matches:n==='1')document.documentElement.classList.add('nyx')}
// πάτημα στο μέρα/νύχτα πριν φορτώσει το υπόλοιπο
document.addEventListener('click',e=>{if(!window.__e&&e.target.closest?.('.lamp'))window.__l=!window.__l},true);
// αν δεν φορτώσει το e.js, φαίνονται όλα τα βήματα
document.addEventListener('DOMContentLoaded',()=>{if(!window.__e)document.documentElement.classList.remove('js')});
