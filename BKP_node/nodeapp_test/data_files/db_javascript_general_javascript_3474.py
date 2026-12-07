==============================
 load js  
==============================
window.addEventListener('load', (event) => {   console.log('page is fully loaded'); });
// Log a message when the page is fully loaded:  window.addEventListener('load', (event) => {   console.log('page is fully loaded'); });
// The same, but using the onload event handler property:  window.onload = (event) => {   console.log('page is fully loaded'); }; 
const log = document.querySelector('.event-log-contents'); const reload = document.querySelector('#reload');  reload.addEventListener('click', () => {   log.textContent ='';   window.setTimeout(() => {       window.location.reload(true);   }, 200); });  window.addEventListener('load', (event) => {     log.textContent = log.textContent + 'load\n'; });  document.addEventListener('readystatechange', (event) => {     log.textContent = log.textContent + `readystate: ${document.readyState}\n`; });  document.addEventListener('DOMContentLoaded', (event) => {     log.textContent = log.textContent + `DOMContentLoaded\n`; });  
  
==============================
3474 at  Tue Oct 12 2021 13:32:03 GMT+0100 (GMT+01:00)
==============================
