==============================
 javascript custom events with data  
==============================
//Listen for the event window.addEventListener("MyEventType", function(evt) {     alert(evt.detail); }, false);  //Dispatch an event var evt = new CustomEvent("MyEventType", {detail: "Any Object Here"}); window.dispatchEvent(evt);
  
==============================
2199 at  Tue Oct 12 2021 13:29:51 GMT+0100 (GMT+01:00)
==============================
