==============================
 moment set hours  
==============================
const date = moment()  date.set({    hour:0,   minute:0,   second:0,   millisecond:0 })
var check = moment(n.entry.date_entered, 'YYYY/MM/DD');  var month = check.format('M'); var day   = check.format('D'); var year  = check.format('YYYY');
moment.duration(2, 'seconds'); moment.duration(2, 'minutes'); moment.duration(2, 'hours'); moment.duration(2, 'days'); moment.duration(2, 'weeks'); moment.duration(2, 'months'); moment.duration(2, 'years'); moment.duration('2', 'years'); // from 2.25.0  // or create from an object moment.duration({     seconds: 2,     minutes: 2,     hours: 2,     days: 2,     weeks: 2,     months: '2',     years: '2' });  // or create from an iso 8601 string moment.duration('P1Y2M3DT4H5M6S'); moment.duration('P1M');  // duration format strings with a space between days and rest is also supported. moment.duration('7 23:59:59.999'); 
moment().set('year', 2013); moment().set('month', 3);  // April moment().set('date', 1); moment().set('hour', 13); moment().set('minute', 20); moment().set('second', 30); moment().set('millisecond', 123);  moment().set({'year': 2013, 'month': 3}); 
  
==============================
3582 at  Tue Oct 12 2021 13:32:15 GMT+0100 (GMT+01:00)
==============================
