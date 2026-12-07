==============================
 frameworks  nodejs  how to export a class in node js  
==============================
module.exports = class Person {
	constructor(firstName, lastName) {
		this.firstName = firstName;
		this.lastName = lastName;
	}

	display() {
		console.log(this.firstName + " " + this.lastName);
	}
}class TestClass {
  
}

module.exports.TestClass = TestClass;
module.exports ={
 //functions
}  
==============================
254 at  Thu Oct 14 2021 20:40:28 GMT+0100 (GMT+01:00)
==============================
