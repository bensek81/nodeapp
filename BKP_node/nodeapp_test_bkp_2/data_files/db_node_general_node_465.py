==============================
 frameworks  nodejs  node get unix timestamp  
==============================
var currentTimeInSeconds=Math.floor(Date.now()/1000); //unix timestamp in seconds
var currentTimeInMilliseconds=Date.now(); // unix timestamp in millisecondsMath.floor(new Date() / 1000) // in secondsMath.floor(+new Date() / 1000)
function getUnixTime() {
  return (Date.now() / 1000) | 0;  
}  
==============================
465 at  Thu Oct 14 2021 20:40:52 GMT+0100 (GMT+01:00)
==============================
