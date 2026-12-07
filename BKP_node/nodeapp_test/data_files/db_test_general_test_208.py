==============================
 Error: Timeout of 2000ms exceeded. For async tests and hooks, ensure "done()" is called; if returning a Promise, ensure it resolves.  
==============================
"scripts": {    // rest of your scripts    "test": "mocha server/**/*.test.js --timeout 10000" }, 
  
==============================
208 at  Mon Oct 11 2021 12:22:18 GMT+0100 (GMT+01:00)
==============================
