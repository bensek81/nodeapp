==============================
 unix time to date javascript  
==============================
Math.round(new Date().getTime() / 1000).toString()
const unixTime = 1210981217; const date = new Date(unixTime*1000); console.log(date.toLocaleDateString("en-US")); //expected: "5/16/2008"
var s = new Date(1504095567183).toLocaleDateString("en-US") // expected output "8/30/2017"   console.log(s);
new Date('2012.08.10').getTime() / 1000
new Date('2012.08.10').getTime() / 1000 //secs new Date('2012.08.10').getTime() //milliseconds
  
==============================
4593 at  Tue Oct 12 2021 13:33:55 GMT+0100 (GMT+01:00)
==============================
