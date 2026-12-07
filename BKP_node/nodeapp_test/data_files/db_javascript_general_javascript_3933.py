==============================
 random int from interval javascript  
==============================
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
function getRandomIntInclusive(min, max) {   min = Math.ceil(min);   max = Math.floor(max);   return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive  }
  
==============================
3933 at  Tue Oct 12 2021 13:32:49 GMT+0100 (GMT+01:00)
==============================
