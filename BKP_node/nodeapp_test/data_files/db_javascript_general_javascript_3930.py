==============================
 random in a range js  
==============================
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
const rnd = (min,max) => { return Math.floor(Math.random() * (max - min + 1) + min) };
const min = 1; const max = 4; const intNumber = Math.floor(Math.random() * (max - min)) + min; console.log(intNumber); //> 1, 2, 3
function getRandomInt(min, max) {     min = Math.ceil(min);     max = Math.floor(max);     return Math.floor(Math.random() * (max - min + 1)) + min; }
Math.floor(Math.random() * 10) + 1 // Random number Between 1 and 10 // First Math.random give us a random number between 0 and 0,99999 // The we multiply it by 10 // And we round dow with Math.floor // We add 1 so the result will never be 0   // Another Example: h.floor(Math.random() * 20) + 10 // Random number Between 10 and 20
function getRandomIntInclusive(min, max) {   min = Math.ceil(min);   max = Math.floor(max);   return Math.floor(Math.random() * (max - min + 1)) + min; // max & min both included  }
  
==============================
3930 at  Tue Oct 12 2021 13:32:49 GMT+0100 (GMT+01:00)
==============================
