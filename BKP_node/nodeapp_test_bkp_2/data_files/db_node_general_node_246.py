==============================
 frameworks  nodejs  how to delay execution in nodejs  
==============================
function sayHello() {
  console.log("hello");
}

// calls the sayHello function after 1000 milisecends
setTimeout(sayHello, 1000);
"scripts": {  "test:system": "npm-run-all build -p -r serve test",  "build": "webpack",  "serve": "serve -p 8000",  "test": "wait-on http://localhost:8001 && npm run test:codecept",  "test:codecept": "codecept",}  
==============================
246 at  Thu Oct 14 2021 20:40:27 GMT+0100 (GMT+01:00)
==============================
