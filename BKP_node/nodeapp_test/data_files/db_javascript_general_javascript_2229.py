==============================
 javascript detect touch screen device  
==============================
function isTouchScreendevice() {      return 'ontouchstart' in window || navigator.maxTouchPoints;        };    if(isTouchScreendevice()){      alert("I am a touch screen device")  }
  
==============================
2229 at  Tue Oct 12 2021 13:29:53 GMT+0100 (GMT+01:00)
==============================
