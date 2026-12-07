==============================
 js add click listener  
==============================
document.getElementById("myBtn").addEventListener("click", function() {   alert("Hello World!"); });
document.getElementById("ELEMENT_ID").addEventListener("click", function() {   //insert here the code to be executed });
const element = document.querySelector(".class__name");  element.addEventListener("click", () => { 	console.log("clicked element"); });
function eventHandler(event) {   if (event.type == 'fullscreenchange') {     /* gestire un interruttore a schermo intero */   } else /* fullscreenerror */ {     /* gestire un errore di commutazione a schermo intero */   } }
  
==============================
3099 at  Tue Oct 12 2021 13:31:23 GMT+0100 (GMT+01:00)
==============================
