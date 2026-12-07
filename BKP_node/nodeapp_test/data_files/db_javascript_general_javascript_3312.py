==============================
 js random  
==============================
//To genereate a number between 0-1 Math.random(); //To generate a number that is a whole number rounded down Math.floor(Math.random()) /*To generate a number that is a whole number rounded down between 1 and 10 */ Math.floor(Math.random() * 10) + 1 //the + 1 makes it so its not 0.
Math.random()  // will return a number between 0 and 1, you can then time it up to get larger numbers. //When using bigger numbers remember to use Math.floor if you want it to be a integer Math.floor(Math.random() * 10) // Will return a integer between 0 and 9 Math.floor(Math.random() * 11) // Will return a integer between 0 and 10  // You can make functions aswell  function randomNum(min, max) { 	return Math.floor(Math.random() * (max - min)) + min; // You can remove the Math.floor if you don't want it to be an integer }
function randomNumber(min, max) {   return Math.floor(Math.random() * (max - min)) + min; }
function getRandomNumberBetween(min,max){      return Math.floor(Math.random()*(max-min+1)+min);  }    //usage example: getRandomNumberBetween(20,400);   
Math.floor(Math.random() * 10) + 1 // Random number Between 1 and 10 // First Math.random give us a random number between 0 and 0,99999 // The we multiply it by 10 // And we round dow with Math.floor // We add 1 so the result will never be 0   // Another Example: h.floor(Math.random() * 20) + 10 // Random number Between 10 and 20
// using array and random example function getTheBill() {   let names = ["bob", "mike", "matt"];    let randomFriend = Math.floor(Math.random() * names.length);    let randomFriendBuyng = names[randomFriend];    return randomFriendBuyng + " is buying us lunch today!"; } 
  
==============================
3312 at  Tue Oct 12 2021 13:31:44 GMT+0100 (GMT+01:00)
==============================
