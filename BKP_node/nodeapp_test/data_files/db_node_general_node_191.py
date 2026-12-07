==============================
 frameworks  nodejs  generate random number nodejs  
==============================
function getRandomNumberBetween(min,max){
    return Math.floor(Math.random()*(max-min+1)+min);
}/**
* Gets random int
* @param min 
* @param max 
* @returns random int - min & max inclusive
*/
getRandomInt(min, max) : number{
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min; 
}  
==============================
191 at  Thu Oct 14 2021 20:40:12 GMT+0100 (GMT+01:00)
==============================
