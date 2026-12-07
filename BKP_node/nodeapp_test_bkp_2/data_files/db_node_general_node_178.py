==============================
 frameworks  nodejs  find date range btween start date to end date in node js  
==============================
var daylist = getDaysArray(new Date("2018-05-01"),new Date("2018-07-01"));
daylist.map((v)=>v.toISOString().slice(0,10)).join("")
/*
Output: 
    "2018-05-01
    2018-05-02
    2018-05-03
    ...
    2018-06-30
    2018-07-01"
*/
  
==============================
178 at  Thu Oct 14 2021 20:40:08 GMT+0100 (GMT+01:00)
==============================
