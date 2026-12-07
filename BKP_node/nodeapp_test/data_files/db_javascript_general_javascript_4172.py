==============================
 regex remove html tags  
==============================
const s = "<h1>Remove all <b>html tags</n></h1>" s.replace(new RegExp('<[^>]*>', 'g'), '')
String target = someString.replaceAll("<[^>]*>", "");
  
==============================
4172 at  Tue Oct 12 2021 13:33:14 GMT+0100 (GMT+01:00)
==============================
