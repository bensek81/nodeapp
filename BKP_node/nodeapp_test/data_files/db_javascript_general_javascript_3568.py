==============================
 moment add 30 days  
==============================
moment().add(30, 'days');
var currentDate = moment('2015-10-30'); var futureMonth = moment(currentDate).add(1, 'M'); var futureMonthEnd = moment(futureMonth).endOf('month');  if(currentDate.date() != futureMonth.date() && futureMonth.isSame(futureMonthEnd.format('YYYY-MM-DD'))) {     futureMonth = futureMonth.add(1, 'd'); }  console.log(currentDate); console.log(futureMonth);
  
==============================
3568 at  Tue Oct 12 2021 13:32:14 GMT+0100 (GMT+01:00)
==============================
