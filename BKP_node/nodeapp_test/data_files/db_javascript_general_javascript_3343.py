==============================
 js remove undefined from object  
==============================
Object.keys(obj).forEach(key => obj[key] === undefined && delete obj[key])
var obj = { a: 1, b: undefined, c: 3 } console.log(JSON.parse(JSON.stringify(obj))); Output: {a: 1, c: 3}     
  
==============================
3343 at  Tue Oct 12 2021 13:31:47 GMT+0100 (GMT+01:00)
==============================
