==============================
How can I Display a JavaScript ES6 Map Object to Console?  
==============================
 const mapObject = new Map();   
 mapObject.set(1, 'hello');

 console.log([...mapObject.entries()]);
 // [[1, "hello"]]

 console.log([...mapObject.keys()]);
 // [1]

 console.log([...mapObject.values()]);
 // ["hello"]  
==============================
105 at  Thu Sep 30 2021 12:51:17 GMT+0100 (GMT+01:00)
==============================
