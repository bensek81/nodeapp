==============================
 javascript calculate age given date string  
==============================
function getAge(dateString) {    var ageInMilliseconds = new Date() - new Date(dateString);    return Math.floor(ageInMilliseconds/1000/60/60/24/365); // convert to years } console.log(getAge('1997-04-23'));
calculate Age using Javascript
  
==============================
2097 at  Tue Oct 12 2021 13:29:41 GMT+0100 (GMT+01:00)
==============================
