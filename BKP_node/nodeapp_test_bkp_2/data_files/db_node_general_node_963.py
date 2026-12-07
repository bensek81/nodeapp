==============================
 frameworks  nodejs  token authentication in nodejs  
==============================
Setting up our development environment and initializing our express server.
Creating our first basic route and controller.
Fleshing out our routes and controllers to add users and login users.
Creating a route and controller that will handle getting all users.If the request contains the access token, then the server will verify whether it was issued by the server itself using the stored secret. In case the token is expired or recognized as a one not signed by the server, the jsonwebtoken’s verify method will throw an error. We can handle the error to return a 401 error back to the client.  
==============================
963 at  Thu Oct 14 2021 20:42:19 GMT+0100 (GMT+01:00)
==============================
