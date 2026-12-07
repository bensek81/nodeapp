==============================
 java script to detect the crome browser  
==============================
//gets the type of browser  function detectBrowser() {       if((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1 ) {          return 'Opera';      } else if(navigator.userAgent.indexOf("Chrome") != -1 ) {          return 'Chrome';      } else if(navigator.userAgent.indexOf("Safari") != -1) {          return 'Safari';      } else if(navigator.userAgent.indexOf("Firefox") != -1 ){          return 'Firefox';      } else if((navigator.userAgent.indexOf("MSIE") != -1 ) || (!!document.documentMode == true )) {          return 'IE';//crap      } else {          return 'Unknown';      }  } 
  
==============================
2033 at  Tue Oct 12 2021 13:29:34 GMT+0100 (GMT+01:00)
==============================
