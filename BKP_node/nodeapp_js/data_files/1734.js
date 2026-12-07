1734

Mon Oct 04 2021 19:27:43 GMT+0100 (GMT+01:00)

  code-examples  javascript  random int from interval javascript  ?

function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
} //usage example: getRandomNumberBetween(20,400);   
function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive  }

