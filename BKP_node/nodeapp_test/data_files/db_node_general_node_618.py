==============================
 frameworks  nodejs  node module export multiple functions  
==============================
//Inside lib file declare functions
const animalName = (name) => {
	console.log(name)
}
const animalSound = (sound) => {
	console.log(sound)
}
//Export these both as JSON
module.exports = {animalName, animalSound}

//Navigate to file you want to use them and import
const animalLib = require('./location_of_file.js')

//To access the function
animalLib.animalName("zebra")function foo() { console.log('foo') }
function bar() { console.log('bar') }
function baz() { foo(); bar() }

export default {foo, bar, baz}module.exports = function(firstParam) { console.log("You did it"); },
module.exports = function(secondParam) { console.log("Yes you did it"); }, 
// This may contain more functions  
==============================
618 at  Thu Oct 14 2021 20:41:32 GMT+0100 (GMT+01:00)
==============================
