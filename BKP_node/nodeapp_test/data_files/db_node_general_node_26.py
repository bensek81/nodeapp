==============================
 frameworks  nodejs  How to get unix timestamp from tomorrow nodejs  
==============================
var d = new Date();
d.setDate(d.getDay() - 1);
d.setHours(0, 0, 0);
d.setMilliseconds(0);
console.log(d/1000|0)  
==============================
26 at  Thu Oct 14 2021 20:39:45 GMT+0100 (GMT+01:00)
==============================
