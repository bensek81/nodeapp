1732

Mon Oct 04 2021 19:27:43 GMT+0100 (GMT+01:00)

  code-examples  javascript  random in range js  ?

// Between any two numbers Math.floor(Math.random() * (max - min + 1)) + min;  // Between 0 and max Math.floor(Math.random() * (max + 1));  // Between 1 and max Math.floor(Math.random() * max) + 1;
function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
} //usage example: getRandomNumberBetween(20,400);   
function randomInRange(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}
const rnd = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1) + min)
};
const randomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const min = 1;
const max = 4;
const intNumber = Math.floor(Math.random() * (max - min)) + min;
console.log(intNumber); //> 1, 2, 3

