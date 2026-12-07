==============================
 js random number between 1 and 10  
==============================
//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
// Genereates a number between 0 to 1; Math.random();  // to gerate a randome rounded number between 1 to 10; var theRandomNumber = Math.floor(Math.random() * 10) + 1;
function randomNumber(min, max) {   return Math.floor(Math.random() * (max - min)) + min; }
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
function randomInRange(min, max) { 	return Math.floor(Math.random() * (max - min + 1) + min); }
var randomNumber =  Math.floor(Math.random() * (max - min + 1)) + min; //max is the highest number you want it to generate //min is the lowest number you want it to generate
  
==============================
3316 at  Tue Oct 12 2021 13:31:45 GMT+0100 (GMT+01:00)
==============================
