==============================
 javascript copy an object without reference  
==============================
var obj = {a: 25, b: 50, c: 75}; var A = Object.create(obj); var B = Object.create(obj);  A.a = 30; B.a = 40;  alert(obj.a + " " + A.a + " " + B.a); // 25 30 40
  
==============================
2184 at  Tue Oct 12 2021 13:29:49 GMT+0100 (GMT+01:00)
==============================
