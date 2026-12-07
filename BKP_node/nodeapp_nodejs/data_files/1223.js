1223

Mon Oct 04 2021 19:26:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript timestamp in seconds  ?

const ts = () => Math.floor(new Date().getTime() / 1000);
var currentTimeInSeconds = Math.floor(Date.now() / 1000); //unix timestamp in seconds  var currentTimeInMilliseconds=Date.now(); // unix timestamp in milliseconds
new Date().getTime() new Date().valueOf()
Math.floor(new Date() / 1000) // in seconds
const currentTimeInSeconds = Math.floor(Date.now() / 1000); //unix timestamp in seconds
var seconds = new Date().getTime() / 1000;

