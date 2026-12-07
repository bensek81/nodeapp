997

Mon Oct 04 2021 19:25:50 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript custom events with data  ?

//Listen for the event window.addEventListener("MyEventType", function(evt) {     alert(evt.detail); }, false);  //Dispatch an event var evt = new CustomEvent("MyEventType", {detail: "Any Object Here"}); window.dispatchEvent(evt);

