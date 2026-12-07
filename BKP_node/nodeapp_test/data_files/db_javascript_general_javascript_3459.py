==============================
 length of object in javascript  
==============================
var size = Object.keys(myObj).length;
var person={      "first_name":"Harry",      "last_name":"Potter",      "age":14  };  var personSize = Object.keys(person).length; //gets number of properties (3) 
Object.keys(myArray).length 
//length of this object is 4 let object = {   'A':{     '10':['a','b','c']   },    'B':{     '20':['a','b','c']   },    'C':{     '30':['a','b','c']   },    'D':{     '40':['a','b','c']   },    }  //Get the keys of the object (A,B,C,D) and print how many there are Object.keys().length > prints: 4 
Object.size = function(obj) {   var size = 0,     key;   for (key in obj) {     if (obj.hasOwnProperty(key)) size++;   }   return size; };  // Get the size of an object const myObj = {} var size = Object.size(myObj);
length(x) length(x) <- value 
  
==============================
3459 at  Tue Oct 12 2021 13:32:01 GMT+0100 (GMT+01:00)
==============================
