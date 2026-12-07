==============================
 dom loaded event  
==============================
window.addEventListener('DOMContentLoaded', (event) => {     console.log('DOM fully loaded and parsed'); }); 
document.addEventListener('DOMContentLoaded', (event) => {     console.log('DOM fully loaded and parsed'); });
import domloaded from 'domloaded'; domloaded(() => { /* dom is loaded... */ });
  
==============================
1054 at  Tue Oct 12 2021 13:27:51 GMT+0100 (GMT+01:00)
==============================
