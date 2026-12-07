==============================
 is string javascript  
==============================
function isString(value) { 	return typeof value === 'string' || value instanceof String; }  isString(''); // true isString(1); // false isString({}); // false isString([]); // false isString(new String('teste')) // true 
if (typeof myVar === 'string'){      //I am indeed a string  }
if (typeof myVar === 'integer'){     //I am indeed an integer }  if (typeof myVar === 'boolean'){     //I am indeed a boolean }
var booleanValue = true;  var numericalValue = 354; var stringValue = "This is a String"; var stringObject = new String( "This is a String Object" ); alert(typeof booleanValue) // displays "boolean" alert(typeof numericalValue) // displays "number" alert(typeof stringValue) // displays "string" alert(typeof stringObject) // displays "object" 
console.log(typeof 93); // Output = "number"  console.log(typeof 'Maximum'); // Output = 'string'  console.log(typeof false); // Output = "boolean"  console.log(typeof anUndeclaredVariable); // Output = "undefined"
let eventValue = event.target.value;      if (/^\d+$/.test(eventValue)) {       eventValue = parseInt(eventValue, 10);     }  //If value is a string, it converts to integer.   //Otherwise it remains integer.
  
==============================
1998 at  Tue Oct 12 2021 13:29:30 GMT+0100 (GMT+01:00)
==============================
