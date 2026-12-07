==============================
 javascript get years since a date  
==============================
function getAge(dateString) {    var ageInMilliseconds = new Date() - new Date(dateString);    return Math.floor(ageInMilliseconds/1000/60/60/24/365); // convert to years } console.log(getAge('1997-04-23'));
  
==============================
2368 at  Tue Oct 12 2021 13:30:09 GMT+0100 (GMT+01:00)
==============================
