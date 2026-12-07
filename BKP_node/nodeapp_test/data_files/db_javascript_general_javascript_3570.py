==============================
 moment check days of difference between days  
==============================
var given = moment("2018-03-10", "YYYY-MM-DD"); var current = moment().startOf('day');  //Difference in number of days moment.duration(given.diff(current)).asDays();
var a = moment([2007, 0, 29]); var b = moment([2007, 0, 28]); a.diff(b, 'days') 
  
==============================
3570 at  Tue Oct 12 2021 13:32:14 GMT+0100 (GMT+01:00)
==============================
