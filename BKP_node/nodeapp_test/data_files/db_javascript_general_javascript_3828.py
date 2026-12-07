==============================
 parse json jquery  
==============================
var obj = JSON.parse('{ "name":"John", "age":30, "city":"New York"}');
var obj = jQuery.parseJSON( '{ "name": "John" }' ); alert( obj.name === "John" );
var jsonPerson = '{"first_name":"billy", "age":23}';  var personObject = JSON.parse(jsonPerson); //parse json string into JS object
The JSON.parse() method parses a JSON string, constructing the JavaScript value or object described by the string. An optional reviver function can be provided to perform a transformation on the resulting object before it is returned.  
  
==============================
3828 at  Tue Oct 12 2021 13:32:39 GMT+0100 (GMT+01:00)
==============================
