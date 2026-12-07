1138

Mon Oct 04 2021 19:26:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript random number between 1 and 10  ?

//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
// Genereates a number between 0 to 1; Math.random();  // to gerate a randome rounded number between 1 to 10; var theRandomNumber = Math.floor(Math.random() * 10) + 1;
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
} //usage example: getRandomNumberBetween(20,400);   
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min)) + min + 1;
}

function randomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

