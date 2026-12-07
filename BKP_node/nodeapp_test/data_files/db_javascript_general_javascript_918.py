==============================
 date().toisostring().slice(0 10) giving wrong result  
==============================
//Add Z in the end for getting the correct value with local timezone var a = new Date("June 08, 2018 Z"); var res = a.toISOString().slice(0, 10); console.log(res);
  
==============================
918 at  Tue Oct 12 2021 13:27:37 GMT+0100 (GMT+01:00)
==============================
