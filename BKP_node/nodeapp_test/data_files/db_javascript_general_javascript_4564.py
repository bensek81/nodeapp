==============================
 trigger event javascript  
==============================
// Simple trigger event document.querySelector(theElem).dispatchEvent(new Event('mouseover'))
//Listen for the event window.addEventListener("MyEventType", function(evt) {     alert(evt.detail); }, false);  //Dispatch an event var evt = new CustomEvent("MyEventType", {detail: "Any Object Here"}); window.dispatchEvent(evt);
document.getElementById('myElementID').click();
  
==============================
4564 at  Tue Oct 12 2021 13:33:52 GMT+0100 (GMT+01:00)
==============================
