26

Thu Oct 14 2021 19:39:45 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  How to get unix timestamp from tomorrow nodejs

var d = new Date();
d.setDate(d.getDay() - 1);
d.setHours(0, 0, 0);
d.setMilliseconds(0);
console.log(d / 1000 | 0)

