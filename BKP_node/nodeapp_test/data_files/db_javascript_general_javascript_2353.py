==============================
 javascript get random number in range  
==============================
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
function randomRange(min, max) {  	return Math.floor(Math.random() * (max - min + 1)) + min;  }  console.log(randomRange(1,9));
function getRandomNumberBetween(min,max){     return Math.floor(Math.random()*(max-min+1)+min); }
const rnd = (min,max) => { return Math.floor(Math.random() * (max - min + 1) + min) };
const randomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
function getRandomIntInclusive(min, max) {   min = Math.ceil(min);   max = Math.floor(max);   return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive  }
  
==============================
2353 at  Tue Oct 12 2021 13:30:08 GMT+0100 (GMT+01:00)
==============================
