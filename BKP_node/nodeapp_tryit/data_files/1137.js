1137

Mon Oct 04 2021 19:26:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript random number between 0 and 10  ?

// Genereates a number between 0 to 1; Math.random();  // to gerate a randome rounded number between 1 to 10; var theRandomNumber = Math.floor(Math.random() * 10) + 1;
function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
} //usage example: getRandomNumberBetween(20,400);   
Math.floor(Math.random() * 10);
Math.random() * 10 = 0 - 10
//an equation that returns either 1 or -1 var number = ((Math.floor(Math.random() * 2) - 2) * 2) + 1

