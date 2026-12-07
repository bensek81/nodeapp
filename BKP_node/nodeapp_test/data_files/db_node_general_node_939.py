==============================
 frameworks  nodejs  set local time in node  
==============================
const nDate = new Date().toLocaleString('en-US', {
  timeZone: 'Asia/Calcutta'
});

console.log(nDate);  
==============================
939 at  Thu Oct 14 2021 20:42:11 GMT+0100 (GMT+01:00)
==============================
