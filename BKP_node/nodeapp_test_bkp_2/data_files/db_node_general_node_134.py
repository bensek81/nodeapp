==============================
 frameworks  nodejs  decode jwt token nodejs  
==============================
import jwt_decode from "jwt-decode";
var token = "eyJ0eXAiO...";
var decoded = jwt_decode(token);
console.log(decoded);

/* prints: * { foo: "bar", *   exp: 1393286893, *   iat: 1393268893  } */var ca = "your.jwt.token";
var base64Url = ca.split('.')[1];
var decodedValue = JSON.parse(window.atob(base64Url));  
==============================
134 at  Thu Oct 14 2021 20:39:59 GMT+0100 (GMT+01:00)
==============================
