==============================
 random number javascript  
==============================
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
/*     The Math.random() function returns a floating-point, pseudo-random    number in the range 0 to less than 1 (inclusive of 0, but not 1)    with approximately uniform distribution over that range &mdash; which you    can then scale to your desired range. The implementation selects the    initial seed to the random number generation algorithm; it cannot    be chosen or reset by the user. */ function getRandomInt(max) {    return Math.floor(Math.random() * Math.floor(max)); }  console.log(getRandomInt(3)); // expected output: 0, 1 or 2  console.log(getRandomInt(1)); // expected output: 0  console.log(Math.random()); // expected output: a number from 0 to <1
function getRandomNumberBetween(min,max){     return Math.floor(Math.random()*(max-min+1)+min); } getRandomNumberBetween(50,80);  
 Math.floor(Math.random() * 11);      // returns a random integer from 0 to 10 Math.floor(Math.random() * 10) + 1;  // returns a random integer from 1 to 10
number = new Date(); number.Math.random();
// The below code executes 0-100, I have used es6 arrow function concept setInterval(() => console.log(Math.floor(Math.random()*101)),1000); 
function uniqueNumber(count) {   let defaultNumber = 4413277523420   let convertToArray = defaultNumber.toString().split("")   let sliceNumber = convertToArray.slice(0, count)   let randomNumber = Math.floor((Math.random() * +sliceNumber.join("")));      if  (randomNumber.toString().split("").length < count) {       randomNumber = Math.abs(randomNumber - +sliceNumber.join(""))   }     return randomNumber }
  
==============================
3938 at  Tue Oct 12 2021 13:32:50 GMT+0100 (GMT+01:00)
==============================
