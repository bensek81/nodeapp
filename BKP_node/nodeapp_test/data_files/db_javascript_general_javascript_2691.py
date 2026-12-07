==============================
 javascript stringify an object  
==============================
console.log(JSON.stringify({ x: 5, y: 6 })); // expected output: "{"x":5,"y":6}"  console.log(JSON.stringify([new Number(3), new String('false'), new Boolean(false)])); // expected output: "[3,"false",false]"  console.log(JSON.stringify({ x: [10, undefined, function(){}, Symbol('')] })); // expected output: "{"x":[10,null,null,null]}"  console.log(JSON.stringify(new Date(2006, 0, 2, 15, 4, 5))); // expected output: ""2006-01-02T15:04:05.000Z""
var person={"first_name":"Tony","last_name":"Hawk","age":31};  var personJSONString=JSON.stringify(person); 
  
==============================
2691 at  Tue Oct 12 2021 13:30:42 GMT+0100 (GMT+01:00)
==============================
