==============================
 js get first object value  
==============================
var obj = { first: 'someVal' }; obj[Object.keys(obj)[0]]; //returns 'someVal' 
var person = {"name":"Steve","age":43}; var firstKeyValue = person[Object.keys(person)[0]]; //"Steve"
var example = {     foo1: { /* stuff1 */},     foo2: { /* stuff2 */},     foo3: { /* stuff3 */} };  let [first] = Object.keys(example)  console.log(first)
var person = { 'first_name': 'Johny', 'last_name':'Carson' };  var firstName=person[Object.keys(person)[0]]; //get first value of object :'Johny'
  
==============================
3227 at  Tue Oct 12 2021 13:31:36 GMT+0100 (GMT+01:00)
==============================
