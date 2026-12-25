{const r=document.documentElement;r.classList.add('js');try{if(sessionStorage.nyx==='1')r.classList.add('nyx')}catch{}}
// αν δεν φορτώσει το e.js, φαίνονται όλα τα βήματα
document.addEventListener('DOMContentLoaded',()=>{if(!window.__e)document.documentElement.classList.remove('js')});
