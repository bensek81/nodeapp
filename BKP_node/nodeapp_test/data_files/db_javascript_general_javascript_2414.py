==============================
 javascript iterate over json  
==============================
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
var arr = [ {"id":"10", "class": "child-of-9"}, {"id":"11", "class": "child-of-10"}];      for (var i = 0; i < arr.length; i++){   document.write("<br><br>array index: " + i);   var obj = arr[i];   for (var key in obj){     var value = obj[key];     document.write("<br> - " + key + ": " + value);   } }
var arr = [ "one", "two", "three", "four", "five" ]; var obj = { one:1, two:2, three:3, four:4, five:5 };  jQuery.each(arr, function() {   $("#" + this).text("My id is " + this + ".");   return (this != "four"); // will stop running to skip "five" });  jQuery.each(obj, function(i, val) {   $("#" + i).append(document.createTextNode(" - " + val)); });
  
==============================
2414 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
