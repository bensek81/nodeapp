==============================
 get elapsed time javascript date  
==============================
var startTime, endTime;  function start() {   startTime = new Date(); };  function end() {   endTime = new Date();   var timeDiff = endTime - startTime; //in ms   // strip the ms   timeDiff /= 1000;    // get seconds    var seconds = Math.round(timeDiff);   console.log(seconds + " seconds"); }
  
==============================
1354 at  Tue Oct 12 2021 13:28:26 GMT+0100 (GMT+01:00)
==============================
