==============================
 frameworks  nodejs  node js module export class  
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
  
==============================
550 at  Thu Oct 14 2021 20:41:13 GMT+0100 (GMT+01:00)
==============================
