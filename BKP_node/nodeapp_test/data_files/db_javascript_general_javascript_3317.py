==============================
 js random number between 1 and 100  
==============================
//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
// Genereates a number between 0 to 1; Math.random();  // to gerate a randome rounded number between 1 to 10; var theRandomNumber = Math.floor(Math.random() * 10) + 1;
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
Math.floor(Math.random() * 10);
function randomNumber(min, max) {   return Math.random() * (max - min) + min; }
//Returns a number between 1 and 0   console.log(Math.random());    //if you want a random number between two particular numbers,  //you can use this function   function getRandomBetween(min, max) {     return Math.random() * (max - min) + min;   } //Returns a random number between 20 and 170   console.log(getRandomBetween(20,170));    //if you want a random integer number from one number to another  //(including the min and the max numbers), you can use this function   function getRandomIntBetween(min, max) {     min = Math.ceil(min);     max = Math.floor(max);     return Math.floor(Math.random() * (max - min + 1)) + min;   }    //Returns a random integer number from 0 to 25   console.log(getRandomIntInclusive(0,25));
  
==============================
3317 at  Tue Oct 12 2021 13:31:45 GMT+0100 (GMT+01:00)
==============================
