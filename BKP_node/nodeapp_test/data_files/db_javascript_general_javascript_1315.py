==============================
 generate random number jquery  
==============================
//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
$("h1").html(Math.floor(Math.random() * 10)); // Generate a number between 0-9 //Change 10 to the value you want to be the max number to generate
function randomNumber(min, max) {   return Math.random() * (max - min) + min; }
$("h1").html(Math.floor(Math.random() * 10));
var randomNum ; randomNum = Math.ceil(Math.random() * 100); document.write("Random number between 1 and 100: " + randomNum)
  
==============================
1315 at  Tue Oct 12 2021 13:28:21 GMT+0100 (GMT+01:00)
==============================
