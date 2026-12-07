==============================
 generate random numbers in js  
==============================
//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
Math.floor((Math.random() * 100) + 1); //Generate random numbers between 1 and 100 //Math.random generates [0,1)
// Returns an integer between min and max (the maximum is exclusive and the minimum is inclusive) function getRandomInt(min, max) {   min = Math.ceil(min);   max = Math.floor(max);   return Math.floor(Math.random() * (max - min) + min);  } 
// min value of the random number var min = 5;  // max value of the random number var max = 25;  // generate the random number var rdm = (Math.random() * (max - min)) + min  // generate the random number without "." var rdm = Math.round((Math.random() * (max - min)) + min)
var randomnumber = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum; 
  
==============================
1317 at  Tue Oct 12 2021 13:28:22 GMT+0100 (GMT+01:00)
==============================
