32

Mon Oct 04 2021 19:23:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  Error: Timeout of 2000ms exceeded. For async tests and hooks, ensure "done()" is called; if returning a Promise, ensure it resolves.  ?

"scripts": { // rest of your scripts    "test": "mocha server/**/*.test.js --timeout 10000" },

