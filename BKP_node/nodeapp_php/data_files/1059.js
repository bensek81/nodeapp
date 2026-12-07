1059

Mon Oct 04 2021 19:26:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get random number in range  ?

function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
} //usage example: getRandomNumberBetween(20,400);   
function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomRange(1, 9));

function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}
const rnd = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1) + min)
};
const randomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive  }

