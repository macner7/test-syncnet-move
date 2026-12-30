document.documentElement.classList.add('js');
// το site ανοίγει με νύχτα, εκτός αν ο επισκέπτης έχει διαλέξει μέρα
{let n=null;try{n=localStorage.getItem('nyx')}catch{}if(n==='0')document.documentElement.classList.remove('nyx')}
// πάτημα στο μέρα/νύχτα πριν φορτώσει το υπόλοιπο
document.addEventListener('click',e=>{if(!window.__e&&e.target.closest?.('.lamp'))window.__l=!window.__l},true);
// αν δεν φορτώσει το e.js, φαίνονται όλα τα βήματα
document.addEventListener('DOMContentLoaded',()=>{if(!window.__e)document.documentElement.classList.remove('js')});
