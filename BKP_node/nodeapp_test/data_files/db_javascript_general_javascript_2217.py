==============================
 javascript detect click outside element  
==============================
var ignoreClickOnMeElement = document.getElementById('someElementID');    document.addEventListener('click', function(event) {      var isClickInsideElement = ignoreClickOnMeElement.contains(event.target);      if (!isClickInsideElement) {          //Do something click is outside specified element      }  });
$(document).click((event) => {   if (!$(event.target).closest('#element').length) {     // the click occured outside '#element'   }         });
document.addEventListener("click", (evt) => {     const flyoutElement = document.getElementById("flyout-example");     let targetElement = evt.target; // clicked element      do {         if (targetElement == flyoutElement) {             // This is a click inside. Do nothing, just return.             document.getElementById("flyout-debug").textContent = "Clicked inside!";             return;         }         // Go up the DOM         targetElement = targetElement.parentNode;     } while (targetElement);      // This is a click outside.     document.getElementById("flyout-debug").textContent = "Clicked outside!"; }); 
Ouside click detect
  
==============================
2217 at  Tue Oct 12 2021 13:29:52 GMT+0100 (GMT+01:00)
==============================
