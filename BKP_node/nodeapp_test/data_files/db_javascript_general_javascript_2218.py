==============================
 javascript detect click outside of element  
==============================
var ignoreClickOnMeElement = document.getElementById('someElementID');    document.addEventListener('click', function(event) {      var isClickInsideElement = ignoreClickOnMeElement.contains(event.target);      if (!isClickInsideElement) {          //Do something click is outside specified element      }  });
  
==============================
2218 at  Tue Oct 12 2021 13:29:52 GMT+0100 (GMT+01:00)
==============================
