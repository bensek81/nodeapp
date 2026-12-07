==============================
 frameworks  nodejs  node red push to array  
==============================
var array = flow.get('array') || [];
array.push(msg.payload);
flow.set("array", array);
return msg;  
==============================
641 at  Thu Oct 14 2021 20:41:35 GMT+0100 (GMT+01:00)
==============================
