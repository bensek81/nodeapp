==============================
 generate random number javascript  
==============================
//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
function randomNumber(min, max) {   return Math.floor(Math.random() * (max - min)) + min; }
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
Math.floor((Math.random() * 100) + 1); //Generate random numbers between 1 and 100 //Math.random generates [0,1)
var random; var max = 8 function findRandom() {   random = Math.floor(Math.random() * max) //Finds number between 0 - max   console.log(random) } findRandom()
// generates random float between 0-1 Math.random()
  
==============================
1314 at  Tue Oct 12 2021 13:28:21 GMT+0100 (GMT+01:00)
==============================
