==============================
 frameworks  nodejs  how to split a string into chunks nodejs  
==============================
function chunkString(str, length) {
  return str.match(new RegExp('.{1,' + length + '}', 'g'));
}
  
==============================
315 at  Thu Oct 14 2021 20:40:35 GMT+0100 (GMT+01:00)
==============================
