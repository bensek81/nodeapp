181

Tue Oct 12 2021 12:26:19 GMT+0000 (temps universel coordonné)

 Javascript measure function run time

var startTime = performance.now();
alert('Run some function here');
var endTime = performance.now();
var totalTime = endTime - startTime; // time took to run in milliseconds    alert('Total time:'+totalTime +'ms');

