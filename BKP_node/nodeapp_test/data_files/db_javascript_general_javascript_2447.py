==============================
 javascript loop through class elements  
==============================
var els = document.getElementsByClassName("myClass"); for(var i = 0; i < els.length; i++) {   console.log(els[i]); }
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
var myElements = document.getElementsByClassName("some_class_name"); for(var i = 0; i < myElements.length; i++){ 	console.log(myElements[i]); }
  
==============================
2447 at  Tue Oct 12 2021 13:30:17 GMT+0100 (GMT+01:00)
==============================
