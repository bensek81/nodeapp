==============================
 create element javascript with class  
==============================
// create div element by javascript with class  var div = document.createElement('div'); div.className = "div1"; 
Let suppose we are creating a div using javascript create element // create a new div element  	var newDiv = document.createElement("div");  // assigning class name to the new div 	newDiv.className = "className";
class Person {  constructor(name, age) {    this.name = name;    this.age = age;  }   present = () => { //or present(){   	console.log(`Hi! i'm ${this.name} and i'm ${this.age} years old`)    } } let me = new Person("tsuy", 15); me.present(); // -> Hi! i'm tsuy and i'm 15 years old.
var element =document.createElement("span");         element.className = "aClassName";
class Car {   constructor(brand) {     this.carname = brand;   } }
  
==============================
861 at  Tue Oct 12 2021 13:27:31 GMT+0100 (GMT+01:00)
==============================
