==============================
 Error: Timeout of 2000ms exceeded. For async tests and hooks, ensure "done()" is called; if returning a Promise, ensure it resolves.  
==============================
"scripts": {    // rest of your scripts    "test": "mocha server/**/*.test.js --timeout 10000" }, 
  
==============================
92 at  Tue Oct 12 2021 13:26:09 GMT+0100 (GMT+01:00)
==============================
