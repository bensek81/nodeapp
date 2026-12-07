==============================
 frameworks  nodejs  get ip of user in node js  
==============================
//In your request object there is a property called connection, 
//which is a net.Socket object. The net.Socket object has a property 
//remoteAddress, therefore you should be able to get the IP with this call:

request.connection.remoteAddress  
==============================
201 at  Thu Oct 14 2021 20:40:20 GMT+0100 (GMT+01:00)
==============================
