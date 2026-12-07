==============================
 difftime javascript  
==============================
var startTime, endTime;  function start() {   startTime = new Date(); };  function end() {   endTime = new Date();   var timeDiff = endTime - startTime; //in ms   // strip the ms   timeDiff /= 1000;    // get seconds    var seconds = Math.round(timeDiff);   console.log(seconds + " seconds"); }
  
==============================
968 at  Tue Oct 12 2021 13:27:42 GMT+0100 (GMT+01:00)
==============================
