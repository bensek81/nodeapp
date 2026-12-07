==============================
 momentjs number of days between two dates  
==============================
var given = moment("2018-03-10", "YYYY-MM-DD"); var current = moment().startOf('day');  //Difference in number of days moment.duration(given.diff(current)).asDays();
  
==============================
3586 at  Tue Oct 12 2021 13:32:15 GMT+0100 (GMT+01:00)
==============================
