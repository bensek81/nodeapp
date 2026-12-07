406

Mon Oct 04 2021 19:24:41 GMT+0100 (GMT+01:00)

  code-examples  javascript  date().toisostring().slice(0 10) giving wrong result  ?

//Add Z in the end for getting the correct value with local timezone var a = new Date("June 08, 2018 Z"); var res = a.toISOString().slice(0, 10); console.log(res);

