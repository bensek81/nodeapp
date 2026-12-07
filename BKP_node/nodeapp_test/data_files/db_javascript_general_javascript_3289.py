==============================
 js nwe date today  
==============================
let today = new Date().toLocaleDateString()  console.log(today)
var today = new Date(); var dd = String(today.getDate()).padStart(2, '0'); var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0! var yyyy = today.getFullYear();  today = mm + '/' + dd + '/' + yyyy; document.write(today);
date.toString('YYYY-MM-dd'); 'Tue Feb 10 2015 15:42:50'  var date = new Date('4-1-2015');  date.getDay();// returns 3      date.getYear();// returns 115, no of years after 1900  date.getFullYear();// returns 2015   date.getMonth();// returns 3, starting 0 with jan   date.getUTCDate();// returns 31 
var utc = new Date().toJSON().slice(0,10).replace(/-/g,'/'); document.write(utc);
  
==============================
3289 at  Tue Oct 12 2021 13:31:42 GMT+0100 (GMT+01:00)
==============================
