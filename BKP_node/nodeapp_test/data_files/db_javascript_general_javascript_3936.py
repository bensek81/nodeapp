==============================
 random number between 0 and 3  
==============================
// Between any two numbers Math.floor(Math.random() * (max - min + 1)) + min;  // Between 0 and max Math.floor(Math.random() * (max + 1));  // Between 1 and max Math.floor(Math.random() * max) + 1;
function getRandomIntInclusive(min, max) {   min = Math.ceil(min);   max = Math.floor(max);   return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive  }
function getRandomInt(min, max) {     min = Math.ceil(min);     max = Math.floor(max);     return Math.floor(Math.random() * (max - min + 1)) + min; }
import random random.random() # Gives you a number between 0 and 1
  
==============================
3936 at  Tue Oct 12 2021 13:32:50 GMT+0100 (GMT+01:00)
==============================
