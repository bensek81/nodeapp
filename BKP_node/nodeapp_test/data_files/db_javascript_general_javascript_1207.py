==============================
 find item in object js  
==============================
const object1 = {   a: {val: "aa"},   b: {val: "bb"},   c: {val: "cc"} };  let a = Object.values(object1).find((obj) => { 	return obj.val == "bb" }); console.log(a) //Object { val: "bb" } //Use this for finding an item inside an object.
  
==============================
1207 at  Tue Oct 12 2021 13:28:10 GMT+0100 (GMT+01:00)
==============================
